# Bani Hafiedz Finance

Private family finance application for recording one pooled family cash balance, business income, household spending, recurring bills, debts/receivables, and planned expenses.

Phase 03 adds private server-side login, protected routes, and a dedicated Supabase database with RLS, audit, account limits, database-level public-signup blocking, and private evidence Storage. Private family accounts are not created until their names and emails are confirmed.

## Requirements

- Node.js `>=20.9` (validated locally with Node.js `24.11.1`)
- npm

## Local commands

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Open [http://localhost:3000](http://localhost:3000). The root route currently redirects to `/login`.

Local Supabase browser-safe values are stored in ignored `.env.local`. No secret/service-role key belongs in the application runtime.

## Current routes

- `/login`
- `/dashboard`
- `/transaksi`
- `/transaksi/[id]`
- `/usaha`
- `/usaha/[slug]`
- `/tagihan`
- `/utang-piutang`
- `/perencanaan`
- `/laporan`
- `/pengaturan`

All screens are Phase 02 interface previews using synthetic data. They demonstrate navigation, layout, and financial information hierarchy, not finished product behavior.

## Security notes

- Copy `.env.example` to `.env.local` only when a later phase requires it.
- Never commit real credentials, family financial data, evidence files, or private exports.
- No database or external service is connected in Phase 02.

Project scope and progress are documented under [`docs/`](docs/).

