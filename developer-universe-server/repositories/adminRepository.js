import { db } from '../config/database.js';
export const findByEmail = async (email) => (await db.query('SELECT * FROM dbo.Admins WHERE Email = @email', { email })).recordset[0];
export const findById = async (id) => (await db.query('SELECT * FROM dbo.Admins WHERE AdminId = @id', { id })).recordset[0];
export const recordFailure = (id) => db.query(
  `UPDATE dbo.Admins SET FailedLoginCount = FailedLoginCount + 1,
     LockedUntil = CASE WHEN FailedLoginCount + 1 >= 5 THEN DATEADD(MINUTE, 15, SYSUTCDATETIME()) ELSE LockedUntil END
   WHERE AdminId = @id`, { id });
export const recordSuccess = (id) => db.query('UPDATE dbo.Admins SET FailedLoginCount = 0, LockedUntil = NULL, LastLoginAt = SYSUTCDATETIME() WHERE AdminId = @id', { id });
export const updatePassword = (id, hash) => db.query('UPDATE dbo.Admins SET PasswordHash = @hash, UpdatedAt = SYSUTCDATETIME() WHERE AdminId = @id', { id, hash });
