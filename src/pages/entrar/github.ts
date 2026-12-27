import { randomBytes } from 'node:crypto';
import type { APIRoute } from 'astro';
import { callbackUrl, cookieName, cookieOptions } from '../../lib/access.ts';
import { loginUrl } from '../../lib/github.ts';
import { localPath } from '../../lib/session.ts';

export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  const target = localPath((await request.formData()).get('para')?.toString());
  // GitHub sends it back, which proves that the answer belongs to a login started in this browser.
  const state = randomBytes(24).toString('base64url');
  cookies.set(cookieName('login'), `${state} ${target}`, { ...cookieOptions(), maxAge: 600 });
  return redirect(loginUrl(state, callbackUrl()), 303);
};
