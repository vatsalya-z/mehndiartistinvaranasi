-- Phase 06: Enquiries & Lead Storage Schema for MehndiArtistInVaranasi.co.in
-- Apply in your Supabase project SQL editor or via `supabase db push`.
--
-- Security model:
-- * Row Level Security (RLS) is enabled AND forced.
-- * Zero policies are granted to `anon` or `authenticated` roles intentionally.
-- * All reads/writes occur strictly server-side using `SUPABASE_SERVICE_ROLE_KEY`
--   inside Next.js Route Handlers. No admin panel or public listing exists.

create extension if not exists pgcrypto;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  customer_name text not null check (char_length(customer_name) between 2 and 100),
  phone text not null check (phone ~ '^\+91[6-9][0-9]{9}$'),
  email text check (email is null or char_length(email) <= 120),
  enquiry_type text not null check (enquiry_type in ('contact', 'bridal', 'wedding_group')),
  service_required text not null check (char_length(service_required) between 2 and 240),
  event_date date,
  event_location text check (event_location is null or char_length(event_location) <= 160),
  city text not null default 'Varanasi' check (char_length(city) between 2 and 80),
  venue text check (venue is null or char_length(venue) <= 160),
  guest_count integer check (guest_count is null or (guest_count >= 1 and guest_count <= 500)),
  budget_range text check (budget_range is null or char_length(budget_range) <= 80),
  requirements text check (requirements is null or char_length(requirements) <= 1500),
  bridal_details jsonb not null default '{}'::jsonb,
  reference_image_path text,
  consent_status boolean not null default false,
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'archived')),
  created_at timestamptz not null default now()
);

comment on table public.enquiries is
  'Private mehndi booking enquiries. Accessible only via server-side service-role credentials.';
comment on column public.enquiries.reference_code is
  'Public non-PII confirmation reference shown to the submitting visitor (e.g. MV-2026-XXXXXX).';
comment on column public.enquiries.reference_image_path is
  'Object path inside private Supabase Storage bucket enquiry-references. Never publicly indexed.';

-- Query indexes matching expected internal follow-up & deduplication queries
create index if not exists idx_enquiries_created_at
  on public.enquiries (created_at desc);

create index if not exists idx_enquiries_status_created
  on public.enquiries (status, created_at desc);

create index if not exists idx_enquiries_event_date
  on public.enquiries (event_date)
  where event_date is not null;

-- Enforce strict RLS with zero public access
alter table public.enquiries enable row level security;
alter table public.enquiries force row level security;

revoke all on public.enquiries from anon, authenticated;

-- Private Storage bucket for optional customer reference images (5 MB max, images only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'enquiry-references',
  'enquiry-references',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

-- Intentionally NO public policies on storage.objects for bucket 'enquiry-references'.
-- Uploads and signed preview links are managed exclusively server-side with the service role key.
