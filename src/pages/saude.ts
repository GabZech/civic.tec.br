import type { APIRoute } from 'astro';
import { database } from '../db/index.ts';

/** For the smoke test. It wakes the database, so an uptime monitor must visit a page instead. */
export const GET: APIRoute = async () => {
  try {
    await (await database()).query('select 1');
    return new Response('ok');
  } catch (error) {
    console.error('Health check failed:', error);
    return new Response('banco de dados indisponível', { status: 503 });
  }
};
