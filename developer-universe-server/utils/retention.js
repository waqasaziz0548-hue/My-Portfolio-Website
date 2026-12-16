import { db } from '../config/database.js';
import { env } from '../config/env.js';
import { logger } from './logger.js';
// Retention policy: AI conversations (and messages, via cascade) and analytics rows are deleted after N days.
export async function runRetention() {
  try {
    const a = await db.query('DELETE FROM dbo.AIConversations WHERE LastActivityAt < DATEADD(DAY, -@d, SYSUTCDATETIME())', { d: env.ai.retentionDays });
    const v = await db.query('DELETE FROM dbo.VisitorAnalytics WHERE VisitedAt < DATEADD(DAY, -@d, SYSUTCDATETIME())', { d: env.analyticsRetentionDays });
    logger.info('Retention job complete', { conversations: a.rowsAffected?.[0], analytics: v.rowsAffected?.[0] });
  } catch (e) { logger.error('Retention job failed', { message: e.message }); }
}
export function scheduleRetention() { runRetention(); const t = setInterval(runRetention, 24 * 3600 * 1000); t.unref(); return t; }
