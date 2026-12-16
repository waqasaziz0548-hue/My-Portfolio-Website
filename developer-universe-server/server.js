import { env, assertEnv } from './config/env.js';
import { createApp } from './app.js';
import { db } from './config/database.js';
import { scheduleRetention } from './utils/retention.js';
import { logger } from './utils/logger.js';

try { assertEnv(); } catch (e) { console.error(`Configuration error: ${e.message}`); process.exit(1); }
const server = createApp().listen(env.port, () => {
  logger.info(`Developer Universe API listening on http://localhost:${env.port} (${env.nodeEnv})`);
  db.query('SELECT 1').then(() => { logger.info('SQL Server connection OK'); scheduleRetention(); })
    .catch((e) => logger.error('SQL Server connection FAILED - check DB_* in .env', { message: e.message }));
});
const stop = async () => { server.close(); await db.close().catch(() => {}); process.exit(0); };
process.on('SIGINT', stop); process.on('SIGTERM', stop);
process.on('unhandledRejection', (e) => logger.error('unhandledRejection', { message: String(e) }));
