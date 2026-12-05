begin;

create index cash_settings_updated_by_idx on public.cash_settings (updated_by);

alter policy categories_admin_insert on public.categories
  with check ((select private.is_admin()) and created_by = (select auth.uid()));

alter policy cash_settings_admin_insert on public.cash_settings
  with check ((select private.is_admin()) and updated_by = (select auth.uid()));
alter policy cash_settings_admin_update on public.cash_settings
  using ((select private.is_admin()))
  with check ((select private.is_admin()) and updated_by = (select auth.uid()));

alter policy transactions_insert on public.transactions
  with check ((select private.is_active_member()) and created_by = (select auth.uid()));
alter policy transactions_update on public.transactions
  using ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())))
  with check ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())));

alter policy income_splits_insert on public.income_splits
  with check ((select private.is_active_member()) and created_by = (select auth.uid()));
alter policy income_splits_update on public.income_splits
  using ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())))
  with check ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())));

alter policy recurring_templates_admin_insert on public.recurring_templates
  with check ((select private.is_admin()) and created_by = (select auth.uid()));

alter policy monthly_bills_insert on public.monthly_bills
  with check ((select private.is_active_member()) and created_by = (select auth.uid()));
alter policy monthly_bills_update on public.monthly_bills
  using ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())))
  with check ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())));

alter policy obligations_insert on public.obligations
  with check ((select private.is_active_member()) and created_by = (select auth.uid()));
alter policy obligations_update on public.obligations
  using ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())))
  with check ((select private.is_admin()) or ((select private.is_active_member()) and created_by = (select auth.uid())));

alter policy obligation_payments_insert on public.obligation_payments
  with check ((select private.is_active_member()) and created_by = (select auth.uid()));

commit;
