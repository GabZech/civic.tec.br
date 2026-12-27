-- The smallest table the skeleton needs. The first epic (stocking the map) decides the real structure.
create table projects (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  url text not null check (url ~ '^https?://'),
  summary text not null,
  why_it_matters text not null default '',
  category text not null check (category in
    ('politics', 'decisions', 'voting', 'fact-check', 'rights', 'region', 'care', 'culture')),
  theme text not null,
  place text not null,
  maker text not null,
  status text not null check (status in ('active', 'unverified', 'inactive')),
  last_activity text not null,
  has_icon boolean not null default false
);
