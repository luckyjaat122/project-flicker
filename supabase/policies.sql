alter table public.products enable row level security;
create policy if not exists "Products are readable by anyone" on public.products for select using (true);
-- Writes should be restricted to service role only; do not create a public insert/update policy

alter table public.orders enable row level security;
create policy if not exists "Users can read own orders" on public.orders for select using (auth.uid() = user_id);
-- Inserts come from server (service role); updates also via server