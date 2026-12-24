create table public.systems_hardware (
  slug text primary key check (slug ~ '^[a-z][a-z0-9-]{1,79}$' and slug not in ('infrastructure', 'gallery', 'media')),
  profile jsonb not null check (
    jsonb_typeof(profile) = 'object'
    and profile ?& array['slug','brand','name','model','alternate','unit','location','founder','category','chassis','purpose']
    and profile->>'slug' = slug
    and not jsonb_path_exists(profile, '$.* ? (@.type() != "string")')
    and octet_length(profile::text) <= 8192
  ),
  published boolean not null default false,
  updated_at timestamptz not null default now()
);

insert into public.systems_hardware (slug, profile, published) values
('cg-ai-01', '{
  "slug":"cg-ai-01","brand":"CriderGPT Systems","name":"AI Compute Node 01",
  "model":"CG-AI-01","alternate":"CG-AI_01","unit":"Unit 001",
  "location":"Wytheville, Virginia, United States","founder":"Jessie Crider",
  "category":"AI compute server","chassis":"4U rackmount",
  "purpose":"Local AI computing, inference, research, and infrastructure development."
}'::jsonb, true);

create table public.systems_photos (
  id uuid primary key default gen_random_uuid(),
  hardware_slug text not null references public.systems_hardware(slug),
  filename text not null check (filename ~ '^[a-z0-9][a-z0-9-]{1,140}\.webp$'),
  title text not null check (length(btrim(title)) between 1 and 160),
  description text not null check (length(btrim(description)) between 1 and 600),
  alt text not null check (length(btrim(alt)) between 1 and 160),
  category text not null check (length(btrim(category)) between 1 and 160),
  attribution text not null check (length(btrim(attribution)) between 1 and 160),
  featured boolean not null default false,
  photo_date date,
  published boolean not null default false,
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  check (published = (published_at is not null))
);

create table public.systems_media (
  id uuid primary key default gen_random_uuid(),
  url text not null unique check (url ~ '^https://[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+([/?][^[:space:]]*)?$' and length(url) <= 2048),
  title text not null check (length(btrim(title)) between 1 and 1000),
  platform text not null check (length(btrim(platform)) between 1 and 160),
  description text not null check (length(description) <= 2000),
  hardware_slug text references public.systems_hardware(slug),
  publication_date date,
  search_terms text[] not null default '{}',
  relevance_score integer check (relevance_score between 0 and 100),
  discovered_at timestamptz not null default now(),
  verified_at timestamptz,
  published boolean not null default false,
  updated_at timestamptz not null default now(),
  check (published = (verified_at is not null))
);

create table public.systems_discovery_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  provider text not null,
  requests integer not null check (requests >= 0),
  results integer not null check (results >= 0),
  detail text not null
);

create function public.systems_stamp_update() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end
$$;
revoke execute on function public.systems_stamp_update() from public, anon, authenticated;

do $$
declare
  resource text;
begin
  foreach resource in array array['systems_hardware','systems_photos','systems_media'] loop
    execute format('alter table public.%I enable row level security', resource);
    execute format('grant select on public.%I to anon, authenticated', resource);
    execute format('grant insert, update, delete on public.%I to authenticated', resource);
    execute format('grant select, insert, update, delete on public.%I to service_role', resource);
    execute format('create policy systems_public_read on public.%I for select to anon, authenticated using (published)', resource);
    execute format('create policy systems_admin_manage on public.%I for all to authenticated using (public.has_role((select auth.uid()), ''admin'')) with check (public.has_role((select auth.uid()), ''admin''))', resource);
    execute format('create trigger systems_stamp_update before update on public.%I for each row execute function public.systems_stamp_update()', resource);
  end loop;
end
$$;

alter table public.systems_discovery_log enable row level security;
grant select on public.systems_discovery_log to authenticated;
grant select, insert on public.systems_discovery_log to service_role;
create policy systems_admin_log_read on public.systems_discovery_log for select to authenticated
using (public.has_role((select auth.uid()), 'admin'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
('systems-drafts', 'systems-drafts', false, 8388608, array['image/webp']),
('systems-published', 'systems-published', true, 8388608, array['image/webp']);

create policy systems_admin_objects on storage.objects for all to authenticated
using (bucket_id in ('systems-drafts', 'systems-published') and public.has_role((select auth.uid()), 'admin'))
with check (
  bucket_id in ('systems-drafts', 'systems-published')
  and name ~ '^[0-9a-f-]{36}/(800|1600)-[a-z0-9-]+\.webp$'
  and public.has_role((select auth.uid()), 'admin')
);
