# Incremental Roadmap

Each phase requires Product Owner authorization and stops at its own acceptance gate.

| Phase | Scope | Gate |
| --- | --- | --- |
| 00 | Product context, workspace, tools, and Figma reference | Context approved |
| 01 | Local Next.js foundation, permanent docs, route placeholders, Git | Dev/lint/typecheck/test/build pass |
| 02 | Figma-derived design system and responsive UI | Visual comparison and responsive review pass |
| 03 | Supabase schema, Auth, RLS, private Storage, audit | Reproducible migrations and authorization tests pass |
| 04 | Transactions, opening balance, and business income | Cash reconciliation, split, privacy, and idempotency pass |
| 05 | Bills, debts/receivables, installments, and planning | Atomic posting and no-double-counting scenarios pass |
| 06 | Dashboard, reports, PDF, and XLSX | UI/export totals and filters reconcile |
| 07 | QA, security, accessibility, visual polish, backup/restore | Release checklist has no unresolved critical gate |
| 08 | Private GitHub, approved production services, Vercel, onboarding | Explicit deployment approval and smoke tests pass |

## Current boundary

Phase 02 is completed. Phase 03 has a dedicated hosted database with migrations and clean advisor checks; private account provisioning is the remaining gate. Existing projects, production data, remote repositories, and deployment remain out of scope.
