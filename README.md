<div align="center">

# BAS v6 Frontend

**pnpm + Nx monorepo powering the public BAS v6 Confessions SSR portal (`apps/confessions`) and the internal BAS Workspace moderation SPA (`apps/dashboard`), unified by OpenAPI-generated React Query contracts (`@bas/api`) and a shared UI/domain system (`@bas/ui`, `@bas/utils`).**

<br />

<p>
  <a href="https://pnpm.io/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/pnpm-dark.svg" /><img src="./docs/assets/logos/pnpm-light.svg" height="28" alt="pnpm" title="pnpm" /></picture></a>&nbsp;&nbsp;&nbsp;
  <a href="https://nx.dev/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/nx-dark.svg" /><img src="./docs/assets/logos/nx-light.svg" height="28" alt="Nx" title="Nx" /></picture></a>&nbsp;&nbsp;&nbsp;
  <a href="https://react.dev/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/react-dark.svg" /><img src="./docs/assets/logos/react-light.svg" height="28" alt="React" title="React" /></picture></a>&nbsp;&nbsp;&nbsp;
  <a href="https://tanstack.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/tanstack-dark.svg" /><img src="./docs/assets/logos/tanstack-light.svg" height="28" alt="TanStack Router & Start" title="TanStack Router & Start" /></picture></a>&nbsp;&nbsp;&nbsp;
  <a href="https://tanstack.com/query"><img src="./docs/assets/logos/reactquery.svg" height="28" alt="TanStack Query" title="TanStack Query" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://www.typescriptlang.org/"><img src="./docs/assets/logos/typescript.svg" height="28" alt="TypeScript" title="TypeScript" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://tailwindcss.com/"><img src="./docs/assets/logos/tailwindcss.svg" height="28" alt="Tailwind CSS" title="Tailwind CSS" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://ui.shadcn.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/shadcn-ui-dark.svg" /><img src="./docs/assets/logos/shadcn-ui-light.svg" height="28" alt="shadcn/ui" title="shadcn/ui" /></picture></a>&nbsp;&nbsp;&nbsp;
  <a href="https://vite.dev/"><img src="./docs/assets/logos/vite.svg" height="28" alt="Vite" title="Vite" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://bun.sh/"><img src="./docs/assets/logos/bun.svg" height="28" alt="Bun" title="Bun" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://www.better-auth.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/better-auth-dark.svg" /><img src="./docs/assets/logos/better-auth-light.svg" height="28" alt="Better Auth" title="Better Auth" /></picture></a>&nbsp;&nbsp;&nbsp;
  <a href="https://cloudinary.com/"><img src="./docs/assets/logos/cloudinary.svg" height="28" alt="Cloudinary" title="Cloudinary" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://www.netlify.com/"><img src="./docs/assets/logos/netlify.svg" height="28" alt="Netlify" title="Netlify" /></a>&nbsp;&nbsp;&nbsp;
  <a href="https://vercel.com/"><picture><source media="(prefers-color-scheme: dark)" srcset="./docs/assets/logos/vercel-dark.svg" /><img src="./docs/assets/logos/vercel-light.svg" height="28" alt="Vercel" title="Vercel" /></picture></a>
</p>

<sub>Brand icons sourced from <a href="https://svgl.app/">svgl.app</a></sub>

</div>

---

## Overview

**BAS v6 Frontend** separates public confession intake from internal staff operations inside one strongly typed monorepo:

- **`apps/confessions`** (TanStack Start SSR, port `5234` in dev): Public anonymous confession submission portal, personal archive (`/mine`), FAQ page (`/faq`), theme preview (`/theme-preview`), and same-origin Nitro `/api/*` BFF endpoints proxying cleanly to the backend.
- **`apps/dashboard`** (Static React + Vite SPA, port `5235` in dev): Internal **BAS Workspace** for confession triage, AI category & highlight review, analytics, staff onboarding, RBAC configuration, FAQ authoring, MCP PAT keys, and live dual-app seasonal appearance management.

Both apps consume a single shared OpenAPI-derived SDK (`@bas/api`), design-system/effects kit (`@bas/ui`), and pure validation package (`@bas/utils`) while keeping zero cross-app dependencies.

---

## Features

### Public Confessions Portal (`apps/confessions`)

- **Anonymous Submission & Signed Media**: Validates 100+ character submissions and uploads up to 10 media attachments directly to Cloudinary using SSR-brokered upload signatures.
- **Visitor Archive (`/mine`)**: Claims an encrypted HttpOnly visitor cookie from a fingerprint strictly after client hydration (once per browser) and displays a visitor's submitted confessions with live status progression and published DTO details.
- **FAQs & Remote Seasonal Themes**: Renders structured published FAQs (`/faq`) and applies remote seasonal theme presets (`default` and `xmas` with independent `decorEnabled` and `effectsEnabled` toggles) alongside an interactive `/theme-preview` route—automatically pausing motion while typing, opening overlays, or when `prefers-reduced-motion` is enabled.

### Internal BAS Workspace (`apps/dashboard`)

- **Analytics Overview**: Displays moderation throughput, queue backlog, and personal/team review activity across `1`, `7`, `15`, and `30`-day windows.
- **Moderation Queue (`/confessions`)**:
  - Single and template-numbered batch approval workflows (up to 20 confessions at once).
  - Per-staff reactions (`PUT /api/admin/confessions/:id/reaction`), pending queue insights, manual category overrides, and on-demand AI highlight summaries/flags.
- **Staff Directory, Onboarding & RBAC (`/staff`, `/roles`)**:
  - Interactive first-login staff onboarding with **61 selectable DiceBear avatar styles** (`@dicebear/core` + `@dicebear/collection`).
  - Bulk pre-provisioning supporting up to 100 staff emails per batch, active status controls, and a non-hierarchical RBAC permission matrix editor.
  - Personal `cfs_pat_...` key management for connecting external MCP AI clients.
- **Rich-Text FAQ Studio**: Restricted Tiptap authoring (`@bas/ui/components/basic-rich-text`) synced with `@bas/utils` JSON schema contracts, optimistic `revision` conflict diffing (`409`), and `Ctrl/Cmd+S` save shortcuts.
- **Appearance Studio (`/appearance`)**: Tabbed configuration for both **Confessions Site** (`/site-appearance`) and **BAS Workspace** (`/dashboard-appearance`) featuring scaled Light/Dark and Desktop/Mobile live previews, seasonal workspace snow shell, and a `ScaleLoader` (`react-spinners`) `PageLoader`.

---

## Architecture

### Monorepo & Runtime Architecture

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/diagrams/frontend-architecture.dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/diagrams/frontend-architecture.light.svg" />
    <img src="./docs/diagrams/frontend-architecture.light.svg" alt="BAS v6 Frontend Monorepo and Runtime Architecture" width="100%" />
  </picture>
</p>

> Interactive diagram (with guided views, boundary focus, and pan/zoom): [`docs/diagrams/frontend-architecture.html`](./docs/diagrams/frontend-architecture.html)

### Unidirectional Layer & Transport Flow

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/diagrams/frontend-layer-flow.dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/diagrams/frontend-layer-flow.light.svg" />
    <img src="./docs/diagrams/frontend-layer-flow.light.svg" alt="BAS v6 Frontend Feature Layer and Runtime Flow" width="100%" />
  </picture>
</p>

> Interactive diagram (with layer pipeline and SSR vs SPA views): [`docs/diagrams/frontend-layer-flow.html`](./docs/diagrams/frontend-layer-flow.html)

### Workspace Packages (`apps/*` & `packages/*`)

| Workspace Package | Path               | Responsibility                                                                           |
| :---------------- | :----------------- | :--------------------------------------------------------------------------------------- |
| **Public Portal** | `apps/confessions` | TanStack Start SSR portal, Nitro `/api/*` BFF proxy, FingerprintJS archive               |
| **BAS Workspace** | `apps/dashboard`   | Static Vite SPA for moderation, staff onboarding, RBAC, FAQs, and Appearance             |
| **`@bas/api`**    | `packages/api`     | Orval-generated TypeScript clients, TanStack Query hooks, and Zod schemas from OpenAPI   |
| **`@bas/ui`**     | `packages/ui`      | Shared shadcn/ui primitives, seasonal snow overlays, responsive shell, and Tiptap editor |
| **`@bas/utils`**  | `packages/utils`   | Pure utilities and structured FAQ document rules shared across frontend UI and backend   |

### Enforced Architectural Rules

Verified automatically in CI and locally by [`scripts/check-architecture.mjs`](./scripts/check-architecture.mjs):

1. **Strict Clean Layering**: Routes render Views cleanly and delegate state/mutations exclusively through feature **Hooks → Domain Services → `@bas/api`**; UI components and routes are blocked from importing `fetch`/Axios or calling transport clients directly.
2. **Zero Cross-App Imports**: `apps/confessions` and `apps/dashboard` never import each other; shared logic must live inside `@bas/api`, `@bas/ui`, or `@bas/utils`.
3. **BFF vs Direct SPA Isolation**:
   - `apps/confessions` proxies public API requests through same-origin Nitro SSR handlers reading server-only `BACKEND_API_URL`, preventing backend credentials from ever reaching public browser bundles.
   - `apps/dashboard` communicates directly with the BAS v6 API using Better Auth 8-hour HttpOnly cookies and JWTs.
4. **Post-Hydration Fingerprinting**: Visitor fingerprinting executes only after client hydration inside `apps/confessions`, once per browser, to claim an encrypted HttpOnly cookie; later requests never carry the visitor ID.

---

## Tech Stack

| Category                          | Technologies                                                                               |
| :-------------------------------- | :----------------------------------------------------------------------------------------- |
| **Monorepo & Tooling**            | `pnpm` Workspaces, Nx, Vite, Bun (tooling), Prettier                                       |
| **UI & Styling**                  | React 19, TypeScript, Tailwind CSS, shadcn/ui, Lucide Icons, `react-spinners`              |
| **Routing & Data**                | TanStack Router, TanStack Start (SSR / Nitro), TanStack Query, Axios                       |
| **Forms, Rich Text & Validation** | Zod, Orval OpenAPI Codegen, Tiptap (`basic-rich-text`)                                     |
| **Auth, Media & Identity**        | Better Auth Client, Cloudinary, FingerprintJS, DiceBear Avatars                            |
| **Hosting & Adapters**            | Netlify (`@netlify/vite-plugin-tanstack-start` dev), Vercel (`nitro` preset `vercel` prod) |

---

## Getting Started

### Prerequisites

- **Node.js** and **pnpm**
- Running **BAS v6 Backend** instance (default `http://localhost:3344` for local dev & OpenAPI codegen)

### Setup

1. **Install workspace dependencies**:

   ```bash
   pnpm install
   ```

2. **Configure environment variables**:

   Copy `.env.example` into `.env` (and app-level `.env` files as needed) and point `BACKEND_API_URL` / `VITE_API_URL` at your running BAS v6 Backend instance.

3. **Start development servers**:

   Run workspace tasks through Nx / pnpm workspace scripts (for example starting `confessions` or `dashboard` dev servers alongside backend `3344`).

4. **Regenerate `@bas/api` after backend OpenAPI changes**:

   With the backend running and serving `/openapi/json`:

   ```bash
   pnpm gen:api
   ```

   This runs Orval (`packages/api/orval.config.ts`) to regenerate strongly typed hooks, fetchers, and Zod validation schemas cleanly.

---

## Verification & Deployment

| Check                          | Command                   |
| :----------------------------- | :------------------------ |
| **Architecture & Layer Guard** | `pnpm check:architecture` |
| **Unit & Integration Tests**   | `pnpm test`               |
| **Full Monorepo Build**        | `pnpm build`              |
| **Regenerate OpenAPI SDK**     | `pnpm gen:api`            |

### Hosting Profiles

- **`apps/confessions` (SSR)**: Uses `@netlify/vite-plugin-tanstack-start` locally and targets **Vercel** Nitro serverless output when built with `VERCEL=1` or `DEPLOY_TARGET=vercel` (`apps/confessions/vercel.json`).
- **`apps/dashboard` (Static SPA)**: Outputs a prerendered static `dist/client` SPA deployed on Netlify (`netlify.toml`, `apps/dashboard/netlify.toml`) or Vercel (`apps/dashboard/vercel.json`) with SPA fallback rewrites.
