# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Student administrators and moderators (organized across school cohorts / `generation`s) who voluntarily operate the anonymous high school BAS Confession page behind the scenes.

Roles span `Super Admin` (full system, people, role, category, and appearance governance) and permissioned staff/content moderators (`confessions:read`, `confessions:manage`, `content:manage`). Work happens primarily on desktop during moderation and administration sessions, with responsive support for mobile checks. Staff identities are strictly private and never disclosed publicly.

## Product Purpose

BAS Workspace is the private internal administration and moderation dashboard for BAS Confession. It enables the student management team to review and approve incoming anonymous confessions, publish batches consistently to their external page, organize categories and FAQs, control seasonal appearance on the public site, manage team access across cohorts, and connect personal AI assistants via MCP.

Success means moderators can process queues rapidly and accurately with full audit history, zero leakage of private identities, and strict role-based isolation.

## Positioning

A specialized internal workspace tailored to a student-run high school confession operation: pairs high-throughput batch approval using numbered publishing templates with automated AI categorization and highlight suggestions, automatic MCP OAuth 2.1 authorization for AI assistants, live public-site theme management, and privacy-respecting cohort onboarding.

## Operating Context

- Runs as an internal TanStack Start SPA (`noindex, nofollow`, prerendered to `index.html`, port `5235`, Netlify static deploy) calling the backend via `VITE_API_BASE_URL` and Better Auth encrypted 8-hour HttpOnly cookies (`credentials: include`, no browser-storage tokens).
- **Access & onboarding:** Public signup is disabled. Accounts are created by a `Super Admin` (or via backend `bun run staff:create-admin` bootstrap) for email/password or Google-only sign-in. Every active user completes a mandatory one-time onboarding wizard (required name and nickname, optional description, 61 local DiceBear styles or validated Cloudinary avatar upload, and optional birth date/sex with `"Không tiết lộ"` non-disclosure checkboxes) before workspace APIs unlock.
- **Core workflows:**
  - `/` (Overview): Rolling 24-hour (hourly) and 7/15/30 Vietnam-local day team and personal moderation analytics, status breakdown, and pending age.
  - `/moderation`: Cursor-paginated confession queue grouped by Vietnam-local day, up to 20-item batch approval with an ephemeral numbered-template review dialog, single-post status updates and audit history, manual/AI category assignment, classification retry, and AI highlight inspection.
  - `/categories`: Admin-only confession taxonomy CRUD (`name`, AI `description`, active status).
  - `/faqs`: Ordered FAQ management with a restricted Tiptap rich-text editor, live preview, `Ctrl/Cmd+S` save, unsaved-change warnings, and 409 revision-conflict comparison.
  - `/staff` & `/roles`: Super Admin people directory (filters by role, `generation`, access activation, work status; bulk email import up to 100 Google-only accounts) and non-hierarchical RBAC role editor with immutable role codes.
  - `/appearance`: Super Admin controls for public Confessions theme presets, decorations, and seasonal effects backed by inert `/theme-preview`.
  - `/profile`: Self-service identity/avatar updates, personal moderation statistics, and connected MCP AI applications management (plus `/oauth/authorize` consent flow).

## Capabilities and Constraints

- **Language & locale:** Vietnamese-only UI (`lang="vi"`).
- **Privacy & non-disclosure:** Never expose staff/admin identities, real names, cohort structure, or internal dashboard endpoints to the public Confessions site; respect `"Không tiết lộ"` demographic choices and keep dashboard fixtures/credentials isolated from `apps/confessions`.
- **RBAC & session integrity:** Backend enforces `isSuperAdmin`, `isActive`, `onboardingCompleted`, and live permissions (`confessions:read`, `confessions:manage`, `content:manage`) per request. Frontend rechecks session on 401 and 403, hides cached content on failed checks, scopes query keys to the signed-in user, cancels/clears queries on logout, and blocks self-deletion, self-deactivation, and self-role edits.
- **Operational limits & conflict safety:** Batch approval handles up to 20 loaded pending posts in one transaction (template numbers are not persisted). Email import accepts up to 100 addresses without sending invites or creating passwords. Manual category assignments increment task generation so in-flight AI classification never overwrites human edits. Deleting an assigned category is blocked (409). FAQ saves enforce optimistic revision locking.
- **Responsive & interaction expectations:** Responsive desktop sidebar and mobile drawer navigation, keyboard access (including lightbox arrows and `Ctrl/Cmd+S` save), single-button light/dark toggle, and `prefers-reduced-motion` support.

## Brand Commitments

- **Name & wordmark:** **BAS Workspace** (`bas/workspace.`, footer credit `Developed by BAS`, login credit `BAS · Không gian quản trị`).
- **Voice:** Clear, uncluttered, and professional Vietnamese copy focused on operational clarity.
- **Identity constraint:** Strictly private internal tool for a student-run high school confession team; protect all operator identities.

## Evidence on Hand

- **Auth & moderation assets:** `src/features/auth/assets/google-g.png` and 9 reaction SVG icons in `src/features/moderation/assets/reactions/` (`like.svg`, `love.svg`, `haha.svg`, `wow.svg`, `sad.svg`, `angry.svg`, `green-flag.svg`, `yellow-flag.svg`, `red-flag.svg`).
- **Avatar catalog:** Local DiceBear rendering (`@dicebear/core`, `@dicebear/styles`).
- **Shared UI primitives:** `@bas/ui` components and `@bas/utils` rich-text contracts.
- **Explicit absences (do not fabricate):** No external marketing proof, testimonials, SLA guarantees, or hardcoded moderation metrics outside live backend data.

## Product Principles

1. **Speed & Confidence in Moderation:** Streamline review, media inspection, and numbered-template batch publishing while guarding destructive or irreversible changes with explicit confirmations and revision checks.
2. **Human Judgment Over Automation:** Treat AI classification, highlights, and MCP assistants as helpers that accelerate staff work without silently overriding manual decisions.
3. **Strict Access Hygiene & Operator Privacy:** Enforce live RBAC, non-disclosure controls, and complete separation from public surfaces so student moderators remain protected.
4. **Quiet, Unambiguous Operational Copy:** Keep labels, status tags, and error/retry states concise, professional, and unmistakably Vietnamese.
