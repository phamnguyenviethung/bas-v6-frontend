# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

High school students (along with alumni and members of the same school community) who want to share stories, feelings, or questions anonymously with their community. Visitors most often arrive from social media or bio links on mobile, as well as desktop browsers, and submit without creating an account.

The specific high school and the identities of the students running the page are intentionally undisclosed and must never be surfaced in product copy or metadata.

## Product Purpose

BAS Confession is the public anonymous submission portal (`/`) and personal submission status tracker (`/mine`) for a student-run high school confession page. Approved confessions are published to an external channel (such as a Facebook Page) rather than a public feed on this website.

Success means any student can compose and submit text plus photos or videos effortlessly without an account, get clear answers from live FAQs, and reliably check on `/mine` whether their submissions are still pending or have been reviewed.

## Positioning

A zero-account, privacy-preserving confession intake portal built for an informal, student-managed high school community: it isolates the public submission surface behind a same-origin BFF, never exposes management identities, supports resilient multi-file Cloudinary uploads with order-preserving retries, and links a visitor to their own sent archive (`/mine`) using post-hydration client-side identification.

## Operating Context

- Visitors open `/` to read the hero prompt, write a confession, attach photos or videos, and consult the FAQ section; after submitting, they visit `/mine` from the same browser/device to track moderation status and copy confession IDs.
- Runs as a TanStack Start SSR web app (port `5234`, Netlify adapter) calling same-origin BFF routes (`/api/confessions/`, `/api/confessions/upload/signature`, `/api/confessions/mine`, `/api/faqs`, `/api/site-appearance`).
- Appearance presets (`default`, `xmas`, `new-year`, `tet`), decorations, and seasonal effects are configured remotely by admins in Dashboard `/appearance` (`site_appearance`), while visitors control light/dark mode and can opt out of seasonal motion locally.

## Capabilities and Constraints

- **Language & locale:** Vietnamese-only UI (`lang="vi"`).
- **Surface scope:** `/` (submission composer + dynamic FAQ list), `/mine` (personal sent confessions & status), and `/theme-preview` (`noindex` inert preview used by Dashboard `/appearance`). There is no public confession feed on this web app.
- **Anonymity & runtime isolation:** Zero-account submission; `BACKEND_API_URL` stays strictly server-side behind the BFF and must never become a `VITE_` variable or appear in client assets. FingerprintJS initializes strictly after hydration with a single shared visitor ID, explicit retry on failure, and no fallback ID; posts sent without an ID cannot be recovered in `/mine`.
- **Non-disclosure of management:** Never disclose the real identities, school affiliations, personal details, or internal tools of the students moderating or operating the page. Public moderation metadata shows only safe actor kind and nickname.
- **Submission & media rules:** Minimum 100 characters with **no maximum character cap** (no 5,000-character limit). Up to 10 attachments per submission (images up to 10 MB; videos up to 100 MB and 60 seconds) uploaded directly to Cloudinary with signed parameters. Retain form input on failure, prevent duplicate sends, retry failed uploads, and preserve media order; keep assets reusable after HTTP 429, while other submission failures require re-upload because the backend cleans assets.
- **Dynamic content & resilience:** FAQ content comes solely from `/api/faqs` (empty lists hide the section; failed SSR loads seed a null state with retry — never use hardcoded fallback FAQs). `site_appearance` fails safely to defaults. Preserve responsive behavior, keyboard accessibility, single-button light/dark switching (system preference until toggled), and `prefers-reduced-motion` support.

## Brand Commitments

- **Name & wordmark:** **BAS Confession** (`bas/confession.`).
- **Voice:** Warm, approachable, and privacy-respecting Vietnamese copy (e.g., *"Chuyện của bạn, cứ kể ở đây."*, *"Một góc nhỏ để chia sẻ những điều trong lòng."*).
- **Assets:** Original BAS artwork (`BrandLogo` via `@bas/ui/components/brand-logo`, backed by `../../packages/ui/src/assets/bas-logo.png`); seasonal variations layer through dedicated decoration slots without modifying the core logo asset.
- **Identity constraint:** Grass-roots, student-managed high school confession service with strict confidentiality around its operators.

## Evidence on Hand

- **Brand artwork:** `../../packages/ui/src/assets/bas-logo.png` (shared via `@bas/ui/components/brand-logo`).
- **Seasonal theme assets:** Local SVG illustrations in `src/shared/theme/assets/` (`candy-cane.svg`, `christmas-lights.svg`, `christmas-ornament.svg`, `cozy-cocoa.svg`, `cozy-tree.svg`, `pine-sprig.svg`, `santa-hat.svg`, `warm-mail.svg`).
- **Live data:** Dynamic FAQs via `/api/faqs` and site appearance via `/api/site-appearance`; sample cards exist only for the inert `/theme-preview` route.
- **Explicit absences (do not fabricate):** No user testimonials, submission volume claims, school-official endorsement, legal/terms documents, or hardcoded fallback FAQ answers.

## Product Principles

1. **Zero-Friction Anonymity First:** Never introduce accounts, login gates, or backend leakage that could compromise student trust or privacy.
2. **Protect What People Shared:** Honor unrestricted confession length above the 100-character floor and preserve drafts, upload state, and attachment order across errors and retries.
3. **Keep Operators Invisible:** Never expose management identities, internal governance, or school-identifying operational details on the public site.
4. **Warm, Honest Vietnamese Copy:** Communicate with empathy and clarity without inventing testimonials, community statistics, or official endorsements.
5. **Reliable Across Mobile Links & Seasonal Modes:** Prioritize fast mobile reading/composing, keyboard access, reduced-motion respect, and graceful SSR fallbacks.
