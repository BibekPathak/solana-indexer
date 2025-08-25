import YellowstoneClient, { CommitmentLevel, SubscribeRequest } from '@triton-one/yellowstone-grpc';
import { config } from './config';
import { logger } from './logger';
import { prisma } from './database/client';

function createClient(): YellowstoneClient {
  return new YellowstoneClient(config.grpcEndpoint, config.grpcApiKey ?? '', {
    'grpc.max_receive_message_length': 64 * 1024 * 1024,
  });
}

function buildBaseSubscribeRequest(): SubscribeRequest {
  const req = {
    // Subscribe to transactions; refine with filters if needed
    transactions: {
      client: {
        accountInclude: [],
        accountExclude: [],
        accountRequired: [],
        vote: false,
        failed: true,
      },
    },
    // Slots are useful for monitoring
    slots: { includeTransactions: false },
    accountsDataSlice: undefined,
    commitment: CommitmentLevel.CONFIRMED,
    ping: { id: 1 },
  } as any;
  return req as unknown as SubscribeRequest;
}

async function handleSlot(slot: number, parent: number | undefined) {
  logger.debug({ slot, parent }, 'Slot update');
}

async function handleTransaction(tx: any) {
  try {
    const signature = tx.signature as string;
    const meta = tx.meta ?? {};
    const slot = BigInt(tx.slot ?? 0);
    const blockTime: Date | null = tx.blockTime ? new Date(tx.blockTime * 1000) : null;
    const fee = BigInt(meta.fee ?? 0);
    const err = meta.err ? JSON.stringify(meta.err) : undefined;
    const status = meta.err ? 'FAILED' : 'SUCCESS';
    const computeUnits = BigInt(meta.computeUnitsConsumed ?? 0);

    const accountKeys = tx.transaction?.message?.accountKeys ?? [];
    const programIds = (tx.transaction?.message?.instructions ?? []).map((ix: any) => ix.programId?.toString?.() ?? ix.programId) ?? [];

    const created = await prisma.transaction.upsert({
      where: { signature },
      update: {
        slot,
        blockTime,
        feeLamports: fee,
        status: status as any,
        error: err ?? null,
        computeUnits,
        numInstructions: tx.transaction?.message?.instructions?.length ?? 0,
        preBalances: meta.preBalances ?? null,
        postBalances: meta.postBalances ?? null,
        accountKeys,
        programIds,
      },
      create: {
        signature,
        slot,
        blockTime,
        feeLamports: fee,
        status: status as any,
        error: err ?? null,
        computeUnits,
        numInstructions: tx.transaction?.message?.instructions?.length ?? 0,
        preBalances: meta.preBalances ?? null,
        postBalances: meta.postBalances ?? null,
        accountKeys,
        programIds,
      },
    });

    // DeFi program detection via env-configured list
    if (config.defiProgramIds.length > 0) {
      try {
        const inner = tx.transaction?.message?.instructions ?? [];
        for (let i = 0; i < inner.length; i++) {
          const ix = inner[i];
          const programId = ix.programId?.toString?.() ?? ix.programId;
          if (programId && config.defiProgramIds.includes(String(programId))) {
            await prisma.defiActivity.create({
              data: {
                transactionId: created.id,
                signature,
                programId: String(programId),
                instructionIdx: i,
                dataBase64: typeof ix.data === 'string' ? ix.data : undefined,
              },
            });
            logger.info({ signature, programId }, 'DeFi activity');
          }
        }
      } catch (e) {
        logger.warn({ err: e, signature }, 'Failed to parse DeFi activity');
      }
    }

    // Large SOL transfers detection (System Program transfer)
    try {
      const inner = tx.transaction?.message?.instructions ?? [];
      for (const ix of inner) {
        const programId = ix.programId?.toString?.() ?? ix.programId;
        if (programId === '11111111111111111111111111111111') {
          // Heuristic: parse amount and accounts
          const amountLamports = BigInt(ix.parsed?.info?.lamports ?? 0);
          if (amountLamports >= config.largeTransferLamports) {
            const fromAccount = ix.parsed?.info?.source ?? accountKeys[ix.accounts?.[0] ?? 0];
            const toAccount = ix.parsed?.info?.destination ?? accountKeys[ix.accounts?.[1] ?? 1];
            await prisma.largeTransfer.create({
              data: {
                transactionId: created.id,
                signature,
                fromAccount: String(fromAccount),
                toAccount: String(toAccount),
                amountLamports,
              },
            });
            logger.info({ signature, amountLamports: amountLamports.toString() }, 'Large SOL transfer');
          }
        }
      }
    } catch (e) {
      logger.warn({ err: e, signature }, 'Failed to parse large transfer');
    }

    // Memo program detection
    try {
      const inner = tx.transaction?.message?.instructions ?? [];
      for (const ix of inner) {
        const programId = ix.programId?.toString?.() ?? ix.programId;
        if (programId === 'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr') {
          const memo = ix.parsed?.info?.memo ?? Buffer.from(ix.data ?? '', 'base64').toString('utf8');
          if (memo) {
            await prisma.memo.create({
              data: {
                transactionId: created.id,
                signature,
                memo,
                programId,
              },
            });
            logger.info({ signature, memo }, 'Memo detected');
          }
        }
      }
    } catch (e) {
      logger.warn({ err: e, signature }, 'Failed to parse memo');
    }

    // Failed transaction details
    if (status === 'FAILED') {
      await prisma.failedTransaction.upsert({
        where: { signature },
        update: {
          error: err ?? 'unknown',
          logs: meta.logMessages ?? null,
        },
        create: {
          transactionId: created.id,
          signature,
          error: err ?? 'unknown',
          logs: meta.logMessages ?? null,
        },
      });
      logger.warn({ signature, error: err }, 'Failed transaction stored');
    }
  } catch (e) {
    logger.error({ err: e }, 'Transaction handling error');
  }
}

async function main() {
  logger.info('Starting Solana indexer...');
  const client = createClient();
  const stream = await client.subscribe();

  stream.on('data', async (data: any) => {
    try {
      if (data.pong) return;
      if (data.slot) {
        await handleSlot(Number(data.slot.slot), Number(data.slot.parent));
      }
      if (data.transaction) {
        await handleTransaction(data.transaction);
      }
    } catch (e) {
      logger.error({ err: e }, 'Stream data handler error');
    }
  });

  stream.on('error', (e: any) => {
    logger.error({ err: e }, 'gRPC stream error');
  });

  stream.on('end', () => {
    logger.warn('gRPC stream ended');
  });

  const sub = buildBaseSubscribeRequest();
  stream.write(sub);
  logger.info('Subscription written');
}

main().catch((e) => {
  logger.error(e, 'Fatal error');
  process.exit(1);
});


