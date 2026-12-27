import type { APIRoute } from 'astro';
import { cookieName, cookieOptions } from '../lib/access.ts';

export const POST: APIRoute = ({ cookies, redirect }) => {
  cookies.delete(cookieName('session'), cookieOptions());
  return redirect('/entrar', 303);
};
