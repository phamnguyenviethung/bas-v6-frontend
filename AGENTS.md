# Working in BAS frontend

Start with [ARCHITECTURE.md](./ARCHITECTURE.md). This workspace uses pnpm + Nx, React 19, TypeScript, TanStack Router/Start, React Query, Tailwind 4 and shadcn/ui.

## Put code with its owner

- Business code belongs in `apps/<app>/src/features/<feature>/`.
- A feature owns its components, hooks, services, queries, layouts, pages, contracts, styles and tests. Create only the folders it needs.
- App-specific shared code belongs in `src/shared/`.
- Workspace reuse belongs in `packages/`: `@bas/ui` for UI, `@bas/api` for transport/models, `@bas/utils` for portable functions. Use a domain package for larger shared business logic.
- Avoid app-wide `src/components`, `src/hooks` or `src/lib` catch-all folders.

## Keep UI and logic separate

- **Views** render models and forward events. Do not put API calls, upload queues, business validation or cache writes in components, pages or layouts.
- **Hooks** coordinate state, lifecycle, queries, mutations and UI callbacks. Call services rather than generated clients directly.
- **Services** own rules, validation, transformations and I/O. Do not import React, React Query or UI here. Inject complex I/O dependencies so tests can run without rendering React or calling real services.
- **Queries** own keys, options, pagination and cache changes.
- Use explicit prop/view-model contracts, not `ReturnType` of a hook.
- Keep feature layouts inside the feature; use `shared/layouts` for the app shell. Avoid unnecessary wrappers.

## Respect boundaries

- Keep routes thin: URL, metadata and loader/handler wiring.
- Import another feature through its public `index.ts`; use its separate `server` entry for API handlers. Use relative imports inside a feature.
- Shared app code must not import features. Packages must not import apps. Apps must not import each other.
- Use `@bas/*` package exports instead of relative paths into package source.
- Never export server code from a client barrel. Keep the `server-only` marker.
- Regenerate Orval files and `routeTree.gen.ts`; do not edit them manually.

## Preserve existing behavior

- Confessions uses TanStack Start SSR; dashboard retains its SPA configuration.
- Confessions imports `@bas/api/confessions` and calls same-origin endpoints. `BACKEND_API_URL` is server-only and must never become a `VITE_` variable. Keep dashboard API configuration separate.
- FingerprintJS runs after hydration only when the HttpOnly `bas_vid` cookie is missing; it is sent once to `/api/confessions/identity`, with explicit retry and no fallback ID. The browser never sends `visitorId` afterwards: the BFF reads the encrypted cookie and injects it upstream (`VISITOR_COOKIE_SECRET`, server-only).
- Create QueryClient per router/SSR request. Mine query is enabled only once the visitor session is ready.
- Content needs at least 100 characters, with **no 5,000-character cap**. Allow up to 10 files: images 10 MB, videos 100 MB/60 seconds.
- Retain input on failure, prevent duplicate sends, retry failed uploads and preserve media order. Keep assets reusable after 429; other submission errors may require re-upload because the backend cleans assets.
- Use one button to toggle light/dark. Follow the system before a user chooses, then persist their choice. Preserve responsive layouts, keyboard access and reduced motion. Reuse primitives from `@bas/ui`.

## Verify your change

```sh
pnpm check:architecture
pnpm typecheck
pnpm test                   # Requires Bun
pnpm build
```

Run checks appropriate to the change; run all four for a cross-app/package refactor. Check SSR HTML, hydration and private URL isolation when runtime boundaries change. Say which checks were mocked or needed real services.

Use `pnpm dev` for Confessions on 5234, `pnpm dev:dashboard` for dashboard on 5235, and `pnpm gen:api` when the backend/OpenAPI is available.

### Local dashboard login

To check Dashboard screens locally, sign in with the local-only Super Admin. Its credentials live in `../bas-v6-backend/.env.local` (gitignored) as `LOCAL_ADMIN_EMAIL` / `LOCAL_ADMIN_PASSWORD`; read them from there and never paste them into chat, commits or logs. Use them only against `localhost` with the local `DATABASE_URL`.

If the account is missing (fresh database), recreate it from `../bas-v6-backend` with `bun run staff:create-admin`, entering those same values. The script needs an interactive terminal (TTY); an agent without one can drive it through a pseudo-terminal (for example Python's `pty` module). Never point this at a production database. Update `ARCHITECTURE.md` when the structure or dependency rules change.
