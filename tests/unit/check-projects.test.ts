import { expect, test } from 'vitest';
import { decide, needsMaintainer } from '../../scripts/check-projects/decide.ts';
import type { CheckRecord } from '../../scripts/check-projects/record.ts';
import { updateFor } from '../../scripts/check-projects/to-sql.ts';
import { problems } from '../../scripts/check-projects/validate.ts';

const proof = [{ url: 'https://example.org', seen: 'visto' }];
const record = (parts: { [Key in keyof CheckRecord]?: Partial<CheckRecord[Key]> } = {}): CheckRecord => {
  const base: CheckRecord = {
    slug: 'exemplo', checked: '2026-12-28',
    identity: { answer: 'yes', url: 'https://example.org', link_kind: 'site', proof },
    works: { answer: 'yes', tried: 'opened the map', failure: null, proof },
    freshness: { rhythm: 'regular', until: '2026-12', proof },
    care: { last_sign: null, what: '', ended: false, proof: [] },
    belongs: { answer: 'yes', reason: '', repeats: null },
    changes: {}, texts: { summary: null, why_it_matters: null },
    notice: '', for_maintainer: null, challenge: { agrees: true, corrections: [] },
  };
  return Object.fromEntries(Object.entries(base).map(([key, value]) => {
    const part = parts[key as keyof CheckRecord];
    return [key, part && typeof part === 'object' && value && typeof value === 'object' ? { ...value, ...part } : part ?? value];
  })) as unknown as CheckRecord;
};
const aged = (rhythm: CheckRecord['freshness']['rhythm'], until: string | null) => decide(record({ freshness: { rhythm, until } }));

test('a project that works with recent content is active', () => {
  expect(decide(record())).toBe('active');
});

test('a site that is up but stopped in 2021 is outdated, not active', () => {
  expect(aged('yearly', '2021')).toBe('outdated');
  expect(aged('yearly', '2024')).toBe('active');
});

test('each kind of content ages at its own pace', () => {
  expect(aged('live', '2026-10-01')).toBe('outdated');
  expect(aged('regular', '2026-10-01')).toBe('active');
  expect(aged('community', '2025-06')).toBe('outdated');
  expect(aged('election', '2024')).toBe('active');
  expect(aged('election', '2022')).toBe('outdated');
  expect(aged('timeless', null)).toBe('active');
});

test('without proof a project is unverified, never active', () => {
  expect(aged('regular', null)).toBe('unverified');
  expect(decide(record({ works: { answer: 'unknown' } }))).toBe('unverified');
});

test('only lasting proof makes a project inactive: a site can fail for a moment', () => {
  expect(decide(record({ works: { answer: 'no', failure: 'temporary' } }))).toBe('unverified');
  expect(decide(record({ works: { answer: 'no', failure: 'repeated' } }))).toBe('inactive');
  expect(decide(record({ works: { answer: 'no', failure: 'permanent' } }))).toBe('inactive');
  expect(decide(record({ care: { ended: true } }))).toBe('inactive');
});

test('the maintainer sees only removals, disagreements and open questions', () => {
  expect(needsMaintainer(record())).toBe(false);
  expect(needsMaintainer(record({ belongs: { answer: 'no', reason: 'repetido' } }))).toBe(true);
  expect(needsMaintainer(record({ challenge: { agrees: false } }))).toBe(true);
});

test('a record without proof, with a long text or an unknown value is refused', () => {
  expect(problems(record())).toEqual([]);
  expect(problems(record({ works: { proof: [] } }))).toHaveLength(1);
  expect(problems(record({ texts: { summary: { value: 'a'.repeat(141), why: 'x' } } }))).toHaveLength(1);
  expect(problems(record({ changes: { formats: { value: ['hologram'], why: 'x', proof } } }))).toHaveLength(1);
  expect(problems(record({ freshness: { rhythm: 'yearly', until: '2021' } }))).toEqual([expect.stringContaining('notice')]);
  expect(problems({ slug: 'vazio' } as CheckRecord)).not.toEqual([]);
});

test('a record becomes an update of its own project only, with quotes kept safe', () => {
  const sql = updateFor(record({
    freshness: { rhythm: 'yearly', until: '2021' }, notice: "Os dados param em 2021, na caixa d'água.",
    care: { last_sign: '2023-01', what: 'Transferência do portal' }, changes: { second_category: { value: null, why: 'x', proof }, formats: { value: ['map'], why: 'x', proof } },
  }));
  expect(sql).toContain("status = 'outdated'");
  expect(sql).toContain("caixa d''água");
  expect(sql).toContain("checked_on = '2026-12-28'");
  expect(sql).toContain("last_activity = '01/2023 (transferência do portal)'");
  expect(sql).toContain('second_category = null');
  expect(sql).toContain("formats = array['map']::text[]");
  expect(sql).toMatch(/where slug = 'exemplo';$/);
  expect(sql).not.toContain('summary');
});

test('a news story is not an address, and a project without one gets no link', () => {
  expect(problems(record({ identity: { link_kind: 'news' as 'none' } }))).toHaveLength(1);
  expect(updateFor(record({ identity: { link_kind: 'none' } }))).toContain('url = null');
});
