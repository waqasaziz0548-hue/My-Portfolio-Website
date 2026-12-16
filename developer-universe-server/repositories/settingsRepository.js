import { db } from '../config/database.js';
export const all = async () => (await db.query('SELECT SettingKey, SettingValue, UpdatedAt FROM dbo.SiteSettings ORDER BY SettingKey')).recordset;
export const upsert = (entries) => db.transaction(async (run) => {
  for (const [key, value] of entries) await run(`MERGE dbo.SiteSettings AS t USING (SELECT @key AS k) AS s ON t.SettingKey = s.k
    WHEN MATCHED THEN UPDATE SET SettingValue = @value, UpdatedAt = SYSUTCDATETIME()
    WHEN NOT MATCHED THEN INSERT (SettingKey, SettingValue) VALUES (@key, @value);`, { key, value });
});
export const auditLogs = async (limit = 100) => (await db.query('SELECT TOP (@limit) a.AuditId, a.AdminId, ad.Email AS adminEmail, a.Action, a.EntityType, a.EntityId, a.Details, a.CreatedAt FROM dbo.AuditLogs a LEFT JOIN dbo.Admins ad ON ad.AdminId = a.AdminId ORDER BY a.AuditId DESC', { limit })).recordset;
