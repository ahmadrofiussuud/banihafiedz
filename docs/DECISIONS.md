# Decision Log

## Confirmed product decisions

| ID | Decision |
| --- | --- |
| PD-001 | Private product for one family with one admin and four members |
| PD-002 | One pooled cash balance; no approval before actual cash impact |
| PD-003 | Garam defaults to family `2/3`, worker `1/3`; Tembakau defaults to `1/2` each |
| PD-004 | Unknown production cost is never treated as zero |
| PD-005 | Bills, obligations, receivables, and plans are distinct from actual cash |
| PD-006 | No public sign-up, marketing landing page, or production demo credentials |
| PD-007 | Normal correction uses reason, void/history, and audit rather than hard deletion |
| PD-008 | Deployment is deferred to Phase 08 and requires explicit approval |

## Confirmed technical decisions

| ID | Decision |
| --- | --- |
| TD-001 | Next.js App Router, strict TypeScript, Tailwind CSS, npm, `src/`, and `@/*` alias |
| TD-002 | Next.js `16.3.5` selected as a stable Next 16 Active LTS baseline available in the verified offline cache; Node.js `24.11.1` satisfies the official `>=20.9` requirement |
| TD-003 | Root redirects to `/login`; there is no public landing route |
| TD-004 | Figma nodes `1:1889` and `84:1962` define verified desktop visual DNA; implementation is Phase 02 |
| TD-005 | Phase 01 uses Node's built-in test runner for route-foundation checks, avoiding premature test dependencies |
| TD-006 | Local dev/build use the supported `--webpack` flag because Turbopack's PostCSS subprocess panics inside the current Windows sandbox; reassess outside this environment |
| TD-007 | Next build workers are limited to one in the current sandbox to avoid concurrent Windows `EPERM` writes under `.next`; reassess before Phase 08 |
| TD-008 | The root layout is dynamic because the application is session-bound and private responses must not become public static/cacheable output |
| TD-009 | Build output uses `.next-output` because sandboxed child processes intermittently receive `EPERM` in the default `.next`; reassess outside the sandbox |
| TD-010 | Separate webpack build workers and worker threads are disabled locally so sandboxed child processes do not race on output directories; reassess before deployment |
| TD-011 | Webpack parallelism is limited to one for the same sandbox filesystem constraint; this is an environment workaround, not a product architecture requirement |

## Proposed technical decisions

- One family workspace rather than reusable multi-tenancy.
- Obligations may share a table if type-specific database validation stays unambiguous.
- Opening balance plus post-cutoff transactions is the cash source of truth.
- Use atomic database operations for linked bill and obligation payments.

## Open questions

- Verified opening balance/date and allowed sign.
- Production-cost basis and actual distribution method.
- Member correction boundary, evidence cardinality, and monthly bill partial payments.
- Initial admin bootstrap, email provider, MFA enforcement, and recovery.
- Local Supabase readiness because Docker/Supabase CLI were not available in Phase 00.
