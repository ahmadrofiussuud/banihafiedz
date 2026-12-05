begin;

alter table public.income_splits
  add column request_key uuid not null default gen_random_uuid();

alter table public.income_splits
  add constraint income_splits_request_key_key unique (request_key);

create or replace function public.record_business_income(
  p_request_key uuid,
  p_business_date date,
  p_category_id uuid,
  p_business_type text,
  p_distributable_amount_idr bigint,
  p_recipient_label text,
  p_recipient_numerator integer,
  p_recipient_denominator integer,
  p_basis_note text,
  p_context_label text default null,
  p_notes text default null
)
returns table (
  transaction_id uuid,
  split_id uuid,
  recipient_share_idr bigint,
  family_share_idr bigint
)
language plpgsql
security invoker
set search_path = ''
as $$
declare
  existing public.income_splits%rowtype;
  new_transaction_id uuid;
  new_split_id uuid;
  recipient_amount bigint;
  family_amount bigint;
begin
  if not (select private.is_active_member()) then
    raise exception 'Akun tidak aktif';
  end if;

  select * into existing
  from public.income_splits s
  where s.request_key = p_request_key;

  if found then
    return query select existing.transaction_id, existing.id, existing.recipient_share_idr, existing.family_share_idr;
    return;
  end if;

  if p_business_type not in ('garam', 'tembakau')
    or p_distributable_amount_idr <= 0
    or p_recipient_numerator <= 0
    or p_recipient_denominator <= p_recipient_numerator
    or char_length(trim(p_recipient_label)) < 2
    or char_length(trim(p_basis_note)) < 3 then
    raise exception 'Data pembagian tidak valid';
  end if;

  if not exists (
    select 1 from public.categories c
    where c.id = p_category_id
      and c.is_archived = false
      and c.direction in ('inflow', 'both')
  ) then
    raise exception 'Kategori pemasukan tidak valid';
  end if;

  recipient_amount := (p_distributable_amount_idr * p_recipient_numerator) / p_recipient_denominator;
  family_amount := p_distributable_amount_idr - recipient_amount;

  insert into public.transactions (
    business_date, direction, classification, amount_idr, category_id, context_label, notes, created_by
  ) values (
    p_business_date, 'inflow', 'business_income', family_amount, p_category_id,
    nullif(trim(p_context_label), ''), nullif(trim(p_notes), ''), (select auth.uid())
  ) returning id into new_transaction_id;

  insert into public.income_splits (
    transaction_id, business_type, distributable_amount_idr, recipient_label,
    recipient_numerator, recipient_denominator, recipient_share_idr,
    family_share_idr, basis_note, created_by, request_key
  ) values (
    new_transaction_id, p_business_type, p_distributable_amount_idr, trim(p_recipient_label),
    p_recipient_numerator, p_recipient_denominator, recipient_amount,
    family_amount, trim(p_basis_note), (select auth.uid()), p_request_key
  ) returning id into new_split_id;

  return query select new_transaction_id, new_split_id, recipient_amount, family_amount;
end;
$$;

revoke all on function public.record_business_income(uuid,date,uuid,text,bigint,text,integer,integer,text,text,text) from public, anon;
grant execute on function public.record_business_income(uuid,date,uuid,text,bigint,text,integer,integer,text,text,text) to authenticated;

commit;

