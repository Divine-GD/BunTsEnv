import { env } from '@lib/env.ts';
import app from './app.ts';
import { logger } from '@logger';

type ENV = typeof env;

Bun.serve({
  port: env.PORT,
  fetch: app.fetch,
});
console.log(`Server started at port ${env.PORT}`);

process.on('SIGTERM', () => {
  logger.info('🛑 Received SIGTERM. Shutting down...');
  process.exit(0);
});
process.on('SIGINT', () => {
  logger.info('🛑 Server shutting down...');
  process.exit(0);
});
