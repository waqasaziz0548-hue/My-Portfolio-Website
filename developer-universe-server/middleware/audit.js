import { db } from '../config/database.js';
import { logger } from '../utils/logger.js';
// Fire-and-forget: an audit failure is logged but never blocks the admin operation.
export function audit(req, action, entityType, entityId, details) {
  const row = { adminId: req.admin?.id ?? null, action, entityType, entityId: entityId == null ? null : String(entityId), details: details ? String(details).slice(0, 500) : null };
  logger.info('audit', row);
  db.query('INSERT INTO dbo.AuditLogs (AdminId, Action, EntityType, EntityId, Details) VALUES (@adminId, @action, @entityType, @entityId, @details)', row)
    .catch((e) => logger.error('audit write failed', { message: e.message }));
}
