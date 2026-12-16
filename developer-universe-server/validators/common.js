import { z } from 'zod';
import { ApiError } from '../utils/ApiError.js';
export const validate = (schema, source = 'body') => (req, _res, next) => {
  const r = schema.safeParse(req[source] ?? {});
  if (!r.success) return next(new ApiError(400, 'Validation failed', r.error.issues.map((i) => ({ field: i.path.join('.') || source, message: i.message }))));
  Object.defineProperty(req, source, { value: r.data, writable: true, configurable: true, enumerable: true });
  next();
};
export const idParam = (name = 'id') => (req, _res, next) => {
  const v = req.params[name];
  if (!/^\d{1,10}$/.test(v) || Number(v) < 1) return next(new ApiError(400, 'Validation failed', [{ field: name, message: 'Must be a positive integer' }]));
  req.params[name] = Number(v); next();
};
export { z };
