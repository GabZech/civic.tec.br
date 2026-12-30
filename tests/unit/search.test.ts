import { beforeAll, expect, test } from 'vitest';
import { categories } from '../../src/data/categories.ts';
import { connect } from '../../src/db/index.ts';
import type { Project } from '../../src/db/projects.ts';
import { createSearch, type Found } from '../../src/lib/search.ts';

/** The real projects, because a search is only as good as what it finds in them. */
let search: (query: string) => Found<Project>;
beforeAll(async () => {
  const database = await connect('memory://');
  search = createSearch(await database.query<Project>('select * from projects'));
  await database.close();
}, 30_000);

const names = (query: string) => search(query).projects.map(({ name }) => name);
const subjects = (query: string) => search(query).subjects.map(({ id }) => id);

test('every subject has words of its own', () => {
  for (const { id, search: words } of categories.flatMap(({ subcategories }) => subcategories)) expect(words, id).toBeTruthy();
});

test('a subject is found by words that its name does not have', () => {
  for (const query of ['transporte', 'transportes', 'mobilidade urbana', 'metrô']) {
    expect(names(query), query).toEqual(expect.arrayContaining(['Cittamobi', 'CicloMapa', 'COR Rio']));
    expect(subjects(query), query).toContain('getting-around');
  }
  expect(names('fake news')).toContain('Boatos.org');
  expect(names('proteção ambiental')).toContain('MapBiomas Alerta');
  expect(names('violência doméstica')).toContain('PenhaS');
});

test('a hint about several things does not bring unrelated projects', () => {
  expect(names('queimadas')).toContain('AmaView');
  expect(names('queimadas')).not.toContain('Chega de Fiu Fiu');
  expect(names('dengue')[0]).toBe('InfoDengue');
  expect(names('dengue')).not.toContain('PraiaLimpa.net');
});

test('accents, capitals, plurals and gender do not matter', () => {
  for (const [one, other] of [['eleição', 'ELEICOES'], ['ônibus', 'onibus'], ['deputado', 'deputadas'], ['vereador', 'vereadores'], ['animal', 'animais'], ['lei', 'leis']] as const) {
    expect(names(one).length, one).toBeGreaterThan(0);
    expect(names(one).sort(), `${one} / ${other}`).toEqual(names(other).sort());
  }
});

test('a short word is not found inside others', () => {
  expect(names('rio')).toContain('COR Rio');
  expect(names('rio')).not.toContain('Tainacan'); // it has "próprio"-like words, never the word itself
  expect(names('rio').length).toBeLessThan(30);
});

test('the name comes first, then the projects that work', () => {
  expect(names('radar')[0]).toMatch(/^Radar/);
  expect(names('querido diario')[0]).toBe('Querido Diário');
  expect(names('praia limpa')[0]).toBe('PraiaLimpa.net');
  const order = ['active', 'outdated', 'unverified', 'inactive'];
  const found = search('transporte').projects.map(({ status }) => order.indexOf(status));
  expect(found).toEqual([...found].sort());
});

test('a typing mistake is corrected, and the correction is told', () => {
  for (const [typed, meant] of [['dengeu', 'dengue'], ['curtiba', 'curitiba'], ['tranporte', 'transporte'], ['eleisao', 'eleição']] as const) {
    expect(names(typed), typed).toEqual(names(meant));
    expect(search(typed).corrected, typed).toBeTruthy();
  }
  expect(search('dengue').corrected).toBeUndefined();
});

test('a place that is not on the map is not taken for a mistake', () => {
  expect(search('Palmas').corrected).toBeUndefined();
});

test('similar beginnings are not the same word', () => {
  expect(names('escola')).toContain('QEdu');
  expect(names('escola')).not.toContain('Para Quem Doar'); // "escolher"
  expect(names('Pará')).not.toContain('Curitiba 156'); // "Paraná"
});

test('common synonyms are found', () => {
  expect(names('cachorro perdido')).toEqual(expect.arrayContaining(['PataAchada', 'Local Patas']));
  expect(names('lixo')).toEqual(expect.arrayContaining(['Cataki', 'Rota da Reciclagem']));
  expect(names('como votou meu deputado')).toEqual(expect.arrayContaining(['Voto de Verdade', 'Como Votam']));
  expect(names('gay')).toContain('TODXS');
  expect(names('trans')).not.toContain('Portal da Transparência');
});

test('a place narrows a theme, and projects for the whole country also serve it', () => {
  expect(names('dengue Curitiba')).toContain('InfoDengue');
  expect(names('iluminação Curitiba')[0]).toBe('Curitiba 156');
  expect(names('Curitiba')).not.toContain('InfoDengue');
  expect(names('Pará')).toContain('Local Patas');
  expect(names('Pará').length).toBeLessThan(10); // not the preposition
  expect(names('MG')).toContain('Fiscaliza Minas');
});

test('without a project for every word, those with most of them are shown, and it says so', () => {
  const found = search('dengue Londrina');
  expect(found.projects[0]!.name).toBe('InfoDengue');
  expect(found.partial).toBe(true);
  expect(search('mapa de ciclovias').partial).toBe(false);
});

test('odd searches are safe', () => {
  for (const query of ['', '   ', '.*(', '<b>', '%', '🙂', 'xyzxyzxyz', 'a'.repeat(5000)]) expect(names(query), query.slice(0, 20)).toEqual([]);
  expect(names('de')).toEqual([]);
});
