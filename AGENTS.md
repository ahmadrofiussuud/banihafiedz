# Bani Hafiedz Finance — Permanent Agent Instructions

## Product boundary

Build a private Indonesian-language family cashbook for exactly five authorized siblings: one admin and four members. It has one pooled family cash balance. It is not an ERP, double-entry accounting suite, inheritance calculator, payment processor, public SaaS, or marketing site.

## Confirmed financial rules

- All five users may read shared financial records and add actual transactions; there is no transaction approval.
- A saved, non-void actual transaction affects cash immediately. Plans, unpaid bills, debts, and receivables are not actual cash.
- Income sources include Scaffolding, Garam, Tembakau, and admin-configurable categories.
- Default Garam split: worker `1/3`, family remainder `2/3`. Default Tembakau split: farmer `1/2`, family remainder `1/2`. Defaults are configurable and must not hide manual adjustments.
- Production costs and the distribution basis are not verified. Never assume costs are zero. Only the amount actually received by the family is cash income.
- Opening balance and reference date must be explicitly verified by the admin. Never invent or import unverified family figures.
- Normal UI uses correction/void with a reason and audit history, not permanent deletion.
- Loan receipts/repayments and receivable disbursements/collections are cash flows but not business income or operating expense.
- Business dates use `Asia/Jakarta`; money is integer IDR and must not use floating-point calculations.

## Users, privacy, and security

- Email/password accounts are admin-provisioned. No public sign-up or demo production credentials.
- Maximum five active authorized accounts must eventually be enforced atomically on the server/database.
- Authorization must exist on both server and database. Never trust role or actor values supplied by the browser.
- Attachments are private. Never expose service-role keys, real evidence, exports, credentials, or family financial data in source control, logs, fixtures, or screenshots.
- Use synthetic data until the Product Owner separately authorizes real data.

## Technical direction

- Next.js App Router, strict TypeScript, Tailwind CSS, adapted shadcn/ui, Lucide, Recharts, Supabase PostgreSQL/Auth/private Storage, Zod, Vitest, and Playwright.
- npm is the package manager. Commit `package-lock.json`. Add dependencies only in the phase that needs them.
- Keep the application modular but small. Prefer pure finance functions and explicit validation over speculative abstractions.
- The RSUD Figma file documented in `docs/DESIGN_SYSTEM.md` is the visual reference. Never modify it or copy hospital identity/data. Avoid generic AI dashboard styling.
- Deployment is Phase 08 only. Do not create remote repositories, production databases, or deployments earlier.

## Incremental workflow

Before changing code, read `docs/PROGRESS.md` and the documents relevant to the active phase. Execute only the explicitly authorized phase. Preserve user work and existing Git changes. Run the phase-appropriate tests, report real evidence, update authoritative documentation, and stop at the acceptance gate. Never fabricate passing checks or continue automatically.

Confirmed decisions, proposed technical decisions, open questions, and out-of-scope items must remain clearly separated in project documentation.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
