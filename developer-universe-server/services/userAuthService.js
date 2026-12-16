
import crypto from 'node:crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import * as repo from '../repositories/userRepository.js';

const DUMMY_HASH = bcrypt.hashSync('timing-equalisation-only', 12);

export const publicUser = (user) => ({
  id: user.UserId,
  fullName: user.FullName,
  email: user.Email,
  phone: user.Phone ?? null,
  bio: user.Bio ?? null,
  profileImage: user.ProfileImage ?? null,
  createdAt: user.CreatedAt ?? null,
  lastLoginAt: user.LastLoginAt ?? null,
});

export async function register({ fullName, email, password }) {
  const existing = await repo.findByEmail(email);

  if (existing) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await repo.create({
    fullName,
    email,
    passwordHash,
  });

  return {
    user: publicUser(user),
    ...createSession(user),
  };
}

export async function login(email, password) {
  const user = await repo.findByEmail(email);

  if (
    user?.LockedUntil &&
    new Date(user.LockedUntil) > new Date()
  ) {
    throw new ApiError(
      429,
      'Account temporarily locked after repeated failed logins. Try again later.'
    );
  }

  const match = await bcrypt.compare(
    password,
    user?.PasswordHash || DUMMY_HASH
  );

  if (!user || !match || !user.IsActive) {
    if (user) await repo.recordFailure(user.UserId);

    throw new ApiError(401, 'Invalid email or password');
  }

  await repo.recordSuccess(user.UserId);

  const updatedUser = await repo.findById(user.UserId);

  return {
    user: publicUser(updatedUser || user),
    ...createSession(updatedUser || user),
  };
}

function createSession(user) {
  const token = jwt.sign(
    {
      role: 'User',
      tokenType: 'user',
    },
    env.jwtSecret,
    {
      subject: String(user.UserId),
      expiresIn: env.jwtExpires,
      issuer: 'developer-universe',
      audience: 'developer-universe-user',
      algorithm: 'HS256',
    }
  );

  return {
    token,
    csrfToken: crypto.randomBytes(24).toString('hex'),
  };
}

export async function changePassword(userId, current, next) {
  const user = await repo.findById(userId);

  if (
    !user ||
    !(await bcrypt.compare(current, user.PasswordHash))
  ) {
    throw new ApiError(400, 'Current password is incorrect');
  }

  if (current === next) {
    throw new ApiError(
      400,
      'New password must be different from the current password'
    );
  }

  await repo.updatePassword(
    userId,
    await bcrypt.hash(next, 12)
  );
}
