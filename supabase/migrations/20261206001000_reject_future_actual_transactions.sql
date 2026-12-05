begin;

create or replace function private.reject_future_actual_transaction()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.business_date > (timezone('Asia/Jakarta', now()))::date then
    raise exception 'Transaksi aktual tidak boleh bertanggal masa depan';
  end if;
  return new;
end;
$$;

revoke all on function private.reject_future_actual_transaction() from public, anon, authenticated;

drop trigger if exists transactions_reject_future_date on public.transactions;
create trigger transactions_reject_future_date
before insert or update of business_date on public.transactions
for each row execute function private.reject_future_actual_transaction();

commit;

