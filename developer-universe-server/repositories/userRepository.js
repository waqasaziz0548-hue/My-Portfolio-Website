
import { db } from '../config/database.js';

export const findByEmail = async (email) => {
  const result = await db.query(
    'SELECT * FROM dbo.Users WHERE Email = @email',
    { email }
  );

  return result.recordset[0];
};

export const findById = async (id) => {
  const result = await db.query(
    'SELECT * FROM dbo.Users WHERE UserId = @id',
    { id }
  );

  return result.recordset[0];
};

export const create = async ({ fullName, email, passwordHash }) => {
  const result = await db.query(
    `INSERT INTO dbo.Users (FullName, Email, PasswordHash)
     OUTPUT INSERTED.*
     VALUES (@fullName, @email, @passwordHash)`,
    { fullName, email, passwordHash }
  );

  return result.recordset[0];
};

export const recordFailure = (id) => db.query(
  `UPDATE dbo.Users
   SET FailedLoginCount = FailedLoginCount + 1,
       LockedUntil = CASE
         WHEN FailedLoginCount + 1 >= 5
         THEN DATEADD(MINUTE, 15, SYSUTCDATETIME())
         ELSE LockedUntil
       END
   WHERE UserId = @id`,
  { id }
);

export const recordSuccess = (id) => db.query(
  `UPDATE dbo.Users
   SET FailedLoginCount = 0,
       LockedUntil = NULL,
       LastLoginAt = SYSUTCDATETIME()
   WHERE UserId = @id`,
  { id }
);

export const updateProfile = (id, { fullName, phone, bio }) => db.query(
  `UPDATE dbo.Users
   SET FullName = @fullName,
       Phone = @phone,
       Bio = @bio,
       UpdatedAt = SYSUTCDATETIME()
   WHERE UserId = @id`,
  { id, fullName, phone, bio }
);

export const updatePassword = (id, hash) => db.query(
  `UPDATE dbo.Users
   SET PasswordHash = @hash,
       UpdatedAt = SYSUTCDATETIME()
   WHERE UserId = @id`,
  { id, hash }
);
