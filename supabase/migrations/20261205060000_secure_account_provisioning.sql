begin;

create table private.account_provisioning (
  email text primary key check (email = lower(email)),
  token_hash text not null unique,
  display_name text not null check (char_length(trim(display_name)) between 2 and 80),
  role text not null check (role in ('admin', 'member')),
  is_active boolean not null default true,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

revoke all on private.account_provisioning from public, anon, authenticated;

create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  pending private.account_provisioning%rowtype;
begin
  select * into pending
  from private.account_provisioning p
  where p.email = lower(new.email)
    and p.token_hash = encode(extensions.digest(coalesce(new.raw_user_meta_data ->> 'bhf_provision_token', ''), 'sha256'), 'hex')
    and p.expires_at > now()
  for update;

  if not found then
    raise exception 'Akun Bani Hafiedz hanya dapat dibuat oleh admin';
  end if;

  delete from private.account_provisioning where email = pending.email;

  insert into public.profiles (id, display_name, role, is_active)
  values (new.id, pending.display_name, pending.role, pending.is_active);

  return new;
end;
$$;

revoke all on function private.handle_new_auth_user() from public;

commit;
