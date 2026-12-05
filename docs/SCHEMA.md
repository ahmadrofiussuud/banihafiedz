# Phase 03 Data Model

The Phase 03 schema is implemented in `supabase/migrations/20261205030000_phase_03_security_foundation.sql`. It remains unapplied until a dedicated hosted project is approved.

## Proposed tables

| Table | Purpose |
| --- | --- |
| `profiles` | Authorized user, display name, admin/member role, active status |
| `categories` | Configurable direction/type, hierarchy, business/household classification, archive state |
| `cash_settings` | Verified opening balance, opening date, updater, and correction metadata |
| `transactions` | Actual dated cash inflow/outflow, classification, context, author, void/correction metadata |
| `income_splits` | Distribution basis, fraction, adjustments/cost explanation, calculated shares, actual receipt |
| `recurring_templates` | Editable monthly bill templates |
| `monthly_bills` | Month-specific checklist item, amount/date/status, unique payment link |
| `obligations` | Debt, receivable, or planned expense with explicit type and lifecycle |
| `obligation_payments` | Installment/realization linked exactly once to an actual transaction |
| `audit_logs` | Append-only actor/action/record history with safe before/after data |

An attachment table is optional only if multiple files per record are required; otherwise use one private object path on the owning record.

## Confirmed constraints

- UUID identifiers and foreign keys.
- Positive integer IDR transaction amounts; direction stored separately.
- Business date as `date`; audit timestamps as timezone-aware timestamps.
- Categories are archived, not removed when historical records reference them.
- Normal workflows do not hard-delete financial records.
- Actor identity comes from the authenticated session, never request payload.
- Maximum five active authorized profiles must be enforced atomically.
- Every exposed table requires RLS; audit writes are controlled and append-only.
- Storage is private with membership checks, file validation, and short-lived signed access.

## Proposed technical decisions

- Keep debt, receivable, and plan in one obligations table only if type-specific checks remain clear; split tables if constraints become ambiguous.
- Use database constraints/RPC transactions for idempotent bill and installment posting.
- Use a cash-flow classification distinct from category so loans cannot be reported as business revenue.

## Open questions

- Opening balance sign policy.
- Draft split records before money is received.
- Single versus multiple evidence files.
- Exact correction permissions and safe fields recorded in audit snapshots.
- Whether plans should remain in `obligations` after Phase 03 validation.
