# Security Foundation

## Authentication

- There is no public sign-up route.
- Email/password login is handled by server routes and Supabase Auth.
- Access and refresh tokens are stored in `HttpOnly`, `SameSite=Lax` cookies; production cookies require HTTPS.
- Protected routes are checked by the Next.js proxy. Expired sessions are rotated and inactive profiles are rejected.
- Login errors are deliberately generic and redirects accept internal paths only.
- The application never requires a Supabase secret/service-role key at runtime.

## Authorization

- Every table exposed through `public` has Row Level Security enabled.
- Anonymous access is revoked.
- Authorization uses `auth.uid()` and profile records, never user-editable metadata.
- Shared financial rows are readable only by active family members.
- Members can create records and modify their own records; the active admin can manage shared settings and correct other members' records.
- At most five profiles can be active and only one active profile can hold the admin role.

## Audit and evidence

- Financial and administrative tables write append-only audit events with actor, action, timestamp, and before/after state.
- Normal authenticated roles receive no insert, update, or delete grant on audit logs.
- The `evidence` Storage bucket is private, limited to 5 MB JPEG, PNG, or PDF files.
- Upload paths must begin with the authenticated user's UUID. Active members may read shared evidence; owners and admins may update it.

## Hosted status

- The dedicated hosted project is active in Singapore and all three Phase 03 migrations are applied.
- Security, performance, and health checks have no warning-or-higher findings.
- Public signup is rejected by a database trigger unless server-controlled `app_metadata.bhf_provisioned` is true.
- A live public-signup attempt was rejected and left zero test users in `auth.users`.
- Ten public tables have RLS enabled; anonymous reads are revoked and normal users cannot insert audit rows.
- The evidence bucket is private with the configured MIME and size restrictions.

## Remaining live checks

Provision one admin and four member accounts after their names and email addresses are confirmed, then execute authenticated role-behavior tests with those private accounts.
