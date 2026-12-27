import type { APIRoute } from 'astro';
import { callbackUrl, cookieName, cookieOptions, isMaintainer } from '../../lib/access.ts';
import { userIdFromCode } from '../../lib/github.ts';
import { createSession, localPath, SESSION_SECONDS } from '../../lib/session.ts';

export const GET: APIRoute = async ({ url, cookies, redirect }) => {
  const [state, target] = cookies.get(cookieName('login'))?.value.split(' ') ?? [];
  cookies.delete(cookieName('login'), cookieOptions());
  const code = url.searchParams.get('code');
  if (!state || !code || state !== url.searchParams.get('state')) return redirect('/entrar?erro=falha', 303);

  const userId = await userIdFromCode(code, callbackUrl()).catch(error => {
    console.error('GitHub login failed:', error);
    return null;
  });
  if (!userId) return redirect('/entrar?erro=falha', 303);
  if (!isMaintainer(userId)) return redirect('/entrar?erro=conta', 303);

  cookies.set(cookieName('session'), createSession(userId, process.env.SESSION_SECRET ?? ''), { ...cookieOptions(), maxAge: SESSION_SECONDS });
  return redirect(localPath(target), 303);
};
