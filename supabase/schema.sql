-- =============================================================================
-- Utsav Wedding E-Invitations — Supabase Postgres Schema & RLS Policies
-- =============================================================================

create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. Profiles (synced from auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text unique,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = coalesce(excluded.full_name, public.profiles.full_name),
        avatar_url = coalesce(excluded.avatar_url, public.profiles.avatar_url),
        updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

revoke all on function public.handle_new_user() from public, anon, authenticated;

-- -----------------------------------------------------------------------------
-- 2. Invitations (user_id nullable only for public system demo seed)
-- -----------------------------------------------------------------------------
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade,
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title text not null check (char_length(title) between 2 and 120),
  template_id text not null default 'royal-maroon',
  status text not null default 'draft' check (status in ('draft', 'published', 'unpublished')),
  language text not null default 'en' check (language in ('en', 'hi', 'hinglish')),
  wedding_date timestamptz,
  cover_image_url text,
  og_description text,
  music_url text,
  music_title text,
  rsvp_phone text,
  rsvp_message_template text,
  couple jsonb not null default '{}'::jsonb,
  families jsonb not null default '{}'::jsonb,
  extras jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_invitations_user_id on public.invitations (user_id);
create index if not exists idx_invitations_slug_status on public.invitations (slug, status);

-- -----------------------------------------------------------------------------
-- 3. Events
-- -----------------------------------------------------------------------------
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  name text not null,
  event_date date not null,
  day_label text not null,
  time_label text not null,
  venue text not null,
  address text,
  map_link text,
  lat double precision,
  lng double precision,
  dress_code text,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_events_invitation_order on public.events (invitation_id, sort_order);

-- -----------------------------------------------------------------------------
-- 4. Gallery Images
-- -----------------------------------------------------------------------------
create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  image_url text not null,
  caption text,
  alt_text text not null default 'Wedding memory',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_invitation_order on public.gallery_images (invitation_id, sort_order);

-- -----------------------------------------------------------------------------
-- 5. RSVPs
-- -----------------------------------------------------------------------------
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  guest_name text not null check (char_length(guest_name) between 1 and 120),
  phone text,
  attending text not null check (attending in ('yes', 'no', 'maybe')),
  guest_count integer not null default 1 check (guest_count between 1 and 20),
  events_attending text[] not null default '{}',
  dietary_note text,
  message text,
  guest_slug text,
  created_at timestamptz not null default now()
);

create index if not exists idx_rsvps_invitation_created on public.rsvps (invitation_id, created_at desc);

-- -----------------------------------------------------------------------------
-- 6. Invitation Views (Analytics)
-- -----------------------------------------------------------------------------
create table if not exists public.invitation_views (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations (id) on delete cascade,
  guest_slug text,
  device_type text check (device_type in ('mobile', 'tablet', 'desktop', 'unknown')) default 'unknown',
  referrer text,
  session_hash text,
  viewed_at timestamptz not null default now()
);

create index if not exists idx_views_invitation on public.invitation_views (invitation_id, viewed_at desc);
create index if not exists idx_views_dedup on public.invitation_views (invitation_id, session_hash);

-- -----------------------------------------------------------------------------
-- updated_at trigger helper (immutable search_path)
-- -----------------------------------------------------------------------------
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_invitations_updated_at on public.invitations;
create trigger trg_invitations_updated_at
  before update on public.invitations
  for each row execute function public.touch_updated_at();

-- -----------------------------------------------------------------------------
-- Safe public RPC for slug availability check
-- -----------------------------------------------------------------------------
create or replace function public.check_slug_available(candidate_slug text, exclude_id uuid default null)
returns boolean
language sql
security definer
set search_path = public
as $$
  select not exists (
    select 1
    from public.invitations
    where slug = lower(candidate_slug)
      and (exclude_id is null or id <> exclude_id)
  );
$$;

grant execute on function public.check_slug_available(text, uuid) to anon, authenticated;

-- -----------------------------------------------------------------------------
-- Row Level Security (RLS)
-- -----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.invitations enable row level security;
alter table public.events enable row level security;
alter table public.gallery_images enable row level security;
alter table public.rsvps enable row level security;
alter table public.invitation_views enable row level security;

-- Explicit Data API table privileges (RLS still enforces row-level ownership)
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select on public.invitations to anon;
grant select, insert, update, delete on public.invitations to authenticated;
grant select on public.events to anon;
grant select, insert, update, delete on public.events to authenticated;
grant select on public.gallery_images to anon;
grant select, insert, update, delete on public.gallery_images to authenticated;
grant insert on public.rsvps to anon;
grant select, insert, update, delete on public.rsvps to authenticated;
grant insert on public.invitation_views to anon;
grant select, insert on public.invitation_views to authenticated;

-- Profiles
create policy "Users can view own profile" on public.profiles
  for select to authenticated
  using ((select auth.uid()) = id);
create policy "Users can update own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- Invitations
create policy "Public can read published invitations" on public.invitations
  for select
  using (status = 'published');
create policy "Owners can manage own invitations" on public.invitations
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Events
create policy "Public can read events of published invitations" on public.events
  for select
  using (
    exists (
      select 1 from public.invitations i
      where i.id = events.invitation_id and (i.status = 'published' or i.user_id = (select auth.uid()))
    )
  );
create policy "Owners can manage events of own invitations" on public.events
  for all to authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = events.invitation_id and i.user_id = (select auth.uid())
    )
  ) with check (
    exists (
      select 1 from public.invitations i
      where i.id = events.invitation_id and i.user_id = (select auth.uid())
    )
  );

-- Gallery images
create policy "Public can read gallery of published invitations" on public.gallery_images
  for select
  using (
    exists (
      select 1 from public.invitations i
      where i.id = gallery_images.invitation_id and (i.status = 'published' or i.user_id = (select auth.uid()))
    )
  );
create policy "Owners can manage gallery of own invitations" on public.gallery_images
  for all to authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = gallery_images.invitation_id and i.user_id = (select auth.uid())
    )
  ) with check (
    exists (
      select 1 from public.invitations i
      where i.id = gallery_images.invitation_id and i.user_id = (select auth.uid())
    )
  );

-- RSVPs
create policy "Guests can submit RSVP to published invitations" on public.rsvps
  for insert
  with check (
    exists (
      select 1 from public.invitations i
      where i.id = rsvps.invitation_id and i.status = 'published'
    )
  );
create policy "Owners can read and manage RSVPs" on public.rsvps
  for all to authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = rsvps.invitation_id and i.user_id = (select auth.uid())
    )
  ) with check (
    exists (
      select 1 from public.invitations i
      where i.id = rsvps.invitation_id and i.user_id = (select auth.uid())
    )
  );

-- Views
create policy "Guests can record views on published invitations" on public.invitation_views
  for insert
  with check (
    exists (
      select 1 from public.invitations i
      where i.id = invitation_views.invitation_id and i.status = 'published'
    )
  );
create policy "Owners can read view analytics" on public.invitation_views
  for select to authenticated
  using (
    exists (
      select 1 from public.invitations i
      where i.id = invitation_views.invitation_id and i.user_id = (select auth.uid())
    )
  );

-- -----------------------------------------------------------------------------
-- Storage Buckets & Policies (SELECT + INSERT + UPDATE + DELETE for upsert)
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('invitations-media', 'invitations-media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('invitations-audio', 'invitations-audio', true, 8388608, array['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/mp4', 'audio/x-m4a'])
on conflict (id) do nothing;

create policy "Public read invitations-media" on storage.objects
  for select using (bucket_id = 'invitations-media');
create policy "Authenticated upload own folder media" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'invitations-media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Authenticated update own folder media" on storage.objects
  for update to authenticated
  using (bucket_id = 'invitations-media' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'invitations-media' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Authenticated delete own media" on storage.objects
  for delete to authenticated
  using (bucket_id = 'invitations-media' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Public read invitations-audio" on storage.objects
  for select using (bucket_id = 'invitations-audio');
create policy "Authenticated upload own folder audio" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'invitations-audio' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Authenticated update own folder audio" on storage.objects
  for update to authenticated
  using (bucket_id = 'invitations-audio' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'invitations-audio' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "Authenticated delete own audio" on storage.objects
  for delete to authenticated
  using (bucket_id = 'invitations-audio' and (storage.foldername(name))[1] = (select auth.uid())::text);
