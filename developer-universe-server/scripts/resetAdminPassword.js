
import readline from 'node:readline/promises';
import bcrypt from 'bcrypt';
import { db } from '../config/database.js';
import { assertDbEnv } from '../config/env.js';

assertDbEnv();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

try {
  const email = (await rl.question('Admin email: ')).trim().toLowerCase();
  const password = await rl.question('New password (min 10 chars, letters + digits): ');

  if (
    password.length < 10 ||
    !/[A-Za-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    throw new Error('Password must have at least 10 characters, including letters and digits.');
  }

  const result = await db.query(
    'SELECT COUNT(*) AS n FROM dbo.Admins WHERE Email = @email',
    { email }
  );

  if (result.recordset[0].n === 0) {
    throw new Error('No admin account found with this email.');
  }

  const hash = await bcrypt.hash(password, 12);

  await db.query(
    'UPDATE dbo.Admins SET PasswordHash = @hash WHERE Email = @email',
    { hash, email }
  );

  console.log('Admin password updated successfully.');

} catch (error) {
  console.error('Password reset failed:', error.message);
} finally {
  rl.close();
  await db.close();
}
