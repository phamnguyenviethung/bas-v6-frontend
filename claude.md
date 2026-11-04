# Working in BAS frontend

Read [ARCHITECTURE.md](./ARCHITECTURE.md) for the workspace map and [AGENTS.md](./AGENTS.md) for contribution rules.

- Keep each feature’s UI, hooks, services and tests together under `src/features/<feature>`.
- Views render; hooks coordinate; services own rules and I/O. Test behavior at the owning layer.
- Use `src/shared` for app-local reuse and `@bas/ui`, `@bas/api`, `@bas/utils` for workspace reuse.
- Keep routes thin and use public feature/package exports. Regenerate Orval and route trees.
- Preserve Confessions SSR and server-only backend configuration. Keep dashboard cookie sessions and role checks independent.
- Run `pnpm check:architecture`, `pnpm typecheck`, `pnpm test`, and `pnpm build` for cross-app changes.
- Check responsive UI and keyboard interactions; distinguish fixtures from real-service verification.
