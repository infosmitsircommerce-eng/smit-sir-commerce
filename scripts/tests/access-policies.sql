-- Run with a trusted database maintenance connection. All fixture data and
-- the no-op owner update are rolled back; no login email or payment is sent.
begin;
with fixture as (
  insert into auth.users (id, email, raw_user_meta_data)
  values (gen_random_uuid(), 'transaction-only-policy-audit@example.invalid', '{"full_name":"Transaction-only policy audit"}'::jsonb)
  returning id
)
select set_config('request.jwt.claim.sub', id::text, true) from fixture;
set local role authenticated;
select set_config('ssc.audit.no_entitlement', (select count(*)::text from public.premium_gseb_economics_notes), true);
with attempt as (update public.study_materials set title=title where id=(select id from public.study_materials limit 1) returning id)
select set_config('ssc.audit.non_admin_writes', (select count(*)::text from attempt), true);
reset role;
insert into public.product_entitlements(user_id, product_id, source)
values (current_setting('request.jwt.claim.sub')::uuid, 'gseb-12-economics', 'transaction-only-audit');
set local role authenticated;
select set_config('ssc.audit.focused', (select count(*)::text from public.premium_gseb_economics_notes), true);
reset role;
update public.product_entitlements set revoked_at=now() where user_id=current_setting('request.jwt.claim.sub')::uuid;
set local role authenticated;
select set_config('ssc.audit.revoked', (select count(*)::text from public.premium_gseb_economics_notes), true);
reset role;
update public.product_entitlements set product_id='commerce-mega-699', revoked_at=null where user_id=current_setting('request.jwt.claim.sub')::uuid;
set local role authenticated;
select set_config('ssc.audit.mega', (select count(*)::text from public.premium_gseb_economics_notes), true);
reset role;
update public.product_entitlements set expires_at=now()-interval '1 minute' where user_id=current_setting('request.jwt.claim.sub')::uuid;
set local role authenticated;
select set_config('ssc.audit.expired', (select count(*)::text from public.premium_gseb_economics_notes), true);
reset role;
select set_config('request.jwt.claim.sub', (select id::text from public.profiles where is_admin=true or role='admin' limit 1), true);
set local role authenticated;
with attempt as (update public.study_materials set title=title where id=(select id from public.study_materials limit 1) returning id)
select set_config('ssc.audit.admin_writes', (select count(*)::text from attempt), true);
reset role;
set local role anon;
select set_config('ssc.audit.anon_free_rows', (select count(*)::text from public.study_materials), true);
reset role;
select jsonb_build_object(
'no_entitlement_rows',current_setting('ssc.audit.no_entitlement')::integer,
'focused_entitlement_rows',current_setting('ssc.audit.focused')::integer,
'mega_entitlement_rows',current_setting('ssc.audit.mega')::integer,
'revoked_entitlement_rows',current_setting('ssc.audit.revoked')::integer,
'expired_entitlement_rows',current_setting('ssc.audit.expired')::integer,
'non_admin_updates',current_setting('ssc.audit.non_admin_writes')::integer,
'admin_updates',current_setting('ssc.audit.admin_writes')::integer,
'anonymous_free_rows',current_setting('ssc.audit.anon_free_rows')::integer,
'test_mode','all fixture and update operations rolled back'
) as access_policy_test;
rollback;
