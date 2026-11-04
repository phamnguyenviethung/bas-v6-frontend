# BAS v6 Frontend

Frontend monorepo for BAS v6, using pnpm workspaces and Nx.

## Workspace

- `apps/dashboard` — staff dashboard (port 5235)
- `apps/confessions` — TanStack Start SSR confession site (port 5234)
- `packages/api` — Orval generated API client and Axios mutator
- `packages/ui` — shared shadcn/ui components and theme
- `packages/utils` — pure utilities shared across the workspace

Nx projects are `dashboard`, `confessions`, `api`, `ui`, and `utils`. Run
`pnpm exec nx graph` to inspect the workspace.

Apps organize business code under `src/features/<feature>`, app-local shared
code under `src/shared`, and reusable workspace code in `packages`. Components
render UI, hooks coordinate state, and services own business logic and I/O.
See [ARCHITECTURE.md](./ARCHITECTURE.md) and [claude.md](./claude.md) for boundaries
and contribution rules.

```sh
pnpm check:architecture
pnpm typecheck
pnpm test # Bun is required
pnpm build
```

## Getting started

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

`pnpm dev` starts the public Confessions app. Use `pnpm dev:dashboard` to start
the dashboard, or `pnpm dev:all` to start both in parallel through pnpm (without Nx). Confessions uses port 5234;
the dashboard uses port 5235.

Confessions reads `BACKEND_API_URL` only on its server. The browser calls
same-origin `/api/confessions/`, `/api/confessions/upload/signature` and
`/api/confessions/mine`. No generic upstream proxy is exposed. Set this variable
in the SSR runtime as well as local `.env.local`; never prefix it with `VITE_`.
The dashboard independently keeps using `VITE_API_BASE_URL`.

Set `TRUST_PROXY=true` only behind a trusted reverse proxy that overwrites
`X-Forwarded-For`. Otherwise the Start server forwards its socket client IP.

The pages render on the server. FingerprintJS runs after hydration and supplies
one shared browser ID to submission and the `/mine` archive. Mine is fetched on
the client after identification; changing browser/device settings can change
that ID. Posts previously sent without an ID cannot be recovered by mine.

Files are validated locally, then uploaded directly to Cloudinary with signed
parameters obtained through the Start server. Cloudinary URLs remain visible;
the actual backend URL stays on the server. The development-only backend
multipart upload helper is not used by the public app.

```sh
pnpm --filter @bas/confessions test  # Bun is required for these tests
pnpm --filter @bas/confessions typecheck
pnpm --filter @bas/confessions build
pnpm --filter @bas/confessions start # Preview the production SSR build
```

## Dashboard setup

Start the backend on port 3344, set its `DASHBOARD_URL=http://localhost:5235`, then run `pnpm dev:dashboard`.
`VITE_API_BASE_URL` configures the dashboard API; `VITE_CONFESSIONS_URL` configures its public-site link.
For deployment, serve the dashboard and API on the same site (or behind a reverse proxy) so session cookies work reliably.

If the database has no administrator, run this **in the backend repository**:

```sh
bun run staff:create-admin
```

The CLI reads `.env.local` and prompts for name, email and a hidden password. For another environment, run
`bun --env-file=<your-env-file> scripts/create-admin.ts`. Then sign in with that account. Public staff signup is disabled.

Staff can load older submissions in the dashboard and review cards at `/moderation`. The queue supports selecting up to 20 loaded pending posts for batch approval. New submissions stay pending until approved. The detail view on the moderation page supports individual status changes and audit history.
Admins also manage people, roles and active sessions. The server enforces these permissions; hiding a link is only a UI convenience.
API errors provide retry feedback, and logout clears cached workspace data.

## Generate API client

Start the backend, then run:

```sh
pnpm gen:api
```

Or point generation at another OpenAPI JSON URL with:

```sh
API_SCHEMA_URL=https://your-api/openapi/json pnpm gen:api
```

Generated clients are written under `packages/api/src/generated/bas-v6`.
Dashboard operations are exported from `@bas/api/dashboard` and should be regenerated when
the backend's OpenAPI schema changes.

Generation also writes the three public Confessions operations to
`packages/api/src/generated/confessions`, exported from `@bas/api/confessions`.
This separate entry uses a same-origin Axios mutator and does not import the
dashboard's backend URL configuration. Response models come from the backend's
explicit OpenAPI schemas. Do not edit generated files manually.

## Staff workspace

Run the backend database migrations before opening the redesigned staff workspace. Better Auth is pinned to 1.7.16
in both applications. Login supports email/password and Google; Google must match an active staff email provisioned
by an admin. Set the backend Google client ID/secret and register `<BETTER_AUTH_URL>/api/auth/callback/google`.
Staff with no initial password use Google only.

The staff workspace has People and Roles tabs. Profiles contain generation, date of birth, sex, access activation
and an independent active/inactive work status. Each person can hold several roles. The role catalogue supports
immutable codes with editable names/descriptions; admin/staff grant the existing permissions, while other codes
have no permissions until supported by the backend. Sessions are encrypted cookies with a fixed eight-hour lifetime;
no session registry or session management UI remains. The backend applies live profile and role changes to existing
cookies and JWTs on the next request. See the backend README for migrations, bootstrap and integration tests.

## Dashboard onboarding and email import

Every active dashboard user completes onboarding once, including accounts created before this feature.
The three steps collect required full name/nickname, an optional avatar/description, and optional birth date/sex.
Each demographic field has its own “Không tiết lộ” checkbox; hidden values are cleared when saved.
DiceBear previews render locally from the library. JPG/PNG/WebP uploads (up to 5 MB) are sent to the authenticated
backend; configure `CLOUDINARY_AVATAR_UPLOAD_FOLDER` there. Completed profiles immediately update the sidebar.

Admins can use **Nhân sự → Import email** to paste up to 100 email addresses separated by newlines, commas or
semicolons. Existing accounts are skipped. New accounts receive the staff role, sign in with their verified
Google email and complete their own profile. Imports do not send invitations or create passwords.

## Dashboard on Netlify

Configure the dashboard site with base directory at the repository root, package directory `apps/dashboard`,
build command `pnpm exec nx run dashboard:build`, and publish directory `apps/dashboard/dist/client`.
Package-directory selection is a Netlify site setting, separate from the base directory. It selects the dashboard's
`netlify.toml` rather than the root configuration used by Confessions.

The build emits `index.html` and `_redirects` for `/`, `/staff`, `/moderation` and refreshed/deep-linked SPA routes.
A post-build verification rejects an output missing the HTML entry, SPA fallback or its referenced assets.
