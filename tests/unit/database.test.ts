import { afterAll, beforeAll, expect, test } from 'vitest';
import { categories } from '../../src/data/categories.ts';
import { connect, withVerifiedServer, type Database } from '../../src/db/index.ts';
import { migrate } from '../../src/db/migrations.ts';

let database: Database;
beforeAll(async () => {
  database = await connect(process.env.TEST_DATABASE_URL ?? 'memory://');
  await migrate(database);
});
afterAll(() => database.close());

const names = async () => (await database.query<{ name: string }>('select name from projects')).map(row => row.name);

test('migrations create the first projects and run only once', async () => {
  expect(await names()).toHaveLength(121);
  expect(await migrate(database)).toEqual([]);
});

test('a project is only in subcategories of its own categories', async () => {
  const known = new Map(categories.flatMap(category => category.subcategories.map(({ id }) => [id, category.id] as const)));
  expect(known.size).toBe(categories.flatMap(category => category.subcategories).length);
  const projects = await database.query<{ slug: string; category: string; second_category: string | null; subcategories: string[] }>(
    'select slug, category, second_category, subcategories from projects');
  const misplaced = projects.filter(project => project.subcategories.some(id => ![project.category, project.second_category].includes(known.get(id) ?? '')));
  expect(misplaced).toEqual([]);
  const used = new Set(projects.flatMap(project => project.subcategories));
  expect([...known.keys()].filter(id => !used.has(id))).toEqual([]);
});

const slugsIn = async (category: string) => {
  const { subcategories } = categories.find(({ id }) => id === category)!;
  const projects = await database.query<{ slug: string; subcategories: string[] }>('select slug, subcategories from projects order by slug');
  return Object.fromEntries(subcategories.map(({ id }) => [id, projects.filter(project => project.subcategories.includes(id)).map(({ slug }) => slug)]));
};

test('the decisions category has four subcategories, each with its own projects', async () => {
  expect(await slugsIn('decisions')).toEqual({
    consultations: ['banlegis-curitiba-capiban', 'brasil-participativo', 'colab', 'participe', 'portal-e-cidadania', 'votenaweb'],
    budget: ['consulta-popular-rs', 'orcamento-participativo-digital-do-piaui', 'participe'],
    campaigns: ['change-org-brasil', 'mudamos'],
    community: ['empurrando-juntas'],
  });
  expect(await database.query("select slug from projects where 'decisions' in (category, second_category)")).toHaveLength(11);
});

test('the fact-check category has three subcategories, each with its own projects', async () => {
  expect(await slugsIn('fact-check')).toEqual({
    news: ['agencia-lupa', 'boatos-org', 'comprova', 'e-farsas', 'fatima', 'fato-ou-boato', 'fato-ou-fake'],
    circulating: ['pegabot', 'radar-aos-fatos'],
    protection: ['agencia-lupa', 'fato-ou-boato'],
  });
});

test('the region category is where a visitor finds out what is around', async () => {
  const region = await slugsIn('region');
  expect(Object.keys(region)).toEqual(['safety', 'water', 'air-forests', 'health', 'getting-around', 'nearby']);
  expect(region['getting-around']).toEqual(['ciclomapa', 'cittamobi', 'cor-rio']);
  expect(region.nearby).toEqual(['cataki', 'ecycle-postos', 'geosampa', 'idsc-br', 'mapa-da-desigualdade', 'mapas-sociais-do-df', 'qedu', 'rota-da-reciclagem']);
});

test('the care category only has projects in which people do something', async () => {
  const care = await slugsIn('care');
  expect(Object.keys(care)).toEqual(['report-problem', 'risk-alerts', 'nature', 'help', 'city-map']);
  expect(care.help).toEqual(['cataki', 'local-patas', 'para-quem-doar', 'pataachada', 'vakinha', 'voaa']);
  expect(await database.query("select slug from projects where 'care' in (category, second_category) and slug in ('ciclomapa', 'ecycle-postos', 'rota-da-reciclagem')")).toEqual([]);
});

test('the rights category no longer has what is only nearby', async () => {
  expect(Object.keys(await slugsIn('rights'))).toEqual(['violence', 'my-rights', 'public-services', 'complaints', 'accessibility']);
  expect(await database.query("select slug from projects where 'rights' in (category, second_category)")).toHaveLength(17);
});

test('every project has a place for the filter', async () => {
  const projects = await database.query<{ slug: string; places: string[] }>('select slug, places from projects');
  const known = /^(br|(city|state|region):.+)$/;
  expect(projects.filter(({ places }) => !places.length || !places.every(place => known.test(place)))).toEqual([]);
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

test('the check of December 2026 decided every project, and a link only leads to the project', async () => {
  const count = async (status: string) => (await database.query('select slug from projects where status = $1', [status])).length;
  expect([await count('active'), await count('outdated'), await count('unverified'), await count('inactive')]).toEqual([88, 7, 6, 20]);
  expect(await database.query("select slug from projects where status in ('outdated', 'inactive') and coalesce(ending, '') = ''")).toEqual([]);
  expect(await database.query("select slug from projects where checked_on is null or checked_on not between '2026-12-28' and '2026-12-30'")).toEqual([]);
  expect(await database.query("select slug from projects where link_kind = 'news' or (link_kind = 'none') <> (url is null)")).toEqual([]);
  expect(await database.query("select slug from projects where url ~ '(cidadera|ondefuiroubado|chegadefiufiu|votenaweb|votae[.]com[.]br|not[ií]cia|/news/)'")).toEqual([]);
});
