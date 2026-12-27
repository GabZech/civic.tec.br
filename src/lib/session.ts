import { createHmac, timingSafeEqual } from 'node:crypto';

const DAYS = 30;
export const SESSION_SECONDS = DAYS * 24 * 60 * 60;

function sign(text: string, secret: string): string {
  if (secret.length < 32) throw new Error('SESSION_SECRET must have at least 32 characters.');
  return createHmac('sha256', secret).update(text).digest('base64url');
}

/** A cookie value that says who logged in and until when. Changing the secret logs everyone out. */
export function createSession(userId: string, secret: string, now = Date.now()): string {
  const content = `${userId}.${now + SESSION_SECONDS * 1000}`;
  return `${content}.${sign(content, secret)}`;
}

/** The id of the person logged in, or null when the cookie is missing, altered or expired. */
export function readSession(cookie: string | undefined, secret: string, now = Date.now()): string | null {
  const [userId, expires, signature, ...rest] = cookie?.split('.') ?? [];
  if (!userId || !expires || !signature || rest.length) return null;
  const expected = Buffer.from(sign(`${userId}.${expires}`, secret));
  const received = Buffer.from(signature);
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  return Number(expires) > now ? userId : null;
}

/** Only paths of this site, so a login link cannot send the maintainer to another address. */
export function localPath(path: string | null | undefined): string {
  if (!path || !/^\/(?![/\\])[^\\\s\x00-\x1f]*$/.test(path)) return '/';
  return path;
}
