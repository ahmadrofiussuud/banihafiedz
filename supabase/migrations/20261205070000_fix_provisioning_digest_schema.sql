begin;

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
