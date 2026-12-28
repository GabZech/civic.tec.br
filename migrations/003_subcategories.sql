-- The published version keeps working with these columns: each has a default.
alter table projects
  add column second_category text check (second_category in
    ('politics', 'decisions', 'voting', 'fact-check', 'rights', 'region', 'care', 'culture')),
  -- Identifiers from src/data/categories.ts. A project can be in several, or in none.
  add column subcategories text[] not null default '{}',
  -- Where the address leads: the project, whoever runs it, a story about it, or nowhere useful any more.
  add column link_kind text not null default 'site' check (link_kind in ('site', 'organization', 'news', 'none')),
  -- Why an inactive project ended.
  add column ending text not null default '',
  add column format text not null default '',
  add column maker_type text not null default '',
  add constraint two_different_categories check (second_category <> category);
