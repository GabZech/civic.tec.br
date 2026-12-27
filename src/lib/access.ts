import type { AstroCookies } from 'astro';
import { readSession } from './session.ts';

/** Closed unless told otherwise: a missing setting must never open the site. */
export const siteIsOpen = () => process.env.SITE_OPEN === 'true';

/** The public address of this copy. Vercel gives its own; SITE_URL is for running it elsewhere. */
export function siteUrl(): string {
  const { SITE_URL, VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_BRANCH_URL, VERCEL_URL } = process.env;
  if (SITE_URL) return SITE_URL;
  const host = VERCEL_ENV === 'production' ? VERCEL_PROJECT_PRODUCTION_URL : VERCEL_BRANCH_URL ?? VERCEL_URL;
  return host ? `https://${host}` : 'http://localhost:4321';
}
const isHttps = () => siteUrl().startsWith('https://');

export const callbackUrl = () => `${siteUrl()}/entrar/retorno`;

// Browsers accept a __Host- cookie only from this exact address, over https.
export const cookieName = (name: string) => (isHttps() ? `__Host-${name}` : name);
export const cookieOptions = () => ({ path: '/', httpOnly: true, sameSite: 'lax', secure: isHttps() }) as const;

export const isMaintainer = (userId: string | null) => Boolean(userId) && userId === process.env.MAINTAINER_GITHUB_ID;

export function maintainerIsHere(cookies: AstroCookies): boolean {
  return isMaintainer(readSession(cookies.get(cookieName('session'))?.value, process.env.SESSION_SECRET ?? ''));
}
