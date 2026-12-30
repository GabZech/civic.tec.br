import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { categories, formatName, makerName } from '../../src/data/categories.ts';
import { decide } from './decide.ts';
import { RHYTHMS, type CheckRecord } from './record.ts';

const LIMIT = 140;
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/;
const CATEGORIES = categories.map(({ id }) => id);
const SUBCATEGORIES = categories.flatMap(category => category.subcategories.map(({ id }) => id));

/** What is wrong with a record. Empty when it can be used. */
export function problems(record: CheckRecord): string[] {
  const found: string[] = [];
  const need = (ok: unknown, message: string) => { if (!ok) found.push(message); };
  const oneOf = (value: unknown, allowed: readonly unknown[], field: string) => need(allowed.includes(value), `${field}: must be one of ${allowed.join(', ')}`);
  try {
    need(/^\d{4}-\d{2}-\d{2}$/.test(record.checked), 'checked: YYYY-MM-DD');
    oneOf(record.identity.answer, ['yes', 'no', 'unknown'], 'identity.answer');
    oneOf(record.identity.link_kind, ['site', 'organization', 'none'], 'identity.link_kind');
    need(/^https?:\/\//.test(record.identity.url), 'identity.url: a full address');
    oneOf(record.works.answer, ['yes', 'no', 'unknown'], 'works.answer');
    oneOf(record.works.failure, record.works.answer === 'no' ? ['permanent', 'repeated', 'temporary'] : [null], 'works.failure');
    need(record.works.tried, 'works.tried: say what was tried');
    oneOf(record.freshness.rhythm, Object.keys(RHYTHMS), 'freshness.rhythm');
    need(record.freshness.until === null || DATE.test(record.freshness.until), 'freshness.until: YYYY, YYYY-MM, YYYY-MM-DD or null');
    need(record.freshness.until === null || record.freshness.until <= record.checked, 'freshness.until: in the future');
    need(record.care.last_sign === null || DATE.test(record.care.last_sign), 'care.last_sign: YYYY, YYYY-MM, YYYY-MM-DD or null');
    need(record.care.last_sign === null || record.care.last_sign <= record.checked, 'care.last_sign: in the future');
    need(record.care.last_sign === null || record.care.what, 'care.what: say what the sign was');
    need(record.care.what.length <= 75 || record.care.last_sign === null, `care.what: ${record.care.what.length} characters (limit 75), because visitors read it`);
    oneOf(record.belongs.answer, ['yes', 'no', 'doubt'], 'belongs.answer');
    need(record.belongs.answer === 'yes' || record.belongs.reason, 'belongs.reason: missing');
    const proofs = {
      identity: record.identity.answer !== 'unknown' && record.identity.proof,
      works: record.works.answer !== 'unknown' && record.works.proof,
      freshness: record.freshness.until !== null && record.freshness.proof,
      care: (record.care.last_sign !== null || record.care.ended) && record.care.proof,
      ...Object.fromEntries(Object.entries(record.changes).map(([field, change]) => [`changes.${field}`, change.proof])),
    };
    for (const [field, proof] of Object.entries(proofs)) {
      if (proof === false) continue;
      need(proof.length > 0 && proof.every(({ url, seen }) => /^https?:\/\//.test(url) && seen), `${field}.proof: needs an address and what was seen`);
    }
    const change = record.changes;
    if (change.category) oneOf(change.category.value, CATEGORIES, 'changes.category');
    if (change.second_category) oneOf(change.second_category.value, [null, ...CATEGORIES], 'changes.second_category');
    if (change.maker_group) oneOf(change.maker_group.value, Object.keys(makerName), 'changes.maker_group');
    const list = (field: 'subcategories' | 'formats' | 'places', ok: (item: string) => boolean) => {
      const value = change[field]?.value;
      if (value !== undefined) need(Array.isArray(value) && value.every(ok), `changes.${field}: has a value that is not allowed`);
    };
    list('subcategories', item => SUBCATEGORIES.includes(item));
    list('formats', item => item in formatName);
    list('places', item => /^(br|(city|state|region):.+)$/.test(item));
    for (const field of ['summary', 'why_it_matters'] as const) {
      const text = record.texts[field];
      if (text) need(text.value.length <= LIMIT && text.why, `texts.${field}: ${text.value.length} characters (limit ${LIMIT}), and why is required`);
    }
    const status = decide(record);
    need(!['outdated', 'inactive'].includes(status) || record.notice, `notice: required, because the status is ${status}`);
  } catch (error) {
    found.push(`a field is missing: ${(error as Error).message}`);
  }
  return found;
}

if (import.meta.main) {
  let failed = false;
  for (const file of process.argv.slice(2)) {
    const record = JSON.parse(readFileSync(file, 'utf8')) as CheckRecord;
    const found = problems(record);
    if (record.slug !== basename(file, '.json')) found.push('slug: differs from the file name');
    failed ||= found.length > 0;
    console.log(`${record.slug}: ${found.length ? found.join('; ') : `ok (${decide(record)})`}`);
  }
  process.exitCode = failed ? 1 : 0;
}
