import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Database } from './index.ts';

const FOLDER = join(process.cwd(), 'migrations');

/** Applies, in name order, the files in migrations/ that this database has not seen. Returns their names. */
export async function migrate(database: Database): Promise<string[]> {
  await database.query('create table if not exists migrations (name text primary key, applied_at timestamptz not null default now())');
  const applied = new Set((await database.query<{ name: string }>('select name from migrations')).map(row => row.name));
  const pending = (await readdir(FOLDER)).filter(name => /^\d{3}_[a-z_]+\.sql$/.test(name) && !applied.has(name)).sort();
  for (const name of pending) {
    // The record goes in the same transaction. If two deploys race, the second one fails and changes nothing.
    const sql = await readFile(join(FOLDER, name), 'utf8');
    await database.script(`insert into migrations (name) values ('${name}');\n${sql}`);
  }
  return pending;
}
