-- Keep all existing material rows and files publicly readable. Only trusted
-- platform administrators may mutate the legacy catalogue or storage bucket.
-- The service role retains its existing maintenance privileges.
begin;

revoke insert, update, delete, truncate, references, trigger
  on public.study_materials from public, anon, authenticated;
grant select on public.study_materials to anon, authenticated;
grant insert, update, delete on public.study_materials to authenticated;

drop policy if exists "Anyone insert" on public.study_materials;
drop policy if exists "Anyone delete" on public.study_materials;

create policy "admins insert study materials" on public.study_materials
  for insert to authenticated
  with check ((select private.is_platform_admin()));
create policy "admins update study materials" on public.study_materials
  for update to authenticated
  using ((select private.is_platform_admin()))
  with check ((select private.is_platform_admin()));
create policy "admins delete study materials" on public.study_materials
  for delete to authenticated
  using ((select private.is_platform_admin()));

alter policy "allow-all-operations e4umg8_1" on storage.objects
  to authenticated
  with check (bucket_id = 'study-materials' and (select private.is_platform_admin()));
alter policy "allow-all-operations e4umg8_2" on storage.objects
  to authenticated
  using (bucket_id = 'study-materials' and (select private.is_platform_admin()))
  with check (bucket_id = 'study-materials' and (select private.is_platform_admin()));
alter policy "allow-all-operations e4umg8_3" on storage.objects
  to authenticated
  using (bucket_id = 'study-materials' and (select private.is_platform_admin()));

-- Match the API's focused-pack / Complete Commerce entitlement decision.
-- has_product_entitlement also preserves valid legacy Premium and admin access.
alter policy "Active Premium accounts can read GSEB Economics PDFs"
  on public.premium_gseb_economics_notes
  to authenticated
  using (
    (select public.has_product_entitlement('gseb-12-economics'))
    or (select public.has_product_entitlement('commerce-mega-699'))
  );

commit;
