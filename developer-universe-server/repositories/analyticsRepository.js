import { db } from '../config/database.js';
export const record = (path, referrer, deviceType) => db.query('INSERT INTO dbo.VisitorAnalytics (PagePath, Referrer, DeviceType) VALUES (@path, @referrer, @deviceType)', { path, referrer, deviceType });
const since = (d) => `VisitedAt >= DATEADD(DAY, -${d}, SYSUTCDATETIME())`; // d is a hard-coded constant below
export async function overview() {
  const [totals, devices, referrers, trend] = await Promise.all([
    db.query(`SELECT COUNT(*) AS total, SUM(CASE WHEN ${since(7)} THEN 1 ELSE 0 END) AS last7Days, SUM(CASE WHEN ${since(30)} THEN 1 ELSE 0 END) AS last30Days FROM dbo.VisitorAnalytics`),
    db.query(`SELECT DeviceType AS device, COUNT(*) AS views FROM dbo.VisitorAnalytics WHERE ${since(30)} GROUP BY DeviceType ORDER BY views DESC`),
    db.query(`SELECT TOP 10 ISNULL(Referrer, 'direct') AS referrer, COUNT(*) AS views FROM dbo.VisitorAnalytics WHERE ${since(30)} GROUP BY ISNULL(Referrer, 'direct') ORDER BY views DESC`),
    db.query(`SELECT CONVERT(VARCHAR(10), CAST(VisitedAt AS DATE), 23) AS day, COUNT(*) AS views FROM dbo.VisitorAnalytics WHERE ${since(30)} GROUP BY CAST(VisitedAt AS DATE) ORDER BY CAST(VisitedAt AS DATE)`),
  ]);
  return { ...totals.recordset[0], devices: devices.recordset, referrers: referrers.recordset, trend: trend.recordset };
}
export const pages = async () => (await db.query(`SELECT TOP 50 PagePath AS path, COUNT(*) AS views, SUM(CASE WHEN ${since(7)} THEN 1 ELSE 0 END) AS last7Days FROM dbo.VisitorAnalytics GROUP BY PagePath ORDER BY views DESC`)).recordset;
export const recent = async () => (await db.query('SELECT TOP 50 PagePath AS path, Referrer AS referrer, DeviceType AS device, VisitedAt AS visitedAt FROM dbo.VisitorAnalytics ORDER BY VisitedAt DESC')).recordset;
