// Turns checked records into the updates of a migration: node scripts/check-projects/to-sql.ts <folder> [slug to leave out]...
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { decide } from './decide.ts';
import type { CheckRecord } from './record.ts';
import { problems } from './validate.ts';

const text = (value: string) => `'${value.replaceAll("'", "''")}'`;
const literal = (value: string | string[] | null) =>
  value === null ? 'null' : Array.isArray(value) ? `array[${value.map(text).join(', ')}]::text[]` : text(value);

/** 2026-12-19 becomes 19/12/2026, 2026-12 becomes 12/2026. */
const brazilianDate = (date: string) => date.split('-').reverse().join('/');

export function updateFor(record: CheckRecord): string {
  const { last_sign, what } = record.care;
  const columns: Record<string, string | string[] | null> = {
    url: record.identity.link_kind === 'none' ? null : record.identity.url,
    link_kind: record.identity.link_kind,
    status: decide(record),
    last_activity: last_sign ? `${brazilianDate(last_sign)} (${what.replace(/\.$/, '').replace(/^\p{Lu}(?=\p{Ll})/u, letter => letter.toLowerCase())})` : 'Não encontrado',
    ending: record.notice,
    checked_on: record.checked,
    ...Object.fromEntries(Object.entries(record.changes).map(([column, change]) => [column, change.value])),
    ...(record.texts.summary && { summary: record.texts.summary.value }),
    ...(record.texts.why_it_matters && { why_it_matters: record.texts.why_it_matters.value }),
  };
  return `update projects set ${Object.entries(columns).map(([column, value]) => `${column} = ${literal(value)}`).join(',\n  ')}\n  where slug = ${text(record.slug)};`;
}

if (import.meta.main) {
  const [folder, ...left] = process.argv.slice(2);
  const records = readdirSync(folder!).sort().map(file => JSON.parse(readFileSync(join(folder!, file), 'utf8')) as CheckRecord).filter(({ slug }) => !left.includes(slug));
  for (const record of records) {
    const found = [...problems(record), ...(record.challenge ? [] : ['was not challenged'])];
    if (found.length) throw new Error(`${record.slug}: ${found.join('; ')}`);
  }
  console.log(records.map(updateFor).join('\n\n'));
}
