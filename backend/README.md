# NainIT Solutions — Backend API

Express + Mongoose REST API with JWT auth. Requires a running MongoDB instance.

## Quick start

Run these commands from `backend/`:

```bash
npm ci
# Configure backend/.env with MONGO_URI + JWT_SECRET
npm run seed                # seed services + industries
npm run dev                 # http://localhost:5050
```

## Structure

```
src/models/         # User (bcrypt-hashed), Service, Industry, Contact, BlogPost
src/controllers/    # auth, service, industry, contact
src/routes/         # auth.routes, service.routes, industry.routes, contact.routes
src/middleware/     # auth.middleware (JWT guard), validation + error handler
src/config/         # MongoDB connection
src/utils/          # asyncHandler, JWT signing
src/app.ts          # HTTP app (helmet, CORS, morgan)
src/server.ts       # database and server startup
src/scripts/        # admin creation and non-destructive seed scripts
```

## Endpoints

| Method | Route | Auth |
|---|---|---|
| POST | `/api/auth/login` | — |
| GET | `/api/auth/me` | Administrator |
| GET | `/api/services` · `/api/services/:slug` | — |
| GET | `/api/industries` · `/api/industries/:slug` | — |
| POST | `/api/contact` | — |
| GET | `/health` | — |
| GET | `/api/contact` | Administrator |
| POST | `/api/contact/schedule` | — |
| PATCH | `/api/contact/:id` | Administrator |
| PATCH | `/api/applications/:id` | Administrator |
| POST | `/api/applications` | — |
| GET | `/api/applications` | Administrator |

## Checks

```bash
npx tsc -p tsconfig.json --noEmit
npm run build
npm test
```

## Env vars

Configure `.env`: `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES`, `FRONTEND_URL`.

JWT_SECRET must contain at least 32 characters and cannot be the example placeholder. Login allows 20 failed attempts per 15 minutes per IP; public forms allow 60 submissions per 15 minutes per IP. The seed command inserts missing slugs and preserves existing records.

Run `npm run test:integration` with local MongoDB running to verify real persistence. It creates and removes a unique `nainit_test_*` database. Set `TEST_MONGO_URI` to use a dedicated test server.

## Admin setup

If an administrator account already exists, use its credentials at `/admin/login`.
To create one, set `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` (at least 12 characters)
in your local `.env`, then run `npm run admin:create`.
The command requires MongoDB and refuses to overwrite or promote an existing account.
Remove those three setup values from `.env` afterward. No default credentials are provided.


The website package lives in [frontend](../frontend/README.md). Use a production MongoDB URI and JWT secret for deployment. Contact submissions are stored in MongoDB; automatic email notifications and calendar invitations are not configured.
