# Developer Universe — Backend API (Waqas Aziz)

Node.js + Express + Microsoft SQL Server. Independent of the React frontend; communicates only over REST (`/api/v1`).
Architecture: **routes → controllers → services → repositories → SQL Server** (parameterised queries only).

## 1. Requirements
- Node.js 18+ (`node -v`)
- Microsoft SQL Server 2017+ (Express edition is fine) **with SQL Server Authentication enabled** and **TCP/IP enabled on port 1433**
  (SQL Server Configuration Manager → SQL Server Network Configuration → Protocols → TCP/IP = Enabled, then restart the SQL Server service;
  SSMS → server Properties → Security → "SQL Server and Windows Authentication mode").
- A SQL login that may create databases. Quick way (run in SSMS on `master`):
  ```sql
  CREATE LOGIN du_app WITH PASSWORD = 'Use-A-Strong-Password-1!';
  ALTER SERVER ROLE dbcreator ADD MEMBER du_app;   -- needed only for the first setup
  ```
  After setup you may revoke `dbcreator` and give `du_app` only `db_datareader`, `db_datawriter` on `DeveloperUniverseDB`.

## 2. Install and configure
```bash
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env
```
Edit `.env`: `DB_USER`, `DB_PASSWORD`, `DB_SERVER` (`localhost`, or `localhost\SQLEXPRESS` is NOT supported by the driver here: use host + `DB_PORT`),
`FRONTEND_URL`, and two random 32+ char secrets:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"   # run twice: JWT_SECRET, COOKIE_SECRET
```
Optional: `AI_API_KEY` (+ `AI_MODEL`, `AI_BASE_URL` for any OpenAI-compatible provider), `SMTP_*` + `ADMIN_EMAIL` for contact emails.
Never commit `.env`.

## 3. Create the database
**Option A (one command):**
```bash
npm run db:setup      # runs database/01_create_database.sql, 02_schema.sql, 03_seed.sql
npm run db:check      # verifies the connection and lists row counts of all 14 tables
```
**Option B (manual, SSMS / Azure Data Studio):** open and execute in this order: `01_create_database.sql` (on master), `02_schema.sql`, `03_seed.sql`.
All scripts are re-runnable (they check for existing objects/rows).

Seed data contains only verified facts. Anything in `[square brackets]` is a placeholder; replace it through the admin API
(`PUT /admin/profile`, `PUT /admin/education/:id`, ...). Project statuses (Concept/InProgress/Completed) are best guesses - please verify.

## 4. Create the first admin
```bash
npm run create-admin -- "Waqas Aziz" you@example.com
```
The password is typed at a prompt (min 10 chars, letters + digits) and stored as a bcrypt hash. The first admin becomes `SuperAdmin`, later ones `Editor`.
Roles: **Editor** = create/update content, update message status, view analytics. **SuperAdmin** = everything, including deletes, resume upload, settings and audit log.

## 5. Start
```bash
npm run dev      # auto-restart on change
npm start        # production
```
Check http://localhost:5000/api/v1/health → `{"success":true,...,"database":"connected"}`.

## 6. Connect the React frontend
See `frontend-patch/README.txt` (replace `src/services/api.js`, set `VITE_API_URL=http://localhost:5000/api/v1` and `VITE_CV_URL=http://localhost:5000/api/v1/resume`).
`FRONTEND_URL` in the server `.env` must equal the frontend origin (CORS allow-list, comma-separated for several).
Upload the CV once as SuperAdmin: `POST /api/v1/admin/resume` (form-data field `resume`, PDF, max 5 MB).

## 7. Admin authentication model
- `POST /auth/login` sets an **HTTP-only, signed** `token` cookie (8 h) and a readable `csrfToken` cookie; the body also returns `csrfToken`.
- Browser admin requests that change data must send header `X-CSRF-Token: <csrfToken>` (double-submit CSRF protection).
- Non-browser clients (scripts) may use `Authorization: Bearer <jwt>`; CSRF does not apply to bearer requests.
- 5 failed logins lock the account for 15 minutes; login is also IP rate-limited (10 / 15 min).
- Cross-site deployment (frontend and API on different registrable domains): set `COOKIE_SAMESITE=none` and use HTTPS.

## 8. Security summary
bcrypt (cost 12) · JWT (HS256, issuer-checked, admin re-validated on every request so deactivation is instant) · Helmet · CORS allow-list ·
Zod validation with `.strict()` bodies · parameterised SQL · rate limits (global, login, contact, AI, analytics) · upload allow-list + magic-byte check +
random filenames + size limits · resume folder never served statically · audit log (`AuditLogs`) for admin writes · no stack traces or DB details in responses ·
analytics store no IP / user agent · AI conversations use a salted hash as visitor id.

**Retention:** AI conversations are deleted `AI_RETENTION_DAYS` (default 30) after last activity; analytics rows after `ANALYTICS_RETENTION_DAYS` (default 365). A daily job runs at start-up and every 24 h.

## 9. Tests
```bash
npm test      # 43 integration tests (Express + supertest)
```
These tests exercise the real Express app, middleware, validation, auth, CSRF, RBAC, uploads, AI flow and rate limits with the **SQL layer stubbed in memory**
(no SQL Server needed). They do **not** execute your T-SQL. To verify against the real database, run `npm run db:setup`, `npm run db:check`, then the Postman
collection `postman/DeveloperUniverse.postman_collection.json` (53 requests; set `adminEmail` / `adminPassword`; run folders top to bottom).

## 10. Deployment notes
Set `NODE_ENV=production`, `TRUST_PROXY=true` behind Nginx/Azure/Render, HTTPS only (cookies become `Secure`), strong unique secrets, `DB_ENCRYPT=true` and
`DB_TRUST_SERVER_CERT=false` for hosted SQL (Azure SQL), a least-privilege SQL login, and persistent storage for `uploads/`. Run with a process manager (`pm2 start server.js`).
Responses: `{ success, message, data, pagination? }` / `{ success:false, message, errors? }`. Full endpoint list: `docs/API.md`.
