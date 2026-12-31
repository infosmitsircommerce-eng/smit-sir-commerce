-- Standalone PremiumBooks fulfilment. Apply only after the owner authorises activation.
-- No writes into the older payment, profile, access or PDF tables.
create table private.pb_files (
  book text primary key check (book ~ '^(micro-([1-9]|1[0-3])|bst-([1-9]|1[012]))$'),
  workbook text not null check (workbook like 'JVBERi0%' and length(workbook)>1000)
);
create table private.pb_store (
  singleton boolean primary key default true check(singleton),
  enabled boolean not null default false,
  payee text not null check(length(payee) between 2 and 120),
  qr_png text not null check(qr_png like 'iVBORw0KGgo%' and length(qr_png) between 200 and 800000),
  version uuid not null default gen_random_uuid()
);
create table private.pb_orders (
  id uuid primary key default gen_random_uuid(),
  buyer uuid not null references auth.users(id),
  product text not null check(product ~ '^(micro-([2-9]|1[0-3])|bst-([1345678]|1[012])|all)$'),
  amount integer generated always as (case when product='all' then 999 else 299 end) stored,
  store_id uuid not null,
  utr text check(utr ~ '^[0-9]{12}$'),
  status text not null default 'open' check(status in ('open','pending','verified','rejected')),
  created timestamptz not null default now(), submitted timestamptz, reviewed timestamptz, reviewer uuid,
  check((status='open')=(utr is null)),
  check((status in ('verified','rejected'))=(reviewer is not null))
);
create unique index pb_reference on private.pb_orders(utr) where status in ('pending','verified');
create unique index pb_active on private.pb_orders(buyer,product) where status in ('open','pending','verified');
alter table private.pb_orders enable row level security;
alter table private.pb_store enable row level security;
alter table private.pb_files enable row level security;
revoke all on private.pb_orders,private.pb_store,private.pb_files from public,anon,authenticated;

create function private.pb_has(k text) returns boolean language sql stable security definer set search_path='' as $$
 select auth.uid() is not null and (
   exists(select 1 from private.pb_orders where buyer=auth.uid() and status='verified' and product in (k,'all'))
   or public.has_product_entitlement('commerce-mega-699')
   or (k like 'micro-%' and public.has_product_entitlement('cbse-11-microeconomics'))
   or (k like 'bst-%' and public.has_product_entitlement('cbse-12-business-studies'))
 );
$$;
revoke all on function private.pb_has(text) from public,anon,authenticated;

create function public.pb_ready() returns boolean language sql stable security definer set search_path='' as $$
 select exists(select 1 from private.pb_store where enabled)
 and (select count(*) from private.pb_files)=25
 and not exists(select 1 from private.pb_files f
 where (book like 'bst-%' and not exists(select 1 from public.premium_cbse_12_bst_chunks c
   where c.resource_key='premiumbooks-2026-27-chapter-'||split_part(f.book,'-',2) and c.chunk_index=0))
 or (book like 'micro-%' and book<>'micro-1' and not exists(select 1 from public.premium_cbse_11_microeconomics m
   where m.chapter=split_part(f.book,'-',2)::int and m.chunk_index=0)));
$$;

create function public.pb_shelf() returns jsonb language plpgsql stable security definer set search_path='' as $$
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 return jsonb_build_object(
  'ready',public.pb_ready(),
  'owned',(select coalesce(jsonb_agg(book),'[]') from private.pb_files where private.pb_has(book)),
  'full',private.pb_has('all'),
  'orders',(select coalesce(jsonb_agg(t),'[]') from
    (select distinct on(product) id,product,status,submitted from private.pb_orders where buyer=auth.uid()
     order by product,created desc) t),
  'review',case when private.is_platform_admin() then (select coalesce(jsonb_agg(t),'[]') from
   (select id,product,amount,utr,submitted from private.pb_orders where status='pending' order by submitted limit 100) t) end
 );
end $$;

create function public.pb_start(p_product text) returns jsonb language plpgsql security definer set search_path='' as $$
declare s private.pb_store%rowtype; c private.pb_orders%rowtype;
begin
 if auth.uid() is null then raise exception 'Sign in required'; end if;
 if p_product is null or p_product !~ '^(micro-([2-9]|1[0-3])|bst-([1345678]|1[012])|all)$' then raise exception 'Invalid selection'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,0));
 select * into s from private.pb_store where enabled for share;
 if s.version is null or not public.pb_ready() then raise exception 'Payments paused'; end if;
 if private.pb_has(p_product) then raise exception 'Already unlocked'; end if;
 if exists(select 1 from private.pb_orders where buyer=auth.uid() and status='pending' and
  (product in ('all',p_product) or p_product='all')) then raise exception 'Review pending'; end if;
 select * into c from private.pb_orders where buyer=auth.uid() and product=p_product and status='open';
 if c.id is null then
  insert into private.pb_orders(buyer,product,store_id) values(auth.uid(),p_product,s.version) returning * into c;
 elsif c.store_id<>s.version then raise exception 'Merchant changed. Contact support.'; end if;
 return jsonb_build_object('id',c.id,'payee',s.payee,'qr',s.qr_png,'amount',c.amount);
end $$;

create function public.pb_submit(p_id uuid,p_utr text) returns void language plpgsql security definer set search_path='' as $$
declare c private.pb_orders%rowtype;
begin
 if auth.uid() is null or p_utr is null or p_utr !~ '^[0-9]{12}$' then raise exception 'Invalid reference'; end if;
 perform pg_advisory_xact_lock(hashtextextended(auth.uid()::text,0));
 select * into c from private.pb_orders where id=p_id and buyer=auth.uid() and status='open' for update;
 if c.id is null or private.pb_has(c.product) then raise exception 'Check order status'; end if;
 if exists(select 1 from private.pb_orders where buyer=auth.uid() and status='pending' and
 (product in (c.product,'all') or c.product='all')) then raise exception 'Review pending'; end if;
 if exists(select 1 from public.premium_payment_register where transaction_reference=p_utr)
 or exists(select 1 from public.premium_payment_claims where transaction_reference=p_utr and status<>'rejected')
 or (select count(*) from private.pb_orders where buyer=auth.uid() and submitted>now()-interval '24 hours')>=6 then
   raise exception 'Contact support'; end if;
 update private.pb_orders set utr=p_utr,status='pending',submitted=now() where id=c.id;
end $$;

create function public.pb_review(p_id uuid,p_approve boolean,p_amount integer,p_utr text) returns void
language plpgsql security definer set search_path='' as $$
declare c private.pb_orders%rowtype;
begin
 if not coalesce(private.is_platform_admin(),false) or auth.uid() is null then raise exception 'Administrator required' using errcode='42501'; end if;
 select * into c from private.pb_orders where id=p_id and status='pending' for update;
 if c.id is null or c.buyer=auth.uid() or p_approve is null then raise exception 'Invalid review'; end if;
 if p_approve then
   if p_utr is distinct from c.utr or p_amount is distinct from c.amount then raise exception 'Receipt mismatch'; end if;
   if exists(select 1 from public.premium_payment_register where transaction_reference=p_utr)
    or exists(select 1 from public.premium_payment_claims where transaction_reference=p_utr and status<>'rejected') then raise exception 'Used receipt'; end if;
   if exists(select 1 from private.pb_orders where buyer=c.buyer and status='verified' and product in ('all',c.product)) then raise exception 'Duplicate order'; end if;
 end if;
 update private.pb_orders set reviewed=now(),reviewer=auth.uid(),status=case when p_approve then 'verified' else 'rejected' end where id=c.id;
end $$;

create function public.pb_download(p_book text,p_questions boolean) returns text
language plpgsql stable security definer set search_path='' as $$
declare result text;
begin
 if auth.uid() is null or p_book is null or p_questions is null or p_book !~ '^(micro-([1-9]|1[0-3])|bst-([1-9]|1[012]))$'
 or not private.pb_has(p_book) then raise exception 'Locked' using errcode='42501'; end if;
 if p_questions then select workbook into result from private.pb_files where book=p_book;
 elsif p_book like 'micro-%' then select string_agg(payload,'' order by chunk_index) into result from public.premium_cbse_11_microeconomics where chapter=split_part(p_book,'-',2)::int;
 else select string_agg(payload,'' order by chunk_index) into result from public.premium_cbse_12_bst_chunks where resource_key='premiumbooks-2026-27-chapter-'||split_part(p_book,'-',2);
 end if;
 if result is null or result not like 'JVBERi0%' then raise exception 'Unavailable'; end if;
 return result;
end $$;
revoke all on function public.pb_ready(),public.pb_shelf(),public.pb_start(text),public.pb_submit(uuid,text),public.pb_review(uuid,boolean,integer,text),public.pb_download(text,boolean) from public,anon,authenticated;
grant execute on function public.pb_ready() to anon,authenticated;
grant execute on function public.pb_shelf(),public.pb_start(text),public.pb_submit(uuid,text),public.pb_review(uuid,boolean,integer,text),public.pb_download(text,boolean) to authenticated;
