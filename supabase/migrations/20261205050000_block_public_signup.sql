begin;

create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if coalesce(new.raw_app_meta_data ->> 'bhf_provisioned', 'false') <> 'true' then
    raise exception 'Akun Bani Hafiedz hanya dapat dibuat oleh admin';
  end if;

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

revoke all on function private.handle_new_auth_user() from public;

commit;
