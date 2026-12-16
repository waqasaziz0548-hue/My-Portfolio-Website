import { db } from '../config/database.js';
import { escapeLike } from '../utils/sanitize.js';
export const create = async (m) => (await db.query('INSERT INTO dbo.ContactMessages (FullName, Email, Subject, Message) OUTPUT INSERTED.* VALUES (@name, @email, @subject, @message)', m)).recordset[0];
export const recentDuplicate = async (email, message) => (await db.query('SELECT TOP 1 MessageId FROM dbo.ContactMessages WHERE Email = @email AND Message = @message AND CreatedAt > DATEADD(HOUR, -1, SYSUTCDATETIME())', { email, message })).recordset.length > 0;
export async function list(q, { offset, limit }) {
  const where = ['1 = 1']; const p = {};
  if (q.status) { where.push('Status = @status'); p.status = q.status; }
  if (q.search) { where.push('(FullName LIKE @s OR Email LIKE @s OR Subject LIKE @s)'); p.s = `%${escapeLike(q.search)}%`; }
  const w = where.join(' AND ');
  const total = (await db.query(`SELECT COUNT(*) AS total FROM dbo.ContactMessages WHERE ${w}`, p)).recordset[0].total;
  const rows = (await db.query(`SELECT * FROM dbo.ContactMessages WHERE ${w} ORDER BY CreatedAt DESC OFFSET @offset ROWS FETCH NEXT @limit ROWS ONLY`, { ...p, offset, limit })).recordset;
  return { rows, total };
}
export const get = async (id) => (await db.query('SELECT * FROM dbo.ContactMessages WHERE MessageId = @id', { id })).recordset[0];
export const setStatus = async (id, status) => (await db.query("UPDATE dbo.ContactMessages SET Status = @status, RepliedAt = CASE WHEN @status = 'Replied' THEN SYSUTCDATETIME() ELSE RepliedAt END OUTPUT INSERTED.* WHERE MessageId = @id", { id, status })).recordset[0];
export const remove = async (id) => (await db.query('DELETE FROM dbo.ContactMessages WHERE MessageId = @id', { id })).rowsAffected[0] > 0;
