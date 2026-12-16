import { env } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import * as auth from '../services/authService.js';
import * as repo from '../repositories/adminRepository.js';
import { audit } from '../middleware/audit.js';

const base = () => ({ secure: env.isProd || env.cookieSameSite === 'none', sameSite: env.cookieSameSite, path: '/', maxAge: 8 * 3600 * 1000 });
export const login = asyncHandler(async (req, res) => {
  const { token, csrfToken, admin } = await auth.login(req.body.email, req.body.password);
  res.cookie('token', token, { ...base(), httpOnly: true, signed: true });      // JS can never read the JWT
  res.cookie('csrfToken', csrfToken, { ...base(), httpOnly: false });            // readable so the SPA can echo it in X-CSRF-Token
  req.admin = { id: admin.id }; audit(req, 'LOGIN', 'Admin', admin.id);
  ok(res, { admin, csrfToken }, 'Logged in successfully');
});
export const logout = asyncHandler(async (_req, res) => {
  const o = { path: '/', sameSite: env.cookieSameSite, secure: env.isProd || env.cookieSameSite === 'none' };
  res.clearCookie('token', { ...o, httpOnly: true, signed: true }); res.clearCookie('csrfToken', o);
  ok(res, null, 'Logged out successfully');
});
export const me = asyncHandler(async (req, res) => {
  const admin = await repo.findById(req.admin.id);
  ok(res, { admin: auth.publicAdmin(admin), csrfToken: req.cookies?.csrfToken ?? null }, 'Authenticated');
});
export const changePassword = asyncHandler(async (req, res) => {
  await auth.changePassword(req.admin.id, req.body.currentPassword, req.body.newPassword);
  audit(req, 'CHANGE_PASSWORD', 'Admin', req.admin.id); ok(res, null, 'Password changed successfully');
});
