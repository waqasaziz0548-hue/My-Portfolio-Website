// Test environment: sets env BEFORE the app is imported, and swaps the SQL layer for an in-memory fake.
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret-test-jwt-secret-1234';
process.env.COOKIE_SECRET = 'test-cookie-secret-test-cookie-1234';
process.env.AI_API_KEY = 'sk-test-secret-key';
process.env.FRONTEND_URL = 'http://localhost:5173';
export const { createApp } = await import('../app.js');
export const { db } = await import('../config/database.js');
export const { default: jwt } = await import('jsonwebtoken');
export const { default: bcrypt } = await import('bcrypt');
import request from 'supertest';
export { request };

export const app = createApp();
export const calls = [];
let handlers = [];
export function fakeDb(list = []) {
  handlers = list; calls.length = 0;
  const run = async (sql, params = {}) => {
    calls.push({ sql, params });
    for (const [re, fn] of handlers) if (re.test(sql)) return typeof fn === 'function' ? fn(params, sql) : fn;
    return { recordset: [], rowsAffected: [0] };
  };
  db.query = run; db.transaction = async (work) => work(run);
}
export const rows = (...r) => ({ recordset: r, rowsAffected: [r.length] });
export const affected = (n) => ({ recordset: [], rowsAffected: [n] });
export const adminRow = (over = {}) => ({ AdminId: 1, FullName: 'Waqas Aziz', Email: 'admin@example.com', PasswordHash: bcrypt.hashSync('CorrectHorse9', 4), Role: 'SuperAdmin', IsActive: true, FailedLoginCount: 0, LockedUntil: null, LastLoginAt: null, ...over });
export const bearer = (id = 1) => `Bearer ${jwt.sign({ role: 'x' }, process.env.JWT_SECRET, { subject: String(id), issuer: 'developer-universe', expiresIn: '1h' })}`;
export const authedDb = (role = 'SuperAdmin', extra = []) => fakeDb([[/FROM dbo\.Admins WHERE AdminId/, rows(adminRow({ Role: role }))], ...extra]);
export const PDF = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF');
