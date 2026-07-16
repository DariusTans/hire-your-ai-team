-- Run this once against your Neon database to create the leads table.
-- Vercel Dashboard → Storage → your Neon DB → "Query" tab → paste & run.

create table if not exists leads (
  id              bigint generated always as identity primary key,
  email           text not null unique,
  agent_id        text,
  upsell_accepted boolean not null default false,
  source          text,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index if not exists leads_created_at_idx on leads (created_at desc);
