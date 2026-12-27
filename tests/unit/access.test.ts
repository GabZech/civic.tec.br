import { afterEach, expect, test, vi } from 'vitest';
import { callbackUrl, siteUrl } from '../../src/lib/access.ts';

afterEach(() => vi.unstubAllEnvs());
const on = (settings: Record<string, string>) => Object.entries(settings).forEach(([name, value]) => vi.stubEnv(name, value));
const VERCEL = { VERCEL_PROJECT_PRODUCTION_URL: 'civic.tec.br', VERCEL_BRANCH_URL: 'branch.vercel.app', VERCEL_URL: 'deploy.vercel.app' };

test('the real site uses its public address, also to come back from GitHub', () => {
  on({ ...VERCEL, VERCEL_ENV: 'production' });
  expect(callbackUrl()).toBe('https://civic.tec.br/entrar/retorno');
});

test('a preview copy never uses the address of the real site', () => {
  on({ ...VERCEL, VERCEL_ENV: 'preview' });
  expect(siteUrl()).toBe('https://branch.vercel.app');
});

test('outside Vercel, SITE_URL decides', () => {
  expect(siteUrl()).toBe('http://localhost:4321');
  on({ SITE_URL: 'http://localhost:9' });
  expect(siteUrl()).toBe('http://localhost:9');
});
