begin;

create or replace function public.get_cash_summary()
returns table (
  configured boolean,
  opening_balance_idr bigint,
  opening_date date,
  inflow_idr bigint,
  outflow_idr bigint,
  current_balance_idr bigint
)
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  settings public.cash_settings%rowtype;
  total_in bigint;
  total_out bigint;
begin
  if not (select private.is_active_member()) then
    raise exception 'Akun tidak aktif';
  end if;

  select * into settings from public.cash_settings where singleton = true;
  if not found then
    return query select false, null::bigint, null::date, 0::bigint, 0::bigint, null::bigint;
    return;
  end if;

  select
    coalesce(sum(t.amount_idr) filter (where t.direction = 'inflow'), 0),
    coalesce(sum(t.amount_idr) filter (where t.direction = 'outflow'), 0)
  into total_in, total_out
  from public.transactions t
  where t.is_void = false
    and t.business_date >= settings.opening_date;

  return query select true, settings.opening_balance_idr, settings.opening_date,
    total_in, total_out, settings.opening_balance_idr + total_in - total_out;
end;
$$;

revoke all on function public.get_cash_summary() from public, anon;
grant execute on function public.get_cash_summary() to authenticated;

commit;

