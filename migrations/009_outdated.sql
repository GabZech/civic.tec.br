-- A project that still works, but whose content stopped being updated.
alter table projects drop constraint projects_status_check;
alter table projects add constraint projects_status_check check (status in ('active', 'outdated', 'unverified', 'inactive'));
