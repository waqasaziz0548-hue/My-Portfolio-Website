import { env } from '../config/env.js';
import { logger } from '../utils/logger.js';
export const notFound = (req, res) => res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.path}` });
export function errorHandler(err, req, res, _next) {
  let status = err.status || err.statusCode || 500; let message = err.expose ? err.message : 'Internal server error'; let errors = err.errors;
  if (err.name === 'MulterError') { status = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400; message = err.code === 'LIMIT_FILE_SIZE' ? 'File is too large' : 'Invalid file upload'; }
  else if (err.type === 'entity.parse.failed') { status = 400; message = 'Invalid JSON body'; }
  else if (err.type === 'entity.too.large') { status = 413; message = 'Request body too large'; }
  else if (err.number === 2627 || err.number === 2601) { status = 409; message = 'A record with the same unique value already exists'; }
  else if (err.number === 547) { status = 409; message = 'The operation conflicts with related data'; }
  else if (['ESOCKET', 'ELOGIN', 'ETIMEOUT', 'ECONNCLOSED', 'ENOTOPEN', 'ECONNREFUSED'].includes(err.code)) { status = 503; message = 'The database is currently unavailable'; }
  if (status >= 500) { logger.error('Unhandled error', { path: req.path, message: err.message, stack: err.stack }); if (message === 'Internal server error' || status === 503) { /* generic */ } }
  const body = { success: false, message, ...(errors ? { errors } : {}) };
  if (!env.isProd && status >= 500) body.debug = err.message; // never a stack trace; never in production
  res.status(status).json(body);
}
