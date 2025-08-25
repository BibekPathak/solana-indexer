import { prisma } from '../database/client';
import { logger } from '../logger';

export async function main() {
  await prisma.$connect();
  const rows = (await prisma.$queryRawUnsafe('SELECT NOW() as now')) as Array<{ now: Date }>;
  logger.info({ now: rows[0]?.now }, 'Database connection OK');
  await prisma.$disconnect();
}

if (require.main === module) {
  main().catch((e) => {
    logger.error(e, 'test-db failed');
    process.exit(1);
  });
}


