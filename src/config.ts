import 'dotenv/config';

export type AppConfig = {
  grpcEndpoint: string;
  grpcApiKey: string | undefined;
  databaseUrl: string;
  logLevel: 'debug' | 'info' | 'warn' | 'error';
  largeTransferLamports: bigint;
  maxReconnectAttempts: number;
  defiProgramIds: string[];
};

function getEnv(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required env var ${name}`);
  }
  return value;
}

function getOptionalEnv(name: string, fallback?: string): string | undefined {
  return process.env[name] ?? fallback;
}

export const config: AppConfig = {
  grpcEndpoint: getOptionalEnv('GRPC_ENDPOINT', 'placeholder') ?? 'placeholder',
  grpcApiKey: getOptionalEnv('GRPC_API_KEY'),
  databaseUrl: getEnv('DATABASE_URL'),
  logLevel: (process.env.LOG_LEVEL as AppConfig['logLevel']) ?? 'info',
  largeTransferLamports: BigInt(process.env.LARGE_TRANSFER_LAMPORTS ?? `${100n * 1_000_000_000n}`),
  maxReconnectAttempts: parseInt(process.env.MAX_RECONNECT_ATTEMPTS ?? '5', 10),
  defiProgramIds: (process.env.DEFI_PROGRAM_IDS ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
};


