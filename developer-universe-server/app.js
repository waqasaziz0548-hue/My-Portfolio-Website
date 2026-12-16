
import path from 'node:path';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import swaggerUi from 'swagger-ui-express';

import { env } from './config/env.js';
import { globalLimiter } from './middleware/rateLimiters.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { ApiError } from './utils/ApiError.js';
import { swaggerSpec } from './config/swagger.js';
import routes from './routes/index.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');

  if (env.trustProxy) {
    app.set('trust proxy', 1);
  }

  // Allowed frontend and local Swagger origins
  const allowedOrigins = new Set(env.frontendUrls);

  if (!env.isProd) {
    allowedOrigins.add(`http://localhost:${env.port}`);
    allowedOrigins.add(`http://127.0.0.1:${env.port}`);
  }

  // Security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: {
        policy: 'cross-origin',
      },
      contentSecurityPolicy: false,
    })
  );

  // CORS configuration
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin || allowedOrigins.has(origin)) {
          return cb(null, true);
        }

        return cb(
          new ApiError(403, 'Origin not allowed by CORS')
        );
      },

      credentials: true,

      methods: [
        'GET',
        'POST',
        'PUT',
        'PATCH',
        'DELETE',
      ],

      allowedHeaders: [
        'Content-Type',
        'Authorization',
        'X-CSRF-Token',
      ],

      maxAge: 600,
    })
  );

  // Global rate limiter
  app.use(globalLimiter);

  // Request body parser
  app.use(express.json({ limit: '20kb' }));

  // Cookie parser
  app.use(cookieParser(env.cookieSecret));

  // Swagger API Documentation
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customSiteTitle: 'Developer Universe API Documentation',
      explorer: true,
      swaggerOptions: {
        persistAuthorization: true,
        displayRequestDuration: true,
      },
    })
  );

  // Public project images
  app.use(
    '/uploads/projects',
    express.static(
      path.join(env.uploadsDir, 'projects'),
      {
        maxAge: '7d',
        index: false,
        setHeaders: (res) => {
          res.set('X-Content-Type-Options', 'nosniff');
        },
      }
    )
  );

  // Root endpoint
  app.get('/', (_req, res) => {
    res.json({
      success: true,
      message: 'Developer Universe API',
      data: {
        version: 'v1',
        docs: '/api-docs',
      },
    });
  });

  // API routes
  app.use('/api/v1', routes);

  // Not found handler
  app.use(notFound);

  // Global error handler
  app.use(errorHandler);

  return app;
}
