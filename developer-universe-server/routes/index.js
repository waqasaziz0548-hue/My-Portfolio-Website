import { requireUserAuth, userCsrfProtect } from '../middleware/userAuth.js';
import { registerLimiter } from '../middleware/rateLimiters.js';
import * as userAuth from '../controllers/userAuthController.js';
import { Router } from 'express';
import { db } from '../config/database.js';
import { requireAuth, requireRole, optionalAuth, csrfProtect } from '../middleware/auth.js';
import { loginLimiter, contactLimiter, aiLimiter, analyticsLimiter } from '../middleware/rateLimiters.js';
import { validate, idParam } from '../validators/common.js';
import * as S from '../validators/schemas.js';
import { uploader, IMAGE_TYPES, PDF_TYPES } from '../middleware/upload.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ok } from '../utils/response.js';
import { ApiError } from '../utils/ApiError.js';
import * as auth from '../controllers/authController.js';
import * as profile from '../controllers/profileController.js';
import * as projects from '../controllers/projectController.js';
import * as contact from '../controllers/contactController.js';
import * as resume from '../controllers/resumeController.js';
import * as ai from '../controllers/aiController.js';
import * as analytics from '../controllers/analyticsController.js';
import * as settings from '../controllers/settingsController.js';
import skills from '../controllers/skillController.js';
import education from '../controllers/educationController.js';
import achievements from '../controllers/achievementController.js';
import experience from '../controllers/experienceController.js';

const SUPER = requireRole('SuperAdmin');
const router = Router();

router.get('/health', asyncHandler(async (_req, res) => {
  try { await db.query('SELECT 1 AS ok'); ok(res, { status: 'ok', database: 'connected' }, 'Healthy'); }
  catch { throw new ApiError(503, 'The database is currently unavailable'); }
}));

// ---------- Public ----------
router.post('/auth/login', loginLimiter, validate(S.loginSchema), auth.login);
router.post('/auth/logout', auth.logout);
router.get('/auth/me', requireAuth, auth.me);
router.post('/auth/change-password', requireAuth, csrfProtect, validate(S.changePasswordSchema), auth.changePassword);

router.get('/profile', profile.get);
router.get('/profile/social-links', profile.socialLinks);

router.get('/skills', optionalAuth, skills.list);
router.get('/skills/:id', idParam(), skills.get);

router.get('/projects', validate(S.projectQuery, 'query'), projects.list);
router.get('/projects/featured', projects.featured);
router.get('/projects/:slug', projects.getBySlug);

router.get('/education', education.list);
router.get('/achievements', optionalAuth, achievements.list);
router.get('/experience', experience.list);

router.post('/contact', contactLimiter, validate(S.contactSchema), contact.submit);
router.get('/resume', resume.download);

router.post('/ai/chat', aiLimiter, validate(S.chatSchema), ai.chat);
router.get('/ai/conversation/:sessionId', ai.getConversation);
router.delete('/ai/conversation/:sessionId', ai.deleteConversation);

router.post('/analytics/page-view', analyticsLimiter, validate(S.pageView), analytics.pageView);

// ---------- Normal User Authentication ----------
const user = Router();

user.post(
  '/auth/register',
  registerLimiter,
  validate(S.userRegisterSchema),
  userAuth.register
);

user.post(
  '/auth/login',
  loginLimiter,
  validate(S.loginSchema),
  userAuth.login
);

user.post(
  '/auth/logout',
  requireUserAuth,
  userCsrfProtect,
  userAuth.logout
);

user.get(
  '/auth/me',
  requireUserAuth,
  userAuth.me
);

user.put(
  '/profile',
  requireUserAuth,
  userCsrfProtect,
  validate(S.userProfileUpdateSchema),
  userAuth.updateProfile
);

user.post(
  '/auth/change-password',
  requireUserAuth,
  userCsrfProtect,
  validate(S.changePasswordSchema),
  userAuth.changePassword
);

router.use('/user', user);


// ---------- Admin (cookie or Bearer JWT; CSRF enforced for cookie sessions) ----------
const admin = Router();
admin.use(requireAuth, csrfProtect);

admin.put('/profile', validate(S.profileUpdate), profile.update);

const crudRoutes = (base, c, create, update) => {
  admin.post(base, validate(create), c.create);
  admin.put(`${base}/:id`, idParam(), validate(update), c.update);
  admin.delete(`${base}/:id`, SUPER, idParam(), c.remove); // only SuperAdmin may delete
};
crudRoutes('/skills', skills, S.skillCreate, S.skillUpdate);
crudRoutes('/education', education, S.educationCreate, S.educationUpdate);
crudRoutes('/achievements', achievements, S.achievementCreate, S.achievementUpdate);
crudRoutes('/experience', experience, S.experienceCreate, S.experienceUpdate);

admin.post('/projects', validate(S.projectCreate), projects.create);
admin.put('/projects/:id', idParam(), validate(S.projectUpdate), projects.update);
admin.delete('/projects/:id', SUPER, idParam(), projects.remove);
const imgUp = uploader({ folder: 'projects', types: IMAGE_TYPES, maxBytes: 5 * 1024 * 1024, field: 'images', multiple: true, maxCount: 5 });
const thumbUp = uploader({ folder: 'projects', types: IMAGE_TYPES, maxBytes: 5 * 1024 * 1024, field: 'thumbnail' });
admin.post('/projects/:id/images', idParam(), ...imgUp, validate(S.imageCaption), projects.addImages);
admin.put('/projects/:id/thumbnail', idParam(), ...thumbUp, projects.setThumbnail);
admin.delete('/projects/:id/images/:imageId', SUPER, idParam(), idParam('imageId'), projects.deleteImage);

admin.get('/messages', validate(S.messageQuery, 'query'), contact.list);
admin.get('/messages/:id', idParam(), contact.get);
admin.patch('/messages/:id/status', idParam(), validate(S.messageStatus), contact.setStatus);
admin.post('/messages/:id/reply', idParam(), validate(S.messageReply), contact.reply);
admin.delete('/messages/:id', SUPER, idParam(), contact.remove);

admin.post('/resume', SUPER, ...uploader({ folder: 'resume', types: PDF_TYPES, maxBytes: 5 * 1024 * 1024, field: 'resume' }), resume.upload);

admin.get('/analytics/overview', analytics.overview);
admin.get('/analytics/pages', analytics.pages);
admin.get('/analytics/recent-visitors', analytics.recent);
admin.get('/ai/stats', ai.stats);

admin.get('/settings', settings.list);
admin.put('/settings', SUPER, validate(S.settingsUpdate), settings.update);
admin.get('/audit-logs', SUPER, settings.auditLogs);

router.use('/admin', admin);
export default router;
