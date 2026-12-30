import { defineMiddleware } from 'astro:middleware';
import { maintainerIsHere, siteIsOpen } from './lib/access.ts';

// Reachable without login: the login itself and the health check, which shows no content.
const ALWAYS_OPEN = /^\/(saude|entrar(\/.*)?)\/?$/;
const MAINTAINER_ONLY = /^\/revisao(\/|$)/;

const SECURITY_HEADERS = {
  'content-security-policy': [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self' https://github.com",
  ].join('; '),
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-content-type-options': 'nosniff',
  'strict-transport-security': 'max-age=31536000',
};

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname, search } = context.url;
  const needsLogin = !ALWAYS_OPEN.test(pathname) && (MAINTAINER_ONLY.test(pathname) || !siteIsOpen());

  let response: Response;
  if (!needsLogin || maintainerIsHere(context.cookies)) {
    response = await next();
  } else if (pathname.endsWith('.json')) {
    response = Response.json({ error: 'O site ainda não está aberto ao público.' }, { status: 401 });
  } else {
    response = context.redirect(`/entrar?para=${encodeURIComponent(pathname + search)}`);
  }

  // Vercel keeps a ready copy, so visits and robots neither run code nor wake the database. A new deploy discards it.
  const isPublicPage = siteIsOpen() && !needsLogin && !ALWAYS_OPEN.test(pathname);
  const isPersonal = response.headers.get('cache-control')?.includes('no-store');
  if (isPublicPage && !isPersonal && context.request.method === 'GET' && [200, 404].includes(response.status)) {
    response.headers.set('cache-control', 'public, max-age=0, must-revalidate');
    response.headers.set('vercel-cdn-cache-control', 'max-age=86400');
  }

  // The development server needs inline code to reload pages.
  if (import.meta.env.PROD) for (const [name, value] of Object.entries(SECURITY_HEADERS)) response.headers.set(name, value);
  if (needsLogin) response.headers.set('cache-control', 'private, no-store');
  if (!siteIsOpen() || MAINTAINER_ONLY.test(pathname)) response.headers.set('x-robots-tag', 'noindex');
  return response;
});
