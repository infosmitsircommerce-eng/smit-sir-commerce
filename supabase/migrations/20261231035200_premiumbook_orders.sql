-- A quote belongs to one student and one book (or the illustrated collection).
create table public.premiumbook_orders (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references auth.users(id) on delete cascade,
  item text not null check (item ~ '^(collection|micro-([2-9]|1[0-3])|bst-([1345678]|1[012]))$'),
  amount_inr integer not null check (amount_inr > 0),
  status text not null default 'quoted' check (status in ('quoted','pending','approved','rejected')),
  reference text check (reference ~ '^[0-9]{12}$'),
  created_at timestamptz not null default now(),
  submitted_at timestamptz,
  reviewed_at timestamptz,
  reviewer uuid
);
create unique index premiumbook_reference on public.premiumbook_orders(reference) where status in ('pending','approved');
create unique index premiumbook_open_order on public.premiumbook_orders(student_id,item) where status <> 'rejected';
alter table public.premiumbook_orders enable row level security;
revoke all on public.premiumbook_orders from public, anon, authenticated;
grant select on public.premiumbook_orders to authenticated;
create policy read_premiumbook_orders on public.premiumbook_orders for select to authenticated
  using (student_id = (select auth.uid()) or (select private.is_platform_admin()));

create function public.quote_premiumbook(p_item text) returns public.premiumbook_orders
language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid(); quoted public.premiumbook_orders; price integer;
begin
  if uid is null then raise exception 'Sign in to order'; end if;
  select * into quoted from public.premiumbook_orders
    where student_id=uid and (item=p_item or (item='collection' and status='approved')) and status <> 'rejected'
    order by (status='approved') desc limit 1;
  if found then return quoted; end if;
  price := case when now() < timestamptz '2027-01-11 00:00:00+05:30'
    then case when p_item='collection' then 999 else 299 end
    else case when p_item='collection' then 3223 else 854 end end;
  insert into public.premiumbook_orders(student_id,item,amount_inr) values (uid,p_item,price)
    on conflict (student_id,item) where status <> 'rejected' do update set item=excluded.item returning * into quoted;
  return quoted;
end $$;

create function public.submit_premiumbook_reference(p_id uuid, p_reference text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if p_reference is null or trim(p_reference) !~ '^[0-9]{12}$' then raise exception 'Enter the 12-digit UPI reference'; end if;
  update public.premiumbook_orders set reference=trim(p_reference),status='pending',submitted_at=now()
    where id=p_id and student_id=auth.uid() and status='quoted';
  if not found and not exists (select 1 from public.premiumbook_orders where id=p_id and student_id=auth.uid() and reference=trim(p_reference) and status in ('pending','approved'))
    then raise exception 'Reopen this order to check its status'; end if;
end $$;

create function public.review_premiumbook_order(p_id uuid, p_approve boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not coalesce(private.is_platform_admin(),false) then raise exception 'Administrator access required'; end if;
  update public.premiumbook_orders set status=case when p_approve then 'approved' else 'rejected' end,
    reviewer=auth.uid(),reviewed_at=now() where id=p_id and status='pending';
  if not found then raise exception 'This order has already been reviewed'; end if;
end $$;

create function public.owns_premiumbook(p_item text) returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists(select 1 from public.premiumbook_orders where student_id=auth.uid()
    and status='approved' and item in (p_item,'collection'));
$$;
revoke all on function public.quote_premiumbook(text), public.submit_premiumbook_reference(uuid,text),
  public.review_premiumbook_order(uuid,boolean), public.owns_premiumbook(text) from public, anon;
grant execute on function public.quote_premiumbook(text), public.submit_premiumbook_reference(uuid,text),
  public.review_premiumbook_order(uuid,boolean), public.owns_premiumbook(text) to authenticated;
create policy read_approved_premiumbook_micro on public.premium_cbse_11_microeconomics
  for select to authenticated using (public.owns_premiumbook('micro-' || chapter::text));
