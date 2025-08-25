import YellowstoneClient, { CommitmentLevel, SubscribeRequest } from '@triton-one/yellowstone-grpc';
import { config } from '../config';
import { logger } from '../logger';

export async function main() {
  const client = new YellowstoneClient(config.grpcEndpoint, config.grpcApiKey ?? '', {});
  const stream = await client.subscribe();

  let gotSlot = false;

  stream.on('data', (data: any) => {
    if (data.slot && !gotSlot) {
      gotSlot = true;
      logger.info({ slot: data.slot.slot }, 'Received first slot');
      stream.end();
    }
  });

  stream.on('error', (e: any) => {
    logger.error({ err: e }, 'gRPC error');
  });

  const req = {
    slots: { includeTransactions: false },
    accountsDataSlice: undefined,
    commitment: CommitmentLevel.PROCESSED,
    ping: { id: 1 },
  } as any as SubscribeRequest;
  stream.write(req);
}

if (require.main === module) {
  main().catch((e) => {
    logger.error(e, 'test-connection failed');
    process.exit(1);
  });
}


