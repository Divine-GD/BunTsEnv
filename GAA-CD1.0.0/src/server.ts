import { env } from './config/env';
import app from './app.ts';

type ENV = typeof env;

Bun.serve({
  port: env.PORT,
  fetch: app.fetch,
});
