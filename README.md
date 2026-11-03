# BAS v6 Frontend

Frontend monorepo for BAS v6, using pnpm workspaces and Nx.

## Workspace

- `apps/dashboard` — staff dashboard (port 5174)
- `apps/confessions` — TanStack Start SSR confession site (port 5234)
- `packages/api` — Orval generated API client and Axios mutator
- `packages/ui` — shared shadcn/ui components and theme

Nx projects are `dashboard`, `confessions`, `api`, and `ui`. Run
`pnpm exec nx graph` to inspect the workspace.

## Getting started

```sh
pnpm install
cp .env.example .env.local
pnpm dev
```

`pnpm dev` starts the public Confessions app. Use `pnpm dev:dashboard` to start
the dashboard, or `pnpm dev:all` to start both. Confessions uses port 5234;
the dashboard uses port 5174.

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
They are exported from `@bas/api` as `basV6Api` and should be regenerated when
the backend's OpenAPI schema changes.

Generation also writes the three public Confessions operations to
`packages/api/src/generated/confessions`, exported from `@bas/api/confessions`.
This separate entry uses a same-origin Axios mutator and does not import the
dashboard's backend URL configuration. Response models come from the backend's
explicit OpenAPI schemas. Do not edit generated files manually.
