# Test Plan

## Principles

- Tests use synthetic data only.
- Financial invariants require unit tests independent of UI.
- Authorization must be tested at server and database boundaries, not inferred from hidden buttons.
- A test is reported as pass only when actually executed with evidence.

## Phase 01 checks

- Root redirects to `/login`.
- Every required placeholder route resolves.
- Responsive placeholder layout has no intentional horizontal overflow.
- ESLint, strict TypeScript, Node route-foundation test, and production build pass.
- Development server responds locally.

## Phase 03 local checks

- Auth input, safe redirect, same-origin, secure cookie, and password-token request tests.
- Static database-security assertions for RLS coverage, anonymous revocation, app-metadata authorization, account limits, audit, and private Storage.
- Local HTTP checks confirm the login form renders and unauthenticated protected routes redirect to login.
- Hosted integration tests remain pending until the dedicated Supabase project exists.

## Later-phase coverage

### Unit

- Integer IDR calculations, balance cutoff, split rounding, void/correction, and loan classification.
- Date handling at Asia/Jakarta boundaries.

### Integration/database

- RLS for unauthenticated, unrelated, inactive, member, and admin users.
- Five-account cap, actor spoofing, role escalation, private storage, audit immutability.
- Atomic bill/obligation posting, concurrent clicks, idempotency, and overpayment prevention.

### End-to-end

- Login/logout/recovery, transaction entry/correction, split, bills, installments, plans, reports, and exports.
- Desktop/mobile routes at 360, 390, 768, 1024, and 1440 px.
- Keyboard, labels, focus, contrast, reduced motion, long rupiah values, and long category names.

### Reconciliation/security

- Known synthetic scenarios reconcile ledger, dashboard, PDF, and XLSX.
- Direct API/IDOR attempts, cache headers, bundle secret checks, dependency audit, backup and restore.

## Open test decisions

- Exact Playwright browser matrix and CI environment.
- PDF/XLSX libraries and snapshot strategy in Phase 06.
