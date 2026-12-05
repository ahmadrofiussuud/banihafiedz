# Financial Rules

## Confirmed decisions

### Cash basis

- There is one pooled family cash balance.
- Only actual, non-void transactions affect cash.
- Current cash is the verified opening balance plus actual inflows minus actual outflows on or after the opening reference date.
- Transactions before the reference date remain historical and must not be counted twice.
- Future intent belongs in planning or obligations, not future-dated actual transactions.
- Actual cash and projected availability must never be conflated.

### Money and dates

- Store money as positive integer IDR amounts with a separate direction/classification; never use floating point.
- Business dates are Jakarta calendar dates. Audit timestamps use timezone-aware timestamps.
- Until verified opening settings exist, show “Saldo awal belum ditetapkan,” not a fabricated zero.

### Business income

- Scaffolding starts as manual income/expense recording, not project or inventory management.
- Garam defaults to worker `1/3` and family remainder `2/3`.
- Tembakau defaults to farmer `1/2` and family remainder `1/2`.
- Defaults remain configurable; users must see the basis, fractions, adjustments, rounding, and actual receipt.
- Unknown cost is not zero cost. The workflow must allow direct net receipt or an explicit agreed distributable basis.
- Only actual money received by the family is income. Withheld costs are explanatory; costs paid by family cash are separate linked outflows.

### Bills, obligations, and plans

- Creating a monthly bill does not reduce cash. Marking it paid posts one linked actual expense atomically.
- Debts, receivables, and plans do not affect cash until an actual receipt/payment is linked.
- Loan receipt is cash inflow but not business revenue. Principal repayment is cash outflow but not operating expense.
- Lending money is not a household expense; receivable collection is not business revenue.
- Plans must be de-duplicated from bills or obligations before showing any projected available amount.

### Corrections and audit

- No normal permanent deletion. Editing or voiding requires authorization, a reason, and preserved before/after history.
- Duplicate submissions and linked payments must be prevented with unique constraints/idempotency.

## Proposed technical decisions

- Family share uses the distributable amount minus the rounded worker/farmer share so all integer rupiah always reconcile.
- A transaction running balance is calculated from source records, not stored as mutable truth.

## Open questions

- Opening-balance sign policy and verified cutoff procedure.
- What constitutes the distributable basis after production costs for each business.
- Handling of losses and family-paid costs for actual operations.
- Whether monthly bill partial payment is required after MVP.

## Out of scope

Accrual accounting, journal entries, depreciation, automated tax, investment advice, and inferred ownership allocation.
