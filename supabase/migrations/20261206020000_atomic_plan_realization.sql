begin;
create or replace function public.realize_financial_plan(p_plan_id uuid,p_request_key uuid,p_category_id uuid,p_amount_idr bigint,p_realization_date date,p_notes text default null)
returns table(plan_id uuid,transaction_id uuid,payment_id uuid,remaining_idr bigint)
language plpgsql security invoker set search_path=''
as $$
declare o public.obligations%rowtype; existing public.obligation_payments%rowtype; tx uuid; payment uuid; remaining bigint;
begin
 if not (select private.is_active_member()) then raise exception 'Akun tidak aktif'; end if;
 select * into existing from public.obligation_payments where request_key=p_request_key;
 if found then select outstanding_amount_idr into remaining from public.obligations where id=existing.obligation_id; return query select existing.obligation_id,existing.transaction_id,existing.id,remaining; return; end if;
 if p_realization_date>(timezone('Asia/Jakarta',now()))::date or p_amount_idr<=0 then raise exception 'Realisasi tidak valid'; end if;
 select * into o from public.obligations where id=p_plan_id for update;
 if not found or o.kind<>'plan' or o.status<>'open' or p_amount_idr>o.outstanding_amount_idr then raise exception 'Rencana tidak dapat direalisasikan'; end if;
 if not exists(select 1 from public.categories c where c.id=p_category_id and not c.is_archived and c.direction in('outflow','both')) then raise exception 'Kategori pengeluaran tidak valid'; end if;
 insert into public.transactions(business_date,direction,classification,amount_idr,category_id,context_label,notes,created_by) values(p_realization_date,'outflow','household_expense',p_amount_idr,p_category_id,'Realisasi '||o.title,nullif(trim(p_notes),''),(select auth.uid())) returning id into tx;
 insert into public.obligation_payments(obligation_id,transaction_id,amount_idr,created_by,request_key) values(o.id,tx,p_amount_idr,(select auth.uid()),p_request_key) returning id into payment;
 remaining:=o.outstanding_amount_idr-p_amount_idr;
 update public.obligations set outstanding_amount_idr=remaining,status=case when remaining=0 then 'settled' else 'open' end where id=o.id;
 return query select o.id,tx,payment,remaining;
end;$$;
revoke all on function public.realize_financial_plan(uuid,uuid,uuid,bigint,date,text) from public,anon;
grant execute on function public.realize_financial_plan(uuid,uuid,uuid,bigint,date,text) to authenticated;
commit;

