import sql from 'mssql';
import { env } from './env.js';

let pool;
export async function getPool() {
  if (!pool) {
    const p = new sql.ConnectionPool({
      server: env.db.server, port: env.db.port, database: env.db.database, user: env.db.user, password: env.db.password,
      options: { encrypt: env.db.encrypt, trustServerCertificate: env.db.trustCert },
      pool: { max: 10, min: 0, idleTimeoutMillis: 30000 }, connectionTimeout: 15000, requestTimeout: 30000,
    });
    p.on('error', () => { pool = undefined; });
    pool = await p.connect().catch((err) => { pool = undefined; throw err; });
  }
  return pool;
}
const bind = (request, params = {}) => { for (const [k, v] of Object.entries(params)) request.input(k, v); return request; };

// Every query is parameterised (@name). `db` is an object so tests can swap its methods.
export const db = {
  async query(text, params) { const p = await getPool(); return bind(p.request(), params).query(text); },
  async transaction(work) {
    const p = await getPool(); const tx = new sql.Transaction(p); await tx.begin();
    try {
      const out = await work((text, params) => bind(new sql.Request(tx), params).query(text));
      await tx.commit(); return out;
    } catch (err) { await tx.rollback().catch(() => {}); throw err; }
  },
  async close() { if (pool) { await pool.close(); pool = undefined; } },
};
