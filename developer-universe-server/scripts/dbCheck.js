import { db } from '../config/database.js';
import { assertDbEnv } from '../config/env.js';
assertDbEnv();
const tables = ['Admins','Profile','Skills','Projects','ProjectImages','Education','Achievements','Experience','ContactMessages','AIConversations','AIMessages','SiteSettings','VisitorAnalytics','AuditLogs'];
try {
  for (const t of tables) { const r = await db.query(`SELECT COUNT(*) AS n FROM dbo.${t}`); console.log(`${t.padEnd(18)} rows: ${r.recordset[0].n}`); }
  console.log('Database connectivity OK');
} catch (e) { console.error('Check failed:', e.message); process.exitCode = 1; } finally { await db.close(); }
