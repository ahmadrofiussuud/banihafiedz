# Project Progress

## Current phase

Phase 03 - Supabase Security Foundation (hosted database active; private account provisioning pending).

## Phase 00 completed

- Product discovery prompt pack read completely.
- Workspace confirmed empty, writable, and initially not a Git repository.
- Figma reference inspected read-only at nodes `1:1888`, `1:1889`, and `84:1962`.
- Desktop visual measurements and open product/security decisions recorded.

## Phase 01 work recorded

- Environment: Windows, Node.js `24.11.1`, npm `11.6.4`, Git `2.52.0`.
- Ports `3000`–`3005` were available before initialization.
- Official Next.js requirement (`Node.js >=20.9`) and Next 16 Active LTS status reviewed.
- Stable baseline selected: Next.js `16.3.5`, React `19.3.0`, TypeScript `5.9.3`, Tailwind CSS `4.3.3`, ESLint `9.39.3`.
- Initial online generator attempt failed with `ENOTFOUND`; packages were installed from an existing local npm cache without changing global configuration.
- Permanent documentation and route foundation prepared.
- Turbopack build hit an internal sandbox subprocess panic; the supported webpack fallback is used for local dev/build and must be reassessed in a normal environment.
- Parallel static-generation workers hit a Windows sandbox `EPERM`; Phase 01 serializes build workers and records the limitation for release review.
- The private session-bound root is marked dynamic, matching the no-public-cache requirement and avoiding inappropriate static output.

## Phase 02 work recorded

- The desktop and mobile visual language was derived from the read-only RSUD reference without copying hospital identity, terminology, or data.
- A reusable application shell now provides the 244 px desktop sidebar, top navigation, responsive 300 px mobile drawer, navigation states, account context, and synthetic-data notice.
- The login, dashboard, transaction, business, bill, debt/receivable, planning, report, and settings routes now use a consistent high-fidelity component system.
- The dashboard explicitly separates actual cash, unpaid obligations, and future plans; all displayed values are synthetic examples.
- Reusable headings, buttons, metric cards, panels, status pills, detail lists, route previews, and local SVG icons were added.
- Login remains intentionally non-functional until Phase 03: no public registration, demo credentials, or simulated authentication was added.

## Verification status

| Check | Result |
| --- | --- |
| Dependency installation and `package-lock.json` | Pass; offline cache, 364 packages, direct dependency tree clean |
| `npm test` | Pass; 4 tests covering routes, UI foundations, shared shell use, and private login constraints |
| `npm run lint` | Pass; 0 lint errors |
| `npm run typecheck` | Pass; 0 TypeScript errors |
| `npm run build` | Pass with webpack fallback; all required routes listed as dynamic |
| `npm run dev -- --hostname 127.0.0.1 --port 3000` | Pass; Next.js reported ready locally |
| Browser render check | Pass; `/login` and `/dashboard` rendered successfully at `127.0.0.1:3000` and were visually inspected |

The source, TypeScript, route manifest, production build, and primary browser views passed the Phase 02 gate.

## Guardrails

- No real family data, credentials, database, external write, remote repository, or deployment.
- All visible financial figures are clearly labelled synthetic preview data.
- Hosted Supabase changes have not started.

## Phase 03 local work recorded

- Server-side email/password login, logout, protected-route proxy, safe internal redirects, token rotation, and inactive-profile rejection are implemented.
- A reproducible SQL migration defines profiles, categories, opening balance, transactions, income splits, recurring bills, obligations, payments, audit logs, and private evidence Storage.
- All exposed tables enable RLS; anonymous grants are revoked and authorization uses `auth.uid()` plus admin-controlled profile records.
- The database enforces at most five active profiles and one active admin.
- Runtime application code does not require a secret/service-role key.
- A dedicated `Bani Hafiedz Finance` Supabase project is active in Singapore (`ap-southeast-1`); unrelated projects were not modified.
- Three hosted migrations were applied: security foundation, RLS optimization, and database-level public-signup blocking.
- Generated TypeScript database types and browser-safe project configuration are connected locally.
- Supabase security, performance, and health checks report no warning-or-higher issues.

## Phase 03 verification status

| Check | Result |
| --- | --- |
| Auth and redirect unit tests | Pass |
| RLS/schema guard tests | Pass |
| Full local test suite | Pass; 12 tests |
| TypeScript | Pass |
| ESLint on changed security/auth files | Pass |
| Production build | Pass; proxy and auth routes listed as dynamic |
| Local HTTP login form | Pass; HTTP 200 |
| Unauthenticated protected route | Pass; redirects to `/login?next=...` |
| Hosted migration/RLS integration | Pass; 10 tables, all RLS enabled, anonymous access revoked, audit writes protected, bucket private |
| Public signup live attempt | Pass; rejected by database with no Auth user created |
| Local app to hosted Auth | Pass; invalid credentials return the generic login error |

## Remaining environment notes

- Reassess webpack fallback, serialized workers, and the custom build directory outside the current sandbox before deployment.
- The production build required pre-creating route output directories because the Windows sandbox intermittently denied directory creation; compilation itself passed.
- Inter uses a system-first CSS stack and icons use local SVG components until dependency installation is available again.
- Docker, Supabase CLI, and Vercel CLI were not installed during Phase 01 and are not required until later authorized phases.
- Open financial/product decisions remain in `docs/DECISIONS.md` and the relevant domain documents.

## Next authorized action

Collect the five account names and email addresses, then provision one admin and four member accounts using admin-controlled metadata. Deployment remains out of scope.

## Phase 07–08 follow-up — 30 December 2026

- Production Supabase was reactivated (Healthy); all five authorized accounts are active and the Filda account remains admin.
- Live transaction UAT verified creation, persistence after sign-in, and editing of a clearly labelled synthetic transaction. Browser-native cancellation did not open in the in-app browser; the synthetic entry was voided directly in Supabase and does not affect actual cash.
- Replaced browser-native confirmation/prompt in transactions, bills, debt/receivables and plans with an accessible in-page dialog, submission locking, actionable errors and required reason for transaction cancellation.
- Tightened mutation filters and zero-row handling; unpaid obligation edits keep principal and outstanding amounts aligned, and partial-payment amounts remain locked. No production database schema or account changes are required.
- Acceptance gate: rerun automated checks, deploy the patch, and verify cancellation and remaining module CRUD through authenticated production UAT. The earlier phase status and onboarding notes above are historical.
