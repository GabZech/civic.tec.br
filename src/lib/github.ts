/** Login through a GitHub App with no permissions: it only tells who the person is. */

export function loginUrl(state: string, callback: string): string {
  const url = new URL('https://github.com/login/oauth/authorize');
  url.search = new URLSearchParams({ client_id: process.env.LOGIN_CLIENT_ID ?? '', redirect_uri: callback, state }).toString();
  return url.href;
}

/** Trades the code GitHub sent back for the person's numeric id, or null when GitHub refuses it. */
export async function userIdFromCode(code: string, callback: string, request: typeof fetch = fetch): Promise<string | null> {
  const signal = AbortSignal.timeout(10_000);
  const answer = await request('https://github.com/login/oauth/access_token', {
    method: 'POST',
    headers: { accept: 'application/json' },
    body: new URLSearchParams({
      client_id: process.env.LOGIN_CLIENT_ID ?? '',
      client_secret: process.env.LOGIN_CLIENT_SECRET ?? '',
      code,
      redirect_uri: callback,
    }),
    signal,
  });
  const { access_token: token } = await answer.json() as { access_token?: string };
  if (!token) return null;
  const user = await request('https://api.github.com/user', {
    headers: { accept: 'application/vnd.github+json', authorization: `Bearer ${token}`, 'user-agent': 'civic.tec.br' },
    signal,
  });
  if (!user.ok) return null;
  const { id } = await user.json() as { id?: number };
  return id ? String(id) : null;
}
