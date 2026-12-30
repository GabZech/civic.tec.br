// Opens categories, filters and projects on the home page. The address always says what is open:
// /categorias/<category>/<subcategory>?lugar=…&formato=…&quem=…&inativas=1&mostrar=24, /busca?q=<words> with the same
// filters, or /ferramentas/<slug> over the list.
import { statusName } from '../data/categories.ts';
import { nearness, type Location } from '../lib/nearby.ts';
import { createSearch, type Found, type Searchable } from '../lib/search.ts';
import { pageTitle, searchTitle, WHOLE_CATEGORY } from '../lib/titles.ts';
import { playScene, reveal, stopMotion } from './motion.ts';

const PAGE_SIZE = 12;
const FEW = 4; // with fewer results, filters are no help
const MOST_SUBJECTS = 4;
const SEARCH_PATH = '/busca';
const find = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const findAll = <T extends HTMLElement>(selector: string) => [...document.querySelectorAll<T>(selector)];

const cards = findAll('.card');
const categories = findAll<HTMLAnchorElement>('.category');
const subcategories = findAll<HTMLAnchorElement>('.subcategory');
const selects = findAll<HTMLSelectElement>('.filters select');
const [placeSelect] = selects;
const withInactive = find<HTMLInputElement>('#with-inactive');
const clearButton = find('#clear');
const moreButton = find('#more');
const resultsTitle = find('#results-title');
const searchForm = find<HTMLFormElement>('.search');
const searchField = find<HTMLInputElement>('.search input');
const results = find('#results');
const panel = find<HTMLDialogElement>('#project');

// Format and maker keep their options as the server wrote them. Places are gathered from the projects.
const PLACE_KINDS = [['city:', 'Cidades'], ['state:', 'Estados'], ['region:', 'Regiões']] as const;
const allOptions = new Map(selects.map(select => [select, [...select.options]]));

let category: HTMLAnchorElement | undefined;
let subcategory: HTMLAnchorElement | undefined;
let query = ''; // a search and a category are never open together
let found: Found<SearchCard> | undefined;
let pool = cards; // what can be listed, in the order it is listed
let limit = PAGE_SIZE;
let listAddress: string | undefined; // what the list was last drawn from, while a project may be open over it
let wantedProject = ''; // the answer for a project closed in the meantime is ignored

const list = (card: HTMLElement, name: string) => card.dataset[name]!.split('|');
const valuesOf = (card: HTMLElement, select: HTMLSelectElement) => list(card, { place: 'places', format: 'formats', maker: 'maker' }[select.id]!);
const isActive = (card: HTMLElement) => card.dataset.status === 'active';
const isProject = (path: string) => path.startsWith('/ferramentas/');

/** Whether a card fits the subcategory and every filter in use, leaving one filter out if asked. */
const matches = (card: HTMLElement, except?: HTMLSelectElement) =>
  matchesAnyStatus(card, except) && (withInactive.checked || isActive(card));

const matchesAnyStatus = (card: HTMLElement, except?: HTMLSelectElement) =>
  (!category || list(card, 'categories').includes(category.dataset.category!))
  && (!subcategory || list(card, 'subcategories').includes(subcategory.dataset.subcategory!))
  && selects.every(select => select === except || !select.value || valuesOf(card, select).includes(select.value));

function placeOptions(found: Set<string>) {
  const groups = PLACE_KINDS.flatMap(([kind, label]) => {
    const names = [...found].filter(place => place.startsWith(kind)).map(place => place.slice(kind.length)).sort((a, b) => a.localeCompare(b, 'pt-BR'));
    if (!names.length) return [];
    const group = document.createElement('optgroup');
    group.label = label;
    group.append(...names.map(name => new Option(name, kind + name)));
    return [group];
  });
  return [new Option('Todos', ''), ...(found.has('br') ? [new Option('Todo o Brasil', 'br')] : []), ...groups];
}

/** Lists only the options that still lead to a project, given the subcategory and the other filters. */
function fillOptions(select: HTMLSelectElement) {
  const { value } = select;
  const found = new Set(pool.filter(card => matches(card, select)).flatMap(card => valuesOf(card, select)));
  select.replaceChildren(...(select === placeSelect
    ? placeOptions(found)
    : allOptions.get(select)!.filter(option => !option.value || found.has(option.value))));
  select.value = value;
  if (select.selectedIndex < 0) select.value = '';
}

function resetFilters() {
  for (const select of selects) select.value = '';
  withInactive.checked = Boolean(query); // a search looks everywhere, unless asked not to
}

/** The subcategory wins over the filters: those that would leave the list empty go back to "Todos", and without an active project it shows the others. */
function useFilters(wanted: string[], inactive: boolean) {
  resetFilters();
  withInactive.checked = inactive || !pool.some(card => matches(card));
  selects.forEach((select, index) => {
    fillOptions(select);
    select.value = wanted[index] ?? '';
    if (select.selectedIndex < 0) select.value = '';
  });
}

function draw() {
  const listed = pool.filter(card => matches(card));
  selects.forEach(fillOptions);
  const either = pool.filter(card => matchesAnyStatus(card));
  withInactive.disabled = !either.some(isActive) || either.every(isActive); // it would empty the list, or change nothing
  for (const card of cards) card.hidden = true;
  for (const card of listed.slice(0, limit)) card.hidden = false;
  for (const link of subcategories) {
    if (link === subcategory) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    link.querySelector('.count')!.firstChild!.textContent = String(cards.filter(card =>
      list(card, 'subcategories').includes(link.dataset.subcategory!) && (withInactive.checked || isActive(card))).length);
  }
  resultsTitle.textContent = query ? `Resultados para “${found!.corrected ?? query}”` : nameOf(subcategory) ?? WHOLE_CATEGORY;
  find('#total').textContent = String(listed.length);
  clearButton.hidden = !subcategory && (withInactive.checked === Boolean(query) || withInactive.disabled) && selects.every(select => !select.value);
  moreButton.hidden = listed.length <= limit;
}

interface SearchCard extends Searchable { card: HTMLElement }
const textOf = (card: HTMLElement, selector: string) => card.querySelector(selector)?.textContent ?? '';
let search: ((words: string) => Found<SearchCard>) | undefined;

/** The projects are read from their cards, and only when somebody searches. */
function searchFor(words: string) {
  search ??= createSearch(cards.map(card => ({
    card,
    name: textOf(card, 'h3'),
    summary: textOf(card, ':scope > p'),
    why_it_matters: card.dataset.why!,
    maker: textOf(card, '.maker'),
    place: textOf(card, '.chips li'),
    places: list(card, 'places'),
    format: card.dataset.format!,
    subcategories: list(card, 'subcategories'),
    status: card.dataset.status!,
  })));
  return search(words);
}

function usePool(next: HTMLElement[]) {
  pool = next;
  find('.cards').append(...next);
}

/** What the search understood, and the subjects it is about. */
function drawFound() {
  const note = find('#note');
  note.textContent = !found ? ''
    : !found.projects.length ? 'Nenhuma ferramenta encontrada. Tente uma palavra mais geral, como “saúde” ou “eleições”, ou escolha uma categoria acima.'
    : found.partial ? 'Nenhuma ferramenta combina com todas as palavras. Estas são as mais próximas.'
    : found.corrected ? `Você escreveu “${query}”.` : '';
  note.hidden = !note.textContent;

  const links = (found?.subjects ?? []).slice(0, MOST_SUBJECTS).map(({ id }) => {
    const subject = subcategories.find(link => link.dataset.subcategory === id)!;
    const link = document.createElement('a');
    link.href = subject.pathname;
    link.textContent = nameOf(subject)!;
    link.dataset.category = subject.closest<HTMLElement>('.subcategories')!.dataset.category;
    onPlainClick(link, () => goTo(link.pathname));
    const item = document.createElement('li');
    item.append(link);
    return item;
  });
  find('#found-subjects ul').replaceChildren(...links);
  find('#found-subjects').hidden = !links.length;
  find('#found-projects').hidden = !found?.projects.length;

  results.classList.toggle('searching', Boolean(query));
  // Moved instead of only shown elsewhere, so that the keyboard and screen readers follow the same order.
  if (query) results.prepend(find('.results-header'));
  else find('.filters').after(find('.results-header'));
}

/** Brings the nearest projects to the front of each status. Without a location, the order stays as it came. */
async function sortByNearness() {
  const here = await fetch('/perto.json').then(answer => answer.ok ? answer.json() as Promise<Location | null> : null).catch(() => null);
  if (!here) return;
  const statuses = Object.keys(statusName);
  const rank = new Map(cards.map(card => [card, statuses.indexOf(card.dataset.status!) * 10 + nearness(list(card, 'places'), here)]));
  cards.sort((a, b) => rank.get(a)! - rank.get(b)!);
  if (query) return; // the results have an order of their own
  usePool(cards);
  if (category) draw();
}

const nameOf = (link?: HTMLAnchorElement) => link?.querySelector('.name, strong')!.textContent;
const setTitle = () => { document.title = query ? searchTitle(query) : pageTitle(nameOf(category), nameOf(subcategory)); };

function saveToAddress() {
  const state = new URLSearchParams(query && { q: query });
  for (const select of selects) if (select.value) state.set(select.name, select.value);
  if (withInactive.checked !== Boolean(query)) state.set(withInactive.name, query ? '0' : '1');
  if (limit > PAGE_SIZE) state.set('mostrar', String(limit));
  const search = state.toString().replaceAll('%3A', ':');
  listAddress = (query ? SEARCH_PATH : (subcategory ?? category!).pathname) + (search && `?${search}`);
  history.replaceState(history.state, '', listAddress);
  setTitle();
}

const visibleCards = () => cards.filter(card => !card.hidden);

function update() {
  stopMotion();
  limit = PAGE_SIZE;
  draw();
  saveToAddress();
  reveal(visibleCards());
}

/** Draws what the address asks for. */
function openFromAddress() {
  const { pathname, search } = location;
  stopMotion();
  if (isProject(pathname)) { void showProject(pathname); return; }
  closePanel();
  if (pathname + search === listAddress) { setTitle(); return; } // the list behind the panel stays as it is
  const isFirst = listAddress === undefined;
  const previous = category;
  const previousQuery = query;
  drawFromAddress();
  if (isFirst && scrollY) return;
  if (category && category !== previous) find('#categories').scrollIntoView();
  if (query && query !== previousQuery) searchForm.scrollIntoView();
}

function drawFromAddress() {
  const { pathname, search } = location;
  const state = new URLSearchParams(search);
  listAddress = pathname + search;
  const previous = category;
  category = categories.find(link => `${pathname}/`.startsWith(`${link.pathname}/`));
  subcategory = subcategories.find(link => link.pathname === pathname);
  query = pathname.replace(/\/$/, '') === SEARCH_PATH ? tidy(state.get('q') ?? '') : '';
  found = query ? searchFor(query) : undefined;
  usePool(found ? found.projects.map(({ card }) => card) : cards);
  searchField.value = query;
  setTitle();
  drawFound();

  find('.home').classList.toggle('open', Boolean(category));
  for (const link of categories) link.parentElement!.hidden = Boolean(category) && link !== category;
  for (const group of findAll('.subcategories')) group.hidden = group.dataset.category !== category?.dataset.category;
  find('.back').hidden = !category;
  results.hidden = !category && !query;
  searchForm.hidden = Boolean(category);

  if (category || query) {
    const chosen = subcategory;
    subcategory = undefined;
    resetFilters();
    withInactive.checked = true; // so that a filter only the others need is there when they are included
    for (const select of selects) {
      fillOptions(select);
      select.parentElement!.hidden = select.options.length < 3; // it would not narrow anything
    }
    subcategory = chosen;
    const few = Boolean(query) && pool.length < FEW;
    useFilters(selects.map(select => few ? '' : state.get(select.name) ?? ''), query ? few || state.get(withInactive.name) !== '0' : state.get(withInactive.name) === '1');
    limit = Math.max(PAGE_SIZE, Number(state.get('mostrar')) || 0);
    draw();
    find('.filters').hidden = few;
  } else {
    previous?.focus({ preventScroll: true });
  }
}

const tidy = (words: string) => words.trim().replace(/\s+/g, ' ').slice(0, 200);

function goTo(address: string) {
  history.pushState({ fromList: true }, '', address);
  openFromAddress();
}

/** What stays above the categories. */
const surroundings = findAll('.header, .intro, .map');

/** The other categories leave, the chosen one grows into a title while the page scrolls to it, and what it holds appears. */
function openCategory(link: HTMLAnchorElement) {
  if (link === category || link.pathname === location.pathname) return;
  history.pushState({ fromList: true }, '', link.pathname);
  void playScene({
    leaving: [...categories.filter(other => other !== link), searchForm, ...(query ? [results] : [])],
    moving: [...surroundings, ...link.children],
    change: drawFromAddress,
    arriving: () => [
      find('.back'), ...findAll(`.subcategories[data-category="${link.dataset.category}"] :is(.question, li)`),
      find('.filters'), find('.results-header'), ...visibleCards().slice(0, 4),
    ],
    scrollTo: find('#categories'),
    leave: 300, move: 700, step: 45,
  });
}

function closeCategory() {
  const link = category!;
  history.pushState({ fromList: true }, '', '/');
  void playScene({
    leaving: [find('.back'), ...findAll('.subcategories:not([hidden])'), find('#results')],
    moving: [...surroundings, ...link.children],
    frame: link,
    change: drawFromAddress,
    arriving: () => [...categories.filter(other => other !== link), find('.search')],
    leave: 200, move: 450, step: 25,
  });
}

/** The panel shows the project's own page, which also works alone. */
async function showProject(path: string) {
  wantedProject = path;
  const page = await fetch(path).then(answer => answer.ok ? answer.text() : '').catch(() => '');
  if (wantedProject !== path) return;
  const content = new DOMParser().parseFromString(page, 'text/html');
  const project = content.querySelector('main.project');
  if (!project) { location.reload(); return; }
  project.querySelector('.back')?.remove();
  find('#project-content').replaceChildren(...project.children);
  document.title = content.title;
  if (!panel.open) panel.showModal();
  find('#project-content').scrollTop = 0;
}

function closePanel() {
  wantedProject = '';
  if (panel.open) panel.close();
}

/** A click that asks for a new tab or window is left to the browser. */
function onPlainClick(link: HTMLAnchorElement, action: () => void) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    action();
  });
}

for (const link of categories) onPlainClick(link, () => openCategory(link));
onPlainClick(find<HTMLAnchorElement>('.back'), closeCategory);
for (const link of subcategories) {
  onPlainClick(link, () => {
    const wanted = selects.map(select => select.value);
    const inactive = withInactive.checked;
    subcategory = link === subcategory ? undefined : link; // the chosen one leads back to the whole category
    useFilters(wanted, inactive);
    update();
  });
}
for (const link of findAll<HTMLAnchorElement>('.card a')) onPlainClick(link, () => goTo(link.pathname));
for (const control of [...selects, withInactive]) control.addEventListener('change', update);

clearButton.addEventListener('click', () => {
  subcategory = undefined;
  useFilters([], Boolean(query));
  update();
  resultsTitle.focus(); // the button is gone
});

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  const words = tidy(searchField.value);
  if (words === query) { if (!words) searchField.focus(); return; }
  if (!words) { goTo('/'); searchField.focus(); return; }
  goTo(`${SEARCH_PATH}?${new URLSearchParams({ q: words })}`);
  reveal(visibleCards());
  resultsTitle.focus({ preventScroll: true }); // read out, and the phone puts its keyboard away
});

moreButton.addEventListener('click', () => {
  const shown = visibleCards();
  const next = pool.filter(card => matches(card))[limit]!;
  limit += PAGE_SIZE;
  draw();
  saveToAddress();
  next.querySelector('a')!.focus({ preventScroll: true });
  reveal(visibleCards().filter(card => !shown.includes(card)));
});

panel.querySelector('.close')!.addEventListener('click', () => panel.close());
panel.addEventListener('click', event => { if (event.target === panel) panel.close(); }); // only its backdrop: the content covers the rest
// Any way of closing also takes the project out of the address.
panel.addEventListener('close', () => { if (isProject(location.pathname)) history.back(); });

addEventListener('popstate', openFromAddress);
openFromAddress();
void sortByNearness();
