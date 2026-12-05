begin;

alter table public.monthly_bills add column payment_request_key uuid;
alter table public.monthly_bills add constraint monthly_bills_payment_request_key_key unique (payment_request_key);

create or replace function public.pay_monthly_bill(
  p_bill_id uuid,
  p_request_key uuid,
  p_category_id uuid,
  p_payment_date date,
  p_notes text default null
)
returns table (bill_id uuid, transaction_id uuid, amount_idr bigint)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  bill public.monthly_bills%rowtype;
  new_transaction_id uuid;
begin
  if not (select private.is_active_member()) then raise exception 'Akun tidak aktif'; end if;
  if p_payment_date > (timezone('Asia/Jakarta', now()))::date then raise exception 'Tanggal pembayaran tidak boleh di masa depan'; end if;

  select * into bill from public.monthly_bills where id = p_bill_id for update;
  if not found then raise exception 'Tagihan tidak ditemukan'; end if;
  if bill.status = 'paid' and bill.payment_request_key = p_request_key then
    return query select bill.id, bill.payment_transaction_id, bill.amount_idr; return;
  end if;
  if bill.status not in ('unpaid','scheduled') then raise exception 'Tagihan tidak dapat dibayar'; end if;
  if not exists(select 1 from public.categories c where c.id=p_category_id and c.is_archived=false and c.direction in ('outflow','both')) then raise exception 'Kategori pengeluaran tidak valid'; end if;

  insert into public.transactions(business_date,direction,classification,amount_idr,category_id,context_label,notes,created_by)
  values(p_payment_date,'outflow','household_expense',bill.amount_idr,p_category_id,'Pembayaran '||bill.name,nullif(trim(p_notes),''),(select auth.uid()))
  returning id into new_transaction_id;

  update public.monthly_bills set status='paid',payment_transaction_id=new_transaction_id,payment_request_key=p_request_key where id=bill.id;
  return query select bill.id,new_transaction_id,bill.amount_idr;
end;
$$;

revoke all on function public.pay_monthly_bill(uuid,uuid,uuid,date,text) from public,anon;
grant execute on function public.pay_monthly_bill(uuid,uuid,uuid,date,text) to authenticated;

commit;

