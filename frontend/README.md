# NainIT Solutions — Frontend

Company website built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.
Original sky/violet/mint UI with locally hosted Sora/Inter fonts, a 3D hero, mega menus, and animated cards/sliders.

## Quick start

Run these commands from `frontend/`:

```bash
npm ci
# Configure frontend/.env (API_URL=http://127.0.0.1:5050)
npm run dev                 # http://localhost:3000
```

Backend API lives in `../backend` and runs on `http://localhost:5050`.

## Structure

```
src/app/                  # routes: home, about, services, services/[slug],
                          # industries, industries/[slug], portfolio,
                          # portfolio/[slug], blog, blog/[slug], careers,
                          # contact, schedule-call, admin/login, dashboard
src/components/<page>/    # one primary component file per page
src/components/common/    # navbar, footer, page-hero, cta-banner, reveal
src/components/ui/        # button, card, input, section-heading, toaster
src/components/three/     # hero-scene (lazy-loaded, client-only)
src/{lib,data,hooks,context,types}/
public/images/            # all site imagery
```

## Checks

```bash
npm run lint          # eslint — must be clean
npx tsc --noEmit      # type check
npm run build         # production build (Webpack)
```

## Notes

- Slug pages (`services/[slug]`, `industries/[slug]`, `portfolio/[slug]`, `blog/[slug]`)
  are statically generated with per-page SEO metadata.
- Auth, contact, and application forms use the backend API through a same-origin proxy.
- API failures show errors and preserve form input. No simulated success or demo login.
- The dashboard loads the administrator inbox from MongoDB.

## Full-project commands

The repository contains two standalone packages: `frontend/` and `backend/`.
Run these shortcuts from `frontend/`:

```sh
npm run install:all   # install both packages from their lockfiles
npm run dev:api       # backend; requires backend/.env and MongoDB
# In another terminal, also inside frontend/:
npm run dev
npm run build:all     # build backend and frontend
```

From the repository root, use `npm --prefix frontend run dev` and
`npm --prefix backend run dev`. There is no root package.json.
Backend setup and administrator provisioning are documented in [backend README](../backend/README.md).

The frontend proxies `/api/*` to `API_URL` (default `http://127.0.0.1:5050`).
Set `API_URL` in `frontend/.env` when hosting the API elsewhere, then rebuild.
Port 5050 avoids the macOS AirPlay service on port 5000.

## Website behavior

Only administrators can sign in at `/admin/login`; public login and registration pages and the signup API are removed. Sessions restore through the admin-protected `/api/auth/me`.
Contact and career forms only confirm success after persistence; failures preserve input.
The admin dashboard at `/dashboard` includes an activity overview, searchable inquiry and call inboxes, a hiring inbox, record details, status updates, a website content library, and workspace settings. It supports mobile layouts and light/dark themes. Its API requires an administrator role. Inbox metrics cover the latest 50 inquiries (including call requests) and 100 applications, rather than lifetime totals.

Use `/admin/login` to sign in and access real website submissions in `/dashboard`. No preview or sample inbox is available. The website library links to published pages; editing content still happens in the source files.
Call requests at `/schedule-call` are saved as inquiries with the preferred date, time, time zone, topic, and optional phone. Admins confirm the time and send meeting details manually; no live calendar availability, automatic invites, or email delivery is configured.
The hiring inbox requires an administrator role. The website does not create demo sessions.
Service and industry pages use the editorial content in `frontend/src/data`; their existing API endpoints remain available.


Before publishing, verify company addresses, team profiles, case-study metrics,
testimonials, and hiring information. Fonts are hosted locally; production builds use Webpack.
