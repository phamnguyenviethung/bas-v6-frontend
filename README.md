# BAS v6 Frontend

Frontend monorepo for BAS v6, using pnpm workspaces and Nx.

## Workspace

- `apps/dashboard` — staff dashboard (port 5174)
- `apps/confessions` — public confession submission site (port 5173)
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
the dashboard, or `pnpm dev:all` to start both. The apps use ports 5173 and
5174. The frontend expects the backend at `http://localhost:3344` by default.
Set `VITE_API_BASE_URL` to change it.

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
