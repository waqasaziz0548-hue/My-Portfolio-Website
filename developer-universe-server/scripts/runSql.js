// Runs database/01..03 scripts using the credentials in .env. Usage: npm run db:setup
import fs from 'node:fs';
import path from 'node:path';
import sql from 'mssql';
import { env, assertDbEnv } from '../config/env.js';

assertDbEnv();
const cfg = (database) => ({
  server: env.db.server, port: env.db.port, user: env.db.user, password: env.db.password, database,
  options: { encrypt: env.db.encrypt, trustServerCertificate: env.db.trustCert }, requestTimeout: 60000,
});
async function runFile(database, file) {
  const pool = await new sql.ConnectionPool(cfg(database)).connect();
  const batches = fs.readFileSync(file, 'utf8').split(/^\s*GO\s*$/im).map((s) => s.trim()).filter(Boolean);
  for (const b of batches) await pool.request().batch(b);
  await pool.close();
  console.log(`OK  ${path.basename(file)} (${batches.length} batches)`);
}
const dir = path.resolve('database');
try {
  await runFile('master', path.join(dir, '01_create_database.sql'));
  await runFile(env.db.database, path.join(dir, '02_schema.sql'));
  await runFile(env.db.database, path.join(dir, '03_seed.sql'));
  console.log('Database ready. Next: npm run create-admin');
} catch (e) { console.error('Database setup failed:', e.message); process.exit(1); }
