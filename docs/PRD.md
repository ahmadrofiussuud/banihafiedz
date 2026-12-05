# Product Requirements Document

## Product vision

Bani Hafiedz Finance is a private, lightweight, Indonesian-language web application that gives five siblings a shared and transparent view of family cash without turning household bookkeeping into an accounting ERP.

## Confirmed decisions

### Users and permissions

| Capability | Admin | Member |
| --- | --- | --- |
| Read shared financial records | Yes | Yes |
| Add actual transactions | Yes | Yes |
| Correct own records with preserved history | Yes | Yes |
| Correct another user's record | Yes, audited | No |
| Manage categories, opening balance, and accounts | Yes | No |

There is one admin, four members, no public registration, and no transaction approval.

### Core journeys

1. Sign in to a private account and view the actual pooled balance.
2. Record income or expense with date, integer IDR amount, category, context, notes, and optional private evidence.
3. Review and correct/void a record without destroying history.
4. Record Scaffolding, Garam, or Tembakau income and explain the distribution basis.
5. Open a monthly bill checklist and post an actual payment exactly once.
6. Track debt, receivable, installments, and planned expenses separately from cash.
7. Filter reports and export authorized rows to PDF or XLSX.

### Required product areas

- Login and protected application shell.
- Dashboard and transaction drilldown.
- Transactions and opening-balance handling.
- Business overview and split calculator.
- Monthly bills and recurring templates.
- Debt, receivable, installment, and planning records.
- Reports, PDF, and XLSX.
- Admin settings for categories and accounts.

## Proposed technical decisions

- One family workspace rather than a general multi-tenant SaaS model.
- App Router routes listed in `README.md`; root redirects to login until auth routing is implemented.
- Responsive desktop and mobile interfaces using reusable components rather than separate applications.

## Open questions

- Verified opening balance, reference date, and whether an opening balance may be negative.
- Exact production-cost allocation and distribution basis for Garam and Tembakau.
- Final boundary for member corrections beyond records they authored.
- Whether monthly bills need partial payments in a later release; MVP currently assumes one payment per bill.
- Production account bootstrap, email delivery, MFA enforcement, and recovery procedure.

## Out of scope

- Public registration, marketing landing page, public demo credentials, and public report links.
- General ledger/double-entry accounting, inheritance allocation, payroll, inventory, voting, or complex approval.
- Bank synchronization, payment processing, separate microservices, and automated financial advice.
