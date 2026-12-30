import type { APIRoute } from 'astro';
import { locate } from '../lib/nearby.ts';

/** Apart from the pages, because Vercel keeps those for everyone: a location inside them would reach other visitors. */
export const GET: APIRoute = ({ request }) => Response.json(locate(request.headers), { headers: { 'cache-control': 'private, no-store' } });
