import { expect, test } from 'vitest';
import { loginUrl, userIdFromCode } from '../../src/lib/github.ts';

const answers = (token: unknown, user: unknown, status = 200) => (async (url: string | URL | Request) =>
  String(url).includes('access_token') ? Response.json(token) : Response.json(user, { status })) as typeof fetch;

test('the login address carries the state and the way back', () => {
  const url = new URL(loginUrl('abc', 'https://civic.tec.br/entrar/retorno'));
  expect(url.origin).toBe('https://github.com');
  expect(url.searchParams.get('state')).toBe('abc');
  expect(url.searchParams.get('redirect_uri')).toBe('https://civic.tec.br/entrar/retorno');
});

test('a code GitHub accepts becomes the id of the person', async () => {
  expect(await userIdFromCode('code', 'back', answers({ access_token: 't' }, { id: 42 }))).toBe('42');
});

test('a refused code or token gives nobody', async () => {
  expect(await userIdFromCode('code', 'back', answers({ error: 'bad_verification_code' }, {}))).toBeNull();
  expect(await userIdFromCode('code', 'back', answers({ access_token: 't' }, { message: 'Bad credentials' }, 401))).toBeNull();
});
