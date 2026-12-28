import { afterAll, beforeAll, expect, test } from 'vitest';
import { connect, withVerifiedServer, type Database } from '../../src/db/index.ts';
import { migrate } from '../../src/db/migrations.ts';

let database: Database;
beforeAll(async () => {
  database = await connect(process.env.TEST_DATABASE_URL ?? 'memory://');
  await migrate(database);
});
afterAll(() => database.close());

const names = async () => (await database.query<{ name: string }>('select name from projects')).map(row => row.name);

test('migrations create the example projects and run only once', async () => {
  expect(await names()).toContain('Querido Diário');
  expect(await migrate(database)).toEqual([]);
});

test('a script that fails halfway changes nothing', async () => {
  const before = await names();
  await expect(database.script('delete from projects; select broken;')).rejects.toThrow();
  expect(await names()).toEqual(before);
});

test('a missing address is an error, not a temporary database', async () => {
  await expect(connect(undefined)).rejects.toThrow('DATABASE_URL');
});

test('an address that asks for encryption also checks who the server is', () => {
  expect(withVerifiedServer('postgres://u:p@h/db?sslmode=require&channel_binding=require')).toBe('postgres://u:p@h/db?sslmode=verify-full&channel_binding=require');
  expect(withVerifiedServer('postgres://localhost/db')).toBe('postgres://localhost/db');
});
