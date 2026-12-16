
import { env } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import * as auth from '../services/userAuthService.js';
import * as repo from '../repositories/userRepository.js';

const cookieOptions = () => ({
  secure: env.isProd || env.cookieSameSite === 'none',
  sameSite: env.cookieSameSite,
  path: '/',
  maxAge: 8 * 3600 * 1000,
});

function setUserCookies(res, token, csrfToken) {
  const options = cookieOptions();

  res.cookie('userToken', token, {
    ...options,
    httpOnly: true,
    signed: true,
  });

  res.cookie('userCsrfToken', csrfToken, {
    ...options,
    httpOnly: false,
  });
}

export const register = asyncHandler(async (req, res) => {
  const { user, token, csrfToken } = await auth.register(req.body);

  setUserCookies(res, token, csrfToken);

  ok(res, { user, csrfToken }, 'Account created successfully');
});

export const login = asyncHandler(async (req, res) => {
  const { user, token, csrfToken } = await auth.login(
    req.body.email,
    req.body.password
  );

  setUserCookies(res, token, csrfToken);

  ok(res, { user, csrfToken }, 'Logged in successfully');
});

export const logout = asyncHandler(async (_req, res) => {
  const options = {
    path: '/',
    sameSite: env.cookieSameSite,
    secure: env.isProd || env.cookieSameSite === 'none',
  };

  res.clearCookie('userToken', {
    ...options,
    httpOnly: true,
    signed: true,
  });

  res.clearCookie('userCsrfToken', options);

  ok(res, null, 'Logged out successfully');
});

export const me = asyncHandler(async (req, res) => {
  const user = await repo.findById(req.user.id);

  if (!user || !user.IsActive) {
    res.clearCookie('userToken', {
      path: '/',
      httpOnly: true,
      signed: true,
    });

    throw new (await import('../utils/ApiError.js')).ApiError(
      401,
      'User account is unavailable'
    );
  }

  ok(
    res,
    {
      user: auth.publicUser(user),
      csrfToken: req.cookies?.userCsrfToken ?? null,
    },
    'Authenticated'
  );
});

export const updateProfile = asyncHandler(async (req, res) => {
  const current = await repo.findById(req.user.id);

  if (!current || !current.IsActive) {
    throw new (await import('../utils/ApiError.js')).ApiError(
      401,
      'User account is unavailable'
    );
  }

  await repo.updateProfile(req.user.id, {
    fullName: req.body.fullName ?? current.FullName,
    phone: req.body.phone === undefined ? current.Phone : req.body.phone,
    bio: req.body.bio === undefined ? current.Bio : req.body.bio,
  });

  const updated = await repo.findById(req.user.id);

  ok(res, { user: auth.publicUser(updated) }, 'Profile updated successfully');
});

export const changePassword = asyncHandler(async (req, res) => {
  await auth.changePassword(
    req.user.id,
    req.body.currentPassword,
    req.body.newPassword
  );

  ok(res, null, 'Password changed successfully');
});
