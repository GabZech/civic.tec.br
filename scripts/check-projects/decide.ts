import type { CheckRecord } from './record.ts';

export type Status = 'active' | 'outdated' | 'unverified' | 'inactive';

/** Days after which content of each rhythm is outdated. Yearly, election and timeless follow other rules. */
const DAYS = { live: 45, regular: 365, community: 365 } as const;

/** Official yearly figures come out late, so the year before last still counts as current. */
const YEARS_OF_DELAY = 2;

/** An imprecise date counts until the last day it can mean. */
const lastDay = (date: string) => {
  const [year, month, day] = date.split('-').map(Number);
  return day ? Date.UTC(year!, month! - 1, day) : month ? Date.UTC(year!, month, 0) : Date.UTC(year!, 11, 31);
};

/** National and local elections alternate every two years. A tool has until the next one of its kind. */
const YEARS_BETWEEN_ELECTIONS = 4;

function isCurrent({ rhythm, until }: CheckRecord['freshness'], today: string): boolean | undefined {
  if (rhythm === 'timeless') return true;
  if (!until) return undefined;
  const age = Number(today.slice(0, 4)) - Number(until.slice(0, 4));
  if (rhythm === 'yearly') return age <= YEARS_OF_DELAY;
  if (rhythm === 'election') return age < YEARS_BETWEEN_ELECTIONS;
  return (Date.parse(today) - lastDay(until)) / 86_400_000 <= DAYS[rhythm];
}

/** Without proof a project is unverified, never active. */
export function decide(record: CheckRecord, today = record.checked): Status {
  if (record.works.answer === 'no' && record.works.failure === 'permanent') return 'inactive';
  if (record.care.ended) return 'inactive';
  if (record.works.answer !== 'yes') return 'unverified';
  const current = isCurrent(record.freshness, today);
  return current === undefined ? 'unverified' : current ? 'active' : 'outdated';
}

/** What a person has to settle. Everything else is applied without them. */
export const needsMaintainer = (record: CheckRecord) =>
  record.belongs.answer !== 'yes' || record.challenge?.agrees === false || Boolean(record.for_maintainer);
