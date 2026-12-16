# REST API — base URL `/api/v1`
Auth column: **Public**, **Admin** (Editor or SuperAdmin), **Super** (SuperAdmin only). Admin cookie writes need `X-CSRF-Token`.
Success: `{success:true,message,data,pagination?}` · Error: `{success:false,message,errors?:[{field,message}]}`
Status codes: 200/201/204 ok · 400 validation · 401 unauthenticated · 403 forbidden/CSRF/CORS · 404 · 409 duplicate · 413 file too big · 415 file type · 429 rate limit · 503 DB/AI unavailable.

| Method | Path | Auth | Notes |
|---|---|---|---|
| GET | /health | Public | DB connectivity |
| POST | /auth/login | Public | `{email,password}`; sets cookies; 10 / 15 min / IP |
| POST | /auth/logout | Public | clears cookies |
| GET | /auth/me | Admin | returns admin + csrfToken |
| POST | /auth/change-password | Admin | `{currentPassword,newPassword}` (min 10, letter+digit) |
| GET | /profile | Public | resume path hidden; `hasResume` flag |
| GET | /profile/social-links | Public | |
| PUT | /admin/profile | Admin | partial update |
| GET | /skills, /skills/:id | Public | `?includeHidden=true` honoured only for admins |
| POST/PUT | /admin/skills, /admin/skills/:id | Admin | |
| DELETE | /admin/skills/:id | Super | |
| GET | /projects | Public | `page,limit(≤50),search,category,tech,status,featured` |
| GET | /projects/featured | Public | |
| GET | /projects/:slug | Public | includes images |
| POST/PUT | /admin/projects, /admin/projects/:id | Admin | `techStack` is an array |
| DELETE | /admin/projects/:id | Super | deletes image files too |
| POST | /admin/projects/:id/images | Admin | multipart `images` (≤5; png/jpg/webp; 5 MB) + optional `caption` |
| PUT | /admin/projects/:id/thumbnail | Admin | multipart `thumbnail` |
| DELETE | /admin/projects/:id/images/:imageId | Super | |
| GET | /education, /achievements, /experience | Public | |
| POST/PUT | /admin/education, /admin/achievements, /admin/experience (+ `/:id`) | Admin | |
| DELETE | /admin/education/:id, /admin/achievements/:id, /admin/experience/:id | Super | |
| POST | /contact | Public | `{name,email,subject,message}`; 5 / hour / IP; honeypot field `website` must be empty; email notification |
| GET | /admin/messages | Admin | `page,limit,status,search` |
| GET | /admin/messages/:id | Admin | |
| PATCH | /admin/messages/:id/status | Admin | New, Read, Replied, Archived, Spam |
| DELETE | /admin/messages/:id | Super | |
| GET | /resume | Public | PDF download (attachment, nosniff) |
| POST | /admin/resume | Super | multipart `resume`, PDF only, 5 MB, replaces old file |
| POST | /ai/chat | Public | `{message(≤500),sessionId?}` → `{sessionId,reply}`; 20 / 10 min / IP |
| GET/DELETE | /ai/conversation/:sessionId | Public | session id is an unguessable UUID |
| GET | /admin/ai/stats | Admin | conversation/message counts |
| POST | /analytics/page-view | Public | `{path,referrer?}` → 204; stores path, referrer host, device class |
| GET | /admin/analytics/overview | Admin | totals, 7/30 day, devices, referrers, daily trend |
| GET | /admin/analytics/pages | Admin | |
| GET | /admin/analytics/recent-visitors | Admin | last 50 views, no identifiers |
| GET | /admin/settings | Admin | |
| PUT | /admin/settings | Super | keys: `site_tagline`, `career_objective`, `available_for_work` |
| GET | /admin/audit-logs | Super | last 100 admin actions |

API field names are camelCase (e.g. `projectName`, `githubUrl`, `liveDemoUrl`, `linkedinUrl`); dates are `YYYY-MM-DD`.
