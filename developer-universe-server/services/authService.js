import crypto from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import * as repo from '../repositories/adminRepository.js';

const DUMMY_HASH = bcrypt.hashSync('timing-equalisation-only', 12); // so unknown emails cost the same time as wrong passwords
export async function login(email, password) {
  const admin = await repo.findByEmail(email);
  if (admin?.LockedUntil && new Date(admin.LockedUntil) > new Date()) throw new ApiError(429, 'Account temporarily locked after repeated failed logins. Try again later.');
  const match = await bcrypt.compare(password, admin?.PasswordHash || DUMMY_HASH);
  if (!admin || !match || !admin.IsActive) {
    if (admin) await repo.recordFailure(admin.AdminId);
    throw new ApiError(401, 'Invalid email or password');
  }
  await repo.recordSuccess(admin.AdminId);
  const token = jwt.sign({ role: admin.Role }, env.jwtSecret, { subject: String(admin.AdminId), expiresIn: env.jwtExpires, issuer: 'developer-universe', algorithm: 'HS256' });
  return { token, csrfToken: crypto.randomBytes(24).toString('hex'), admin: publicAdmin(admin) };
}
export const publicAdmin = (a) => ({ id: a.AdminId, fullName: a.FullName, email: a.Email, role: a.Role, lastLoginAt: a.LastLoginAt ?? null });
export async function changePassword(adminId, current, next) {
  const admin = await repo.findById(adminId);
  if (!admin || !(await bcrypt.compare(current, admin.PasswordHash))) throw new ApiError(400, 'Current password is incorrect');
  if (current === next) throw new ApiError(400, 'New password must be different from the current password');
  await repo.updatePassword(adminId, await bcrypt.hash(next, 12));
}
