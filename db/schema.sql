-- StudySprint schema.
-- Run this ONCE by pasting it into the Supabase SQL editor (Dashboard -> SQL Editor).
-- There is no migration tooling. Running it a second time fails on purpose
-- ("relation already exists") instead of silently hiding a mismatch.

-- A deck belongs to one anonymous browser, identified by owner_id (from a cookie).
create table decks (
  id          uuid        primary key default gen_random_uuid(),
  owner_id    uuid        not null,
  name        text        not null,
  created_at  timestamptz not null default now()
);

-- A card belongs to a deck and inherits ownership through it.
-- Only the current Leitner box (1 = weakest, 5 = strongest) is stored.
create table cards (
  id          uuid        primary key default gen_random_uuid(),
  deck_id     uuid        not null references decks (id) on delete cascade,
  front       text        not null,
  back        text        not null,
  box         integer     not null default 1 check (box between 1 and 5),
  created_at  timestamptz not null default now()
);

-- Row-level security ON with NO policies: the public (anon) API can read and
-- write nothing. Only the server, using the secret key (which bypasses RLS),
-- can access these tables.
alter table decks enable row level security;
alter table cards enable row level security;
