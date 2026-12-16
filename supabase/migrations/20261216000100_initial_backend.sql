-- navidsheybani.ir backend foundation
-- Payments and checkout are intentionally out of scope.
-- Apply with Supabase CLI after reviewing the target project.

begin;

create type public.app_role as enum ('admin');
create type public.content_status as enum ('draft', 'published', 'archived');
create type public.contact_status as enum ('new', 'read', 'archived');

create or replace function public.set_updated_at()
returns trigger language plpgsql set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text check (display_name is null or char_length(display_name) <= 120),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(left(coalesce(new.raw_user_meta_data ->> 'display_name', ''), 120), ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

-- No client-facing function accepts an arbitrary user ID.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid())
      and role = 'admin'::public.app_role
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

create table public.site_content (
  id uuid primary key default gen_random_uuid(),
  content_key text not null check (content_key ~ '^[a-z0-9][a-z0-9._-]{1,119}$'),
  locale text not null check (locale in ('fa-IR', 'en')),
  title text not null check (char_length(title) between 1 and 240),
  content jsonb not null default '{}'::jsonb,
  status public.content_status not null default 'draft',
  sort_order integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (content_key, locale)
);

create table public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]{1,119}$'),
  locale text not null check (locale in ('fa-IR', 'en')),
  title text not null check (char_length(title) between 1 and 240),
  summary text not null default '' check (char_length(summary) <= 1200),
  body jsonb not null default '{}'::jsonb,
  tags text[] not null default '{}',
  cover_image_path text,
  status public.content_status not null default 'draft',
  sort_order integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, locale)
);

create table public.site_tools (
  id uuid primary key default gen_random_uuid(),
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]{1,119}$'),
  locale text not null check (locale in ('fa-IR', 'en')),
  title text not null check (char_length(title) between 1 and 180),
  summary text not null default '' check (char_length(summary) <= 1000),
  href text not null check (href ~ '^(/|https://)'),
  status public.content_status not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, locale)
);

-- Public product rows contain preview metadata only.
-- Private fulfilment paths live in product_private_assets, which has admin-only RLS.
create table public.shop_products (
  id uuid primary key default gen_random_uuid(),
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]{1,119}$'),
  locale text not null check (locale in ('fa-IR', 'en')),
  title text not null check (char_length(title) between 1 and 220),
  summary text not null default '' check (char_length(summary) <= 1200),
  description jsonb not null default '{}'::jsonb,
  product_type text not null default 'toolkit'
    check (product_type in ('toolkit', 'template', 'resource')),
  preview_object_path text,
  fulfillment_mode text not null default 'preview_only'
    check (fulfillment_mode in ('preview_only', 'manual_request', 'unavailable')),
  status public.content_status not null default 'draft',
  sort_order integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, locale)
);

create table public.product_private_assets (
  product_id uuid primary key references public.shop_products(id) on delete cascade,
  storage_object_path text not null unique,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text,
  message text not null,
  honeypot text not null default '',
  status public.contact_status not null default 'new',
  created_at timestamptz not null default now(),
  constraint contact_name_length check (char_length(btrim(name)) between 2 and 100),
  constraint contact_email_shape check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  constraint contact_subject_length check (subject is null or char_length(subject) <= 160),
  constraint contact_message_length check (char_length(btrim(message)) between 10 and 5000),
  constraint contact_honeypot_empty check (honeypot = '')
);

create index site_content_public_idx on public.site_content (locale, sort_order) where status = 'published';
create index portfolio_projects_public_idx on public.portfolio_projects (locale, sort_order) where status = 'published';
create index site_tools_public_idx on public.site_tools (locale, sort_order) where status = 'published';
create index shop_products_public_idx on public.shop_products (locale, sort_order) where status = 'published';
create index contact_messages_inbox_idx on public.contact_messages (created_at desc, status);

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute procedure public.set_updated_at();
create trigger site_content_set_updated_at before update on public.site_content
  for each row execute procedure public.set_updated_at();
create trigger portfolio_projects_set_updated_at before update on public.portfolio_projects
  for each row execute procedure public.set_updated_at();
create trigger site_tools_set_updated_at before update on public.site_tools
  for each row execute procedure public.set_updated_at();
create trigger shop_products_set_updated_at before update on public.shop_products
  for each row execute procedure public.set_updated_at();
create trigger product_private_assets_set_updated_at before update on public.product_private_assets
  for each row execute procedure public.set_updated_at();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.site_content enable row level security;
alter table public.portfolio_projects enable row level security;
alter table public.site_tools enable row level security;
alter table public.shop_products enable row level security;
alter table public.product_private_assets enable row level security;
alter table public.contact_messages enable row level security;

create policy "Users read own profile or admins read all"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "Users update own profile"
  on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "Users read own role or admins read all"
  on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

create policy "Published content is public"
  on public.site_content for select to anon, authenticated using (status = 'published');
create policy "Admins manage content"
  on public.site_content for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Published projects are public"
  on public.portfolio_projects for select to anon, authenticated using (status = 'published');
create policy "Admins manage projects"
  on public.portfolio_projects for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Published tools are public"
  on public.site_tools for select to anon, authenticated using (status = 'published');
create policy "Admins manage tools"
  on public.site_tools for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Published products are public"
  on public.shop_products for select to anon, authenticated
  using (status = 'published' and fulfillment_mode <> 'unavailable');
create policy "Admins manage products"
  on public.shop_products for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Admins manage private product assets"
  on public.product_private_assets for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy "Visitors submit contact messages"
  on public.contact_messages for insert to anon, authenticated
  with check (
    status = 'new' and honeypot = ''
    and char_length(btrim(name)) between 2 and 100
    and email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
    and char_length(btrim(message)) between 10 and 5000
    and (subject is null or char_length(subject) <= 160)
  );
create policy "Admins read contact messages"
  on public.contact_messages for select to authenticated using ((select public.is_admin()));
create policy "Admins update contact messages"
  on public.contact_messages for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete contact messages"
  on public.contact_messages for delete to authenticated using ((select public.is_admin()));

grant usage on schema public to anon, authenticated;
grant usage on type public.app_role, public.content_status, public.contact_status to anon, authenticated;
grant select on public.site_content, public.portfolio_projects, public.site_tools, public.shop_products to anon, authenticated;
grant insert, update, delete on public.site_content, public.portfolio_projects, public.site_tools, public.shop_products to authenticated;
grant select on public.profiles, public.user_roles to authenticated;
grant update (display_name) on public.profiles to authenticated;
grant select, insert, update, delete on public.product_private_assets to authenticated;
grant insert (name, email, subject, message, honeypot) on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

insert into storage.buckets (id, name, public)
values
  ('site-media', 'site-media', true),
  ('product-previews', 'product-previews', true),
  ('product-files', 'product-files', false)
on conflict (id) do nothing;

create policy "Public read site media and previews"
  on storage.objects for select to anon, authenticated
  using (bucket_id in ('site-media', 'product-previews'));
create policy "Admins manage storage objects"
  on storage.objects for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

commit;
