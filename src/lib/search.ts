/** Finds projects by words, in the browser and at no cost: no model and no outside service. */
import { categories, statusName, type Subcategory } from '../data/categories.ts';
import { plain, STATES } from './nearby.ts';

export interface Searchable {
  name: string;
  summary: string;
  why_it_matters: string;
  maker: string;
  place: string;
  places: string[];
  format: string;
  subcategories: string[];
  status: string;
}

export interface Found<Item> {
  projects: Item[];
  subjects: Subcategory[];
  /** What was searched instead, when a word seemed mistyped. */
  corrected?: string;
  /** No project has every word: these have the most of them. */
  partial: boolean;
}

const MAX_WORDS = 8;
const WEIGHT = { name: 10, text: 5, subject: 4, why: 2, country: 1 };

// With their accents, so that "para" is dropped and "Pará" is not.
const IGNORED = new Set(('a o as os um uma uns umas de do da dos das em no na nos nas ao aos à às e ou que se com por para pra pelo pela sem sobre entre '
  + 'como qual quais onde quem quando meu minha meus minhas seu sua seus suas eu me é são ser ter tem há isso este esta mais muito não '
  + 'contra ferramenta ferramentas projeto projetos site sites aplicativo aplicativos app apps').split(' '));

const wordsOf = (text: string) => text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
const usefulWords = (text: string) => wordsOf(text).filter(word => !IGNORED.has(word));

/** The part shared by singular and plural, masculine and feminine: "eleição" and "eleições" both give "eleic". */
export function stem(word: string): string {
  let base = plain(word);
  if (base.length < 4) return base;
  if (base.length > 4) {
    base = base.replace(/(oes|aes|aos|ao)$/, '')
      .replace(/ais$/, 'al').replace(/([^l])eis$/, '$1el').replace(/ns$/, 'm').replace(/([rz])es$/, '$1');
  }
  base = base.replace(/([^su])s$/, '$1');
  return base.length > 4 ? base.replace(/[aeo]$/, '') : base;
}

// Different words for the same thing. The words of each subject are in data/categories.ts.
const SYNONYMS = [
  'voto votar vota votou votam votaram votação',
  'gasto gastar gastou gastam despesa',
  'denúncia denunciar', 'doação doar', 'reclamação reclamar', 'adoção adotar',
  'gay lésbica bissexual trans travesti lgbt lgbti lgbtqia queer homofobia transfobia',
  'mulher feminino feminismo',
  'lixo reciclagem reciclar reciclável entulho descarte',
  'animal bicho cachorro cão gato pet veterinário',
  'escola escolar educação ensino creche professor aluno',
  'saúde médico hospital posto upa sus doença',
  'emprego trabalho trabalhador desemprego',
  'moradia habitação casa aluguel',
  'bicicleta bike ciclovia ciclista ciclismo',
  'queimada incêndio fumaça',
  'desmatamento floresta',
  'enchente alagamento inundação chuva',
  'roubo assalto furto crime',
  'tiroteio tiro bala',
  'indígena índio',
  'perdido desaparecido sumido',
  'luz iluminação',
  'pesquisa pesquisar buscar busca',
  'vaquinha crowdfunding financiamento coletivo',
];

interface Text { words: Set<string>; stems: Set<string> }
const read = (text: string): Text => {
  const words = new Set(usefulWords(text).map(plain));
  return { words, stems: new Set([...words].map(stem)) };
};

interface Wanted { word: string; stem: string; synonyms: string[] }
const synonymStems = SYNONYMS.map(group => [...new Set(wordsOf(group).map(stem))]);
const want = (word: string): Wanted => {
  const own = stem(word);
  return { word: plain(word), stem: own, synonyms: synonymStems.filter(group => group.includes(own)).flat() };
};

/** The word itself is worth more than its beginning or a synonym. Short words, and those with synonyms, must be whole. */
function closeness({ words, stems }: Text, wanted: Wanted): number {
  if (stems.has(wanted.stem)) return 1;
  if (wanted.synonyms.some(other => stems.has(other))) return 0.5;
  return !wanted.synonyms.length && wanted.word.length >= 5 && [...words].some(other => other.startsWith(wanted.word)) ? 0.5 : 0;
}

/** How many letters to change, add, remove or swap to turn one word into the other. */
function distance(a: string, b: string): number {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i || j ? Math.max(i, j) : 0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1] ? 0 : 1;
      let least = Math.min(rows[i - 1]![j]! + 1, rows[i]![j - 1]! + 1, rows[i - 1]![j - 1]! + same);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) least = Math.min(least, rows[i - 2]![j - 2]! + 1);
      rows[i]![j] = least;
    }
  }
  return rows[a.length]![b.length]!;
}

const codeOf = new Map(Object.entries(STATES).map(([code, name]) => [name, code]));
/** "state:Bahia" is also found by "BA". */
const placeWords = (places: string[]) => places.filter(place => place !== 'br')
  .map(place => place.slice(place.indexOf(':') + 1)).flatMap(name => [name, codeOf.get(name) ?? '']).join(' ');

const allSubjects = categories.flatMap(({ subcategories }) => subcategories);
const statuses = Object.keys(statusName);

export function createSearch<Item extends Searchable>(projects: Item[]): (query: string) => Found<Item> {
  const wordsBySubject = new Map(allSubjects.map(({ id, search }) => [id, search]));
  const subjectEntries = allSubjects.map(subject => ({ subject, text: read(`${subject.name} ${subject.hint} ${subject.search}`) }));
  // A name like "PraiaLimpa" is also read as two words.
  const entries = projects.map(project => ({
    project,
    fields: [
      [WEIGHT.name, read(`${project.name} ${project.name.replace(/(\p{Ll})(\p{Lu})/gu, '$1 $2')}`)],
      [WEIGHT.text, read([project.summary, project.maker, project.format, project.place, placeWords(project.places)].join(' '))],
      [WEIGHT.subject, read(project.subcategories.map(id => wordsBySubject.get(id)).join(' '))],
      [WEIGHT.why, read(project.why_it_matters)],
    ] as [number, Text][],
  }));
  const placeStems = read([...Object.entries(STATES).flat(), placeWords(projects.flatMap(({ places }) => places))].join(' ')).stems;

  // Every word that leads somewhere, as it is written, to correct the ones that do not.
  const known = new Map<string, { written: string; times: number }>();
  for (const text of [
    ...projects.flatMap(item => [item.name, item.summary, item.why_it_matters, item.maker, item.place, item.format, placeWords(item.places)]),
    ...allSubjects.map(({ search }) => search), ...Object.values(STATES),
  ]) {
    for (const written of usefulWords(text)) {
      const entry = known.get(plain(written));
      if (entry) entry.times++;
      else known.set(plain(written), { written, times: 1 });
    }
  }
  const everything = read([...known.values()].map(({ written }) => written).join(' '));

  function correct(word: string): string {
    const typed = plain(word);
    if (typed.length < 5 || typed.length > 30 || closeness(everything, want(word))) return word;
    const allowed = typed.length < 8 ? 1 : 2;
    let best = { written: word, times: Infinity, changes: allowed + 1 };
    for (const [other, { written, times }] of known) {
      if (other[0] !== typed[0] || other.length < 5 || Math.abs(other.length - typed.length) > allowed) continue;
      const changes = distance(typed, other);
      if (changes < best.changes || (changes === best.changes && times > best.times)) best = { written, times, changes };
    }
    return best.written;
  }

  return query => {
    const typed = usefulWords(query.slice(0, 200)).slice(0, MAX_WORDS);
    const words = typed.map(correct);
    const corrected = words.some((word, index) => word !== typed[index]) ? words.join(' ') : undefined;
    const wanted = [...new Map(words.map(want).map(word => [word.stem, word])).values()];
    const aboutTheme = wanted.filter(({ stem }) => !placeStems.has(stem));

    const scored = entries.map(({ project, fields }) => {
      const points = new Map(wanted.map(word => [word, Math.max(...fields.map(([weight, text]) => weight * closeness(text, word)))]));
      // What serves the whole country also serves the place asked for, if it is about the theme.
      if (project.places.includes('br') && aboutTheme.length && aboutTheme.every(word => points.get(word))) {
        for (const word of wanted) if (!points.get(word)) points.set(word, WEIGHT.country);
      }
      return {
        project,
        matched: [...points.values()].filter(Boolean).length,
        named: wanted.every(word => closeness(fields[0]![1], word) === 1),
        score: [...points.values()].reduce((sum, value) => sum + value, 0),
      };
    });

    const most = Math.max(0, ...scored.map(({ matched }) => matched));
    const found = most ? scored.filter(({ matched }) => matched === most) : [];
    found.sort((a, b) => Number(b.named) - Number(a.named)
      || statuses.indexOf(a.project.status) - statuses.indexOf(b.project.status)
      || b.score - a.score || a.project.name.localeCompare(b.project.name, 'pt-BR'));

    const themeWords = aboutTheme.filter(word => closeness(everything, word));
    const used = new Set(found.flatMap(({ project }) => project.subcategories));
    return {
      projects: found.map(({ project }) => project),
      subjects: themeWords.length
        ? subjectEntries.filter(({ subject, text }) => used.has(subject.id) && themeWords.every(word => closeness(text, word))).map(({ subject }) => subject)
        : [],
      corrected,
      partial: found.length > 0 && most < wanted.length,
    };
  };
}
