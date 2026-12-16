
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import * as adminRepo from '../repositories/adminRepository.js';

const extract = (req) => {
  const h = req.headers.authorization;

  if (h?.startsWith('Bearer ')) {
    return {
      token: h.slice(7),
      via: 'bearer',
    };
  }

  if (req.signedCookies?.token) {
    return {
      token: req.signedCookies.token,
      via: 'cookie',
    };
  }

  return null;
};

async function load(req) {
  const t = extract(req);

  if (!t) return false;

  try {
    const p = jwt.verify(t.token, env.jwtSecret, {
      issuer: 'developer-universe',
      algorithms: ['HS256'],
    });

    // Reject normal User tokens from Admin authentication.
    if (
      p.tokenType === 'user' ||
      !['SuperAdmin', 'Editor'].includes(p.role)
    ) {
      return false;
    }

    const admin = await adminRepo.findById(p.sub);

    if (!admin || !admin.IsActive) {
      return false;
    }

    req.admin = {
      id: admin.AdminId,
      role: admin.Role,
      email: admin.Email,
      name: admin.FullName,
    };

    req.authVia = t.via;

    return true;
  } catch (e) {
    if (
      e.name === 'JsonWebTokenError' ||
      e.name === 'TokenExpiredError' ||
      e.name === 'NotBeforeError'
    ) {
      return false;
    }

    throw e;
  }
}

export const optionalAuth = asyncHandler(
  async (req, _res, next) => {
    await load(req);
    next();
  }
);

export const requireAuth = asyncHandler(
  async (req, _res, next) => {
    if (!(await load(req))) {
      throw new ApiError(401, 'Authentication required');
    }

    next();
  }
);

export const requireRole = (...roles) => (req, _res, next) => {
  if (roles.includes(req.admin?.role)) {
    return next();
  }

  next(
    new ApiError(
      403,
      'You do not have permission to perform this action'
    )
  );
};

// CSRF protection for Admin cookie-authenticated requests.
export function csrfProtect(req, _res, next) {
  if (
    ['GET', 'HEAD', 'OPTIONS'].includes(req.method) ||
    req.authVia !== 'cookie'
  ) {
    return next();
  }

  const h = req.get('x-csrf-token');
  const c = req.cookies?.csrfToken;

  if (
    !h ||
    !c ||
    h.length !== c.length ||
    !crypto.timingSafeEqual(
      Buffer.from(h),
      Buffer.from(c)
    )
  ) {
    return next(
      new ApiError(403, 'Invalid or missing CSRF token')
    );
  }

  next();
}
