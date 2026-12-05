begin;

create extension if not exists pgcrypto;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete restrict,
  display_name text not null check (char_length(trim(display_name)) between 2 and 80),
  role text not null default 'member' check (role in ('admin', 'member')),
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index profiles_one_active_admin on public.profiles (role) where role = 'admin' and is_active;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 80),
  direction text not null check (direction in ('inflow', 'outflow', 'both')),
  context text not null check (context in ('household', 'business', 'financing', 'other')),
  is_archived boolean not null default false,
  created_by uuid not null default auth.uid() references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (name, direction, context)
);

create table public.cash_settings (
  singleton boolean primary key default true check (singleton),
  opening_balance_idr bigint not null,
  opening_date date not null,
  correction_reason text,
  updated_by uuid not null default auth.uid() references public.profiles(id),
  updated_at timestamptz not null default now()
);

create table public.transactions (
  id uuid primary key default gen_random_uuid(),
  business_date date not null,
  direction text not null check (direction in ('inflow', 'outflow')),
  classification text not null check (classification in ('business_income', 'household_expense', 'business_expense', 'loan_receipt', 'loan_repayment', 'lending', 'receivable_collection', 'other')),
  amount_idr bigint not null check (amount_idr > 0),
  category_id uuid not null references public.categories(id),
  context_label text check (context_label is null or char_length(context_label) <= 120),
  notes text check (notes is null or char_length(notes) <= 1000),
  evidence_path text,
  created_by uuid not null default auth.uid() references public.profiles(id),
  corrected_from uuid references public.transactions(id),
  is_void boolean not null default false,
  void_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((not is_void and void_reason is null) or (is_void and char_length(trim(void_reason)) >= 3))
);

create table public.income_splits (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null unique references public.transactions(id),
  business_type text not null check (business_type in ('scaffolding', 'garam', 'tembakau', 'other')),
  distributable_amount_idr bigint not null check (distributable_amount_idr > 0),
  recipient_label text not null check (char_length(trim(recipient_label)) between 2 and 80),
  recipient_numerator integer not null check (recipient_numerator > 0),
  recipient_denominator integer not null check (recipient_denominator > recipient_numerator),
  recipient_share_idr bigint not null check (recipient_share_idr >= 0),
  family_share_idr bigint not null check (family_share_idr >= 0),
  basis_note text not null check (char_length(trim(basis_note)) >= 3),
  created_by uuid not null default auth.uid() references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (recipient_share_idr + family_share_idr = distributable_amount_idr)
);

create table public.recurring_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 100),
  default_amount_idr bigint check (default_amount_idr is null or default_amount_idr > 0),
  due_day smallint not null check (due_day between 1 and 28),
  category_id uuid not null references public.categories(id),
  is_active boolean not null default true,
  created_by uuid not null default auth.uid() references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.monthly_bills (
  id uuid primary key default gen_random_uuid(),
  template_id uuid references public.recurring_templates(id),
  billing_month date not null check (billing_month = date_trunc('month', billing_month)::date),
  name text not null check (char_length(trim(name)) between 2 and 100),
  amount_idr bigint not null check (amount_idr > 0),
  due_date date,
  status text not null default 'unpaid' check (status in ('unpaid', 'scheduled', 'paid', 'void')),
  payment_transaction_id uuid unique references public.transactions(id),
  created_by uuid not null default auth.uid() references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status = 'paid' and payment_transaction_id is not null) or (status <> 'paid' and payment_transaction_id is null))
);

create table public.obligations (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('debt', 'receivable', 'plan')),
  title text not null check (char_length(trim(title)) between 2 and 120),
  counterparty text check (counterparty is null or char_length(counterparty) <= 120),
  principal_amount_idr bigint not null check (principal_amount_idr > 0),
  outstanding_amount_idr bigint not null check (outstanding_amount_idr between 0 and principal_amount_idr),
  due_date date,
  status text not null default 'open' check (status in ('open', 'settled', 'cancelled')),
  notes text check (notes is null or char_length(notes) <= 1000),
  created_by uuid not null default auth.uid() references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((status = 'settled' and outstanding_amount_idr = 0) or status <> 'settled')
);

create table public.obligation_payments (
  id uuid primary key default gen_random_uuid(),
  obligation_id uuid not null references public.obligations(id),
  transaction_id uuid not null unique references public.transactions(id),
  amount_idr bigint not null check (amount_idr > 0),
  created_by uuid not null default auth.uid() references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id),
  action text not null check (action in ('INSERT', 'UPDATE', 'DELETE')),
  table_name text not null,
  record_id text,
  old_data jsonb,
  new_data jsonb,
  occurred_at timestamptz not null default now()
);

create unique index monthly_bills_template_month_unique on public.monthly_bills (template_id, billing_month) where template_id is not null;
create index categories_created_by_idx on public.categories (created_by);
create index transactions_category_id_idx on public.transactions (category_id);
create index transactions_created_by_idx on public.transactions (created_by);
create index transactions_corrected_from_idx on public.transactions (corrected_from) where corrected_from is not null;
create index income_splits_created_by_idx on public.income_splits (created_by);
create index recurring_templates_category_id_idx on public.recurring_templates (category_id);
create index recurring_templates_created_by_idx on public.recurring_templates (created_by);
create index monthly_bills_created_by_idx on public.monthly_bills (created_by);
create index obligations_created_by_idx on public.obligations (created_by);
create index obligation_payments_obligation_id_idx on public.obligation_payments (obligation_id);
create index obligation_payments_created_by_idx on public.obligation_payments (created_by);
create index audit_logs_actor_id_idx on public.audit_logs (actor_id);
create index audit_logs_record_idx on public.audit_logs (table_name, record_id, occurred_at desc);

create or replace function private.is_active_member()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.is_active
  );
$$;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select auth.uid() is not null and exists (
    select 1 from public.profiles p where p.id = auth.uid() and p.is_active and p.role = 'admin'
  );
$$;

create or replace function private.enforce_profile_limits()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform pg_advisory_xact_lock(hashtext('banihafiedz_active_profile_limit'));
  if new.is_active and (
    select count(*) from public.profiles p where p.is_active and p.id <> new.id
  ) >= 5 then
    raise exception 'Maksimal lima akun aktif diizinkan';
  end if;
  return new;
end;
$$;

create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, role, is_active)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_app_meta_data ->> 'display_name'), ''), split_part(coalesce(new.email, 'anggota'), '@', 1)),
    case when new.raw_app_meta_data ->> 'bhf_role' = 'admin' then 'admin' else 'member' end,
    coalesce((new.raw_app_meta_data ->> 'bhf_active')::boolean, false)
  );
  return new;
end;
$$;

create or replace function private.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function private.capture_audit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  old_row jsonb;
  new_row jsonb;
  row_id text;
begin
  old_row := case when tg_op in ('UPDATE', 'DELETE') then to_jsonb(old) else null end;
  new_row := case when tg_op in ('INSERT', 'UPDATE') then to_jsonb(new) else null end;
  row_id := coalesce(new_row ->> 'id', old_row ->> 'id', new_row ->> 'singleton', old_row ->> 'singleton');
  insert into public.audit_logs (actor_id, action, table_name, record_id, old_data, new_data)
  values (auth.uid(), tg_op, tg_table_name, row_id, old_row, new_row);
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

revoke all on function private.is_active_member() from public;
revoke all on function private.is_admin() from public;
revoke all on function private.enforce_profile_limits() from public;
revoke all on function private.handle_new_auth_user() from public;
revoke all on function private.set_updated_at() from public;
revoke all on function private.capture_audit() from public;
grant execute on function private.is_active_member() to authenticated;
grant execute on function private.is_admin() to authenticated;

create trigger profiles_limit before insert or update of is_active on public.profiles for each row execute function private.enforce_profile_limits();
create trigger auth_user_profile after insert on auth.users for each row execute function private.handle_new_auth_user();

create trigger profiles_updated before update on public.profiles for each row execute function private.set_updated_at();
create trigger categories_updated before update on public.categories for each row execute function private.set_updated_at();
create trigger transactions_updated before update on public.transactions for each row execute function private.set_updated_at();
create trigger income_splits_updated before update on public.income_splits for each row execute function private.set_updated_at();
create trigger recurring_templates_updated before update on public.recurring_templates for each row execute function private.set_updated_at();
create trigger monthly_bills_updated before update on public.monthly_bills for each row execute function private.set_updated_at();
create trigger obligations_updated before update on public.obligations for each row execute function private.set_updated_at();

create trigger profiles_audit after insert or update or delete on public.profiles for each row execute function private.capture_audit();
create trigger categories_audit after insert or update or delete on public.categories for each row execute function private.capture_audit();
create trigger cash_settings_audit after insert or update or delete on public.cash_settings for each row execute function private.capture_audit();
create trigger transactions_audit after insert or update or delete on public.transactions for each row execute function private.capture_audit();
create trigger income_splits_audit after insert or update or delete on public.income_splits for each row execute function private.capture_audit();
create trigger recurring_templates_audit after insert or update or delete on public.recurring_templates for each row execute function private.capture_audit();
create trigger monthly_bills_audit after insert or update or delete on public.monthly_bills for each row execute function private.capture_audit();
create trigger obligations_audit after insert or update or delete on public.obligations for each row execute function private.capture_audit();
create trigger obligation_payments_audit after insert or update or delete on public.obligation_payments for each row execute function private.capture_audit();

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.cash_settings enable row level security;
alter table public.transactions enable row level security;
alter table public.income_splits enable row level security;
alter table public.recurring_templates enable row level security;
alter table public.monthly_bills enable row level security;
alter table public.obligations enable row level security;
alter table public.obligation_payments enable row level security;
alter table public.audit_logs enable row level security;

create policy profiles_read on public.profiles for select to authenticated using (private.is_active_member());
create policy profiles_admin_update on public.profiles for update to authenticated using (private.is_admin()) with check (private.is_admin());

create policy categories_read on public.categories for select to authenticated using (private.is_active_member());
create policy categories_admin_insert on public.categories for insert to authenticated with check (private.is_admin() and created_by = auth.uid());
create policy categories_admin_update on public.categories for update to authenticated using (private.is_admin()) with check (private.is_admin());

create policy cash_settings_read on public.cash_settings for select to authenticated using (private.is_active_member());
create policy cash_settings_admin_insert on public.cash_settings for insert to authenticated with check (private.is_admin() and updated_by = auth.uid());
create policy cash_settings_admin_update on public.cash_settings for update to authenticated using (private.is_admin()) with check (private.is_admin() and updated_by = auth.uid());

create policy transactions_read on public.transactions for select to authenticated using (private.is_active_member());
create policy transactions_insert on public.transactions for insert to authenticated with check (private.is_active_member() and created_by = auth.uid());
create policy transactions_update on public.transactions for update to authenticated using (private.is_admin() or (private.is_active_member() and created_by = auth.uid())) with check (private.is_admin() or (private.is_active_member() and created_by = auth.uid()));

create policy income_splits_read on public.income_splits for select to authenticated using (private.is_active_member());
create policy income_splits_insert on public.income_splits for insert to authenticated with check (private.is_active_member() and created_by = auth.uid());
create policy income_splits_update on public.income_splits for update to authenticated using (private.is_admin() or (private.is_active_member() and created_by = auth.uid())) with check (private.is_admin() or (private.is_active_member() and created_by = auth.uid()));

create policy recurring_templates_read on public.recurring_templates for select to authenticated using (private.is_active_member());
create policy recurring_templates_admin_insert on public.recurring_templates for insert to authenticated with check (private.is_admin() and created_by = auth.uid());
create policy recurring_templates_admin_update on public.recurring_templates for update to authenticated using (private.is_admin()) with check (private.is_admin());

create policy monthly_bills_read on public.monthly_bills for select to authenticated using (private.is_active_member());
create policy monthly_bills_insert on public.monthly_bills for insert to authenticated with check (private.is_active_member() and created_by = auth.uid());
create policy monthly_bills_update on public.monthly_bills for update to authenticated using (private.is_admin() or (private.is_active_member() and created_by = auth.uid())) with check (private.is_admin() or (private.is_active_member() and created_by = auth.uid()));

create policy obligations_read on public.obligations for select to authenticated using (private.is_active_member());
create policy obligations_insert on public.obligations for insert to authenticated with check (private.is_active_member() and created_by = auth.uid());
create policy obligations_update on public.obligations for update to authenticated using (private.is_admin() or (private.is_active_member() and created_by = auth.uid())) with check (private.is_admin() or (private.is_active_member() and created_by = auth.uid()));

create policy obligation_payments_read on public.obligation_payments for select to authenticated using (private.is_active_member());
create policy obligation_payments_insert on public.obligation_payments for insert to authenticated with check (private.is_active_member() and created_by = auth.uid());
create policy audit_logs_read on public.audit_logs for select to authenticated using (private.is_active_member());

revoke all on all tables in schema public from anon, authenticated;
grant select on public.profiles, public.categories, public.cash_settings, public.transactions, public.income_splits, public.recurring_templates, public.monthly_bills, public.obligations, public.obligation_payments, public.audit_logs to authenticated;
grant insert, update on public.categories, public.cash_settings, public.transactions, public.income_splits, public.recurring_templates, public.monthly_bills, public.obligations, public.obligation_payments to authenticated;
grant update on public.profiles to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('evidence', 'evidence', false, 5242880, array['image/jpeg', 'image/png', 'application/pdf'])
on conflict (id) do update set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy evidence_read on storage.objects for select to authenticated using (bucket_id = 'evidence' and private.is_active_member());
create policy evidence_insert on storage.objects for insert to authenticated with check (bucket_id = 'evidence' and private.is_active_member() and (storage.foldername(name))[1] = auth.uid()::text);
create policy evidence_update on storage.objects for update to authenticated using (bucket_id = 'evidence' and private.is_active_member() and ((storage.foldername(name))[1] = auth.uid()::text or private.is_admin())) with check (bucket_id = 'evidence' and private.is_active_member() and ((storage.foldername(name))[1] = auth.uid()::text or private.is_admin()));

commit;
