import { expect, test } from 'vitest';
import { createSession, localPath, readSession } from '../../src/lib/session.ts';

const SECRET = 'a'.repeat(32);
const DAY = 24 * 60 * 60 * 1000;

test('a session says who logged in, for 30 days', () => {
  const cookie = createSession('42', SECRET, 0);
  expect(readSession(cookie, SECRET, 29 * DAY)).toBe('42');
  expect(readSession(cookie, SECRET, 31 * DAY)).toBeNull();
});

test('an altered, foreign or broken session is refused', () => {
  const [, expires, signature] = createSession('42', SECRET, 0).split('.');
  expect(readSession(`1.${expires}.${signature}`, SECRET, 0)).toBeNull();
  expect(readSession(`42.${Number(expires) + 1}.${signature}`, SECRET, 0)).toBeNull();
  expect(readSession(createSession('42', 'b'.repeat(32), 0), SECRET, 0)).toBeNull();
  for (const cookie of [undefined, '', '42', '42.1', 'a.b.c.d']) expect(readSession(cookie, SECRET, 0)).toBeNull();
});

test('a short secret is an error, not a weak session', () => {
  expect(() => createSession('42', 'short')).toThrow();
  expect(() => createSession('42', '')).toThrow();
});

test('after login, only paths of this site are accepted', () => {
  expect(localPath('/ferramentas/colab?a=1')).toBe('/ferramentas/colab?a=1');
  for (const path of [null, undefined, '', 'https://evil.example', '//evil.example', '/\\evil.example', '/a\\b', '/a\nb', '/a b']) {
    expect(localPath(path)).toBe('/');
  }
});
