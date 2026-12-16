
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as userRepo from '../repositories/userRepository.js';

const extractUserToken = (req) => {
  const header = req.headers.authorization;

  if (header?.startsWith('Bearer ')) {
    return {
      token: header.slice(7),
      via: 'bearer',
    };
  }

  if (req.signedCookies?.userToken) {
    return {
      token: req.signedCookies.userToken,
      via: 'cookie',
    };
  }

  return null;
};

async function loadUser(req) {
  const tokenData = extractUserToken(req);

  if (!tokenData) return false;

  try {
    const payload = jwt.verify(tokenData.token, env.jwtSecret, {
      issuer: 'developer-universe',
      audience: 'developer-universe-user',
      algorithms: ['HS256'],
    });

    if (
      payload.tokenType !== 'user' ||
      payload.role !== 'User' ||
      !payload.sub
    ) {
      return false;
    }

    const user = await userRepo.findById(payload.sub);

    if (!user || !user.IsActive) return false;

    req.user = {
      id: user.UserId,
      email: user.Email,
      name: user.FullName,
    };

    req.authVia = tokenData.via;

    return true;
  } catch (error) {
    if (
      error.name === 'JsonWebTokenError' ||
      error.name === 'TokenExpiredError' ||
      error.name === 'NotBeforeError'
    ) {
      return false;
    }

    throw error;
  }
}

export const requireUserAuth = asyncHandler(
  async (req, _res, next) => {
    if (!(await loadUser(req))) {
      throw new ApiError(401, 'User authentication required');
    }

    next();
  }
);

export function userCsrfProtect(req, _res, next) {
  if (
    ['GET', 'HEAD', 'OPTIONS'].includes(req.method) ||
    req.authVia !== 'cookie'
  ) {
    return next();
  }

  const header = req.get('x-csrf-token');
  const cookie = req.cookies?.userCsrfToken;

  if (
    !header ||
    !cookie ||
    header.length !== cookie.length ||
    !crypto.timingSafeEqual(
      Buffer.from(header),
      Buffer.from(cookie)
    )
  ) {
    return next(
      new ApiError(403, 'Invalid or missing User CSRF token')
    );
  }

  next();
}
