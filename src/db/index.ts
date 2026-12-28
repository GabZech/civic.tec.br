import type { Pool } from 'pg';
import { migrate } from './migrations.ts';

export interface Database {
  query<Row>(sql: string, values?: unknown[]): Promise<Row[]>;
  /** Runs a script with several statements, all or nothing. */
  script(sql: string): Promise<void>;
  close(): Promise<void>;
}

export async function connect(url: string | undefined): Promise<Database> {
  if (!url) throw new Error('DATABASE_URL is not set. Use memory:// for a temporary database.');
  return url === 'memory://' ? connectToMemory() : connectToPostgres(url);
}

/** A real Postgres inside this process, lost on exit: for development, tests and the preview copy. */
async function connectToMemory(): Promise<Database> {
  const { PGlite } = await import('@electric-sql/pglite');
  const lite = await PGlite.create();
  const database: Database = {
    query: async <Row>(sql: string, values?: unknown[]) => (await lite.query<Row>(sql, values)).rows,
    script: async sql => { await lite.transaction(async tx => { await tx.exec(sql); }); },
    close: () => lite.close(),
  };
  await migrate(database);
  return database;
}

/** Neon's address asks for "require", which a future version of pg will stop checking against the server's certificate. */
export const withVerifiedServer = (url: string) => url.replace(/([?&]sslmode=)(prefer|require|verify-ca)(?=&|$)/, '$1verify-full');

async function connectToPostgres(url: string): Promise<Database> {
  const { default: pg } = await import('pg');
  const pool: Pool = new pg.Pool({
    connectionString: withVerifiedServer(url),
    max: 5,
    idleTimeoutMillis: 5_000,
    // Long enough for the hosted database to wake up.
    connectionTimeoutMillis: 15_000,
  });
  // Vercel suspends the site between visits. This closes idle connections first.
  const { attachDatabasePool } = await import('@vercel/functions');
  attachDatabasePool(pool);
  // Without a listener, a connection dropped by the server's maintenance would stop the site.
  pool.on('error', error => console.error('Database connection lost:', error.message));
  return {
    query: async <Row>(sql: string, values?: unknown[]) => (await pool.query(sql, values)).rows as Row[],
    script: async sql => {
      const client = await pool.connect();
      try {
        await client.query('begin');
        await client.query(sql);
        await client.query('commit');
      } catch (error) {
        await client.query('rollback');
        throw error;
      } finally {
        client.release();
      }
    },
    close: () => pool.end(),
  };
}

let shared: Promise<Database> | undefined;

/** The connection shared by all pages. A failed attempt is not kept, so the next visit tries again. */
export function database(): Promise<Database> {
  shared ??= connect(process.env.DATABASE_URL).catch(error => {
    shared = undefined;
    throw error;
  });
  return shared;
}
