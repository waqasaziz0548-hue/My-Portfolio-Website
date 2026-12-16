// Usage: npm run create-admin -- "Waqas Aziz" you@example.com   (password is prompted, never stored in shell history)
import readline from 'node:readline/promises';
import bcrypt from 'bcrypt';
import { db } from '../config/database.js';
import { assertDbEnv } from '../config/env.js';
assertDbEnv();
const [name, email] = process.argv.slice(2);
if (!name || !email) { console.error('Usage: npm run create-admin -- "Full Name" email@example.com'); process.exit(1); }
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const password = await rl.question('Password (min 10 chars, letters + digits): ');
rl.close();
if (password.length < 10 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) { console.error('Password too weak.'); process.exit(1); }
try {
  const hash = await bcrypt.hash(password, 12);
  const count = (await db.query('SELECT COUNT(*) AS n FROM dbo.Admins')).recordset[0].n;
  await db.query('INSERT INTO dbo.Admins (FullName, Email, PasswordHash, Role) VALUES (@name, @email, @hash, @role)',
    { name, email: email.toLowerCase(), hash, role: count === 0 ? 'SuperAdmin' : 'Editor' });
  console.log(`Admin created (${count === 0 ? 'SuperAdmin' : 'Editor'}).`);
} catch (e) { console.error('Failed:', e.number === 2627 ? 'Email already exists' : e.message); process.exitCode = 1; } finally { await db.close(); }
