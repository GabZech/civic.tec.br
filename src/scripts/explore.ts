// Opens categories, filters and projects on the home page. The address always says what is open:
// /categorias/<category>/<subcategory>?lugar=…&formato=…&quem=…&inativas=1&mostrar=24, or /ferramentas/<slug> over the list.
import { statusName } from '../data/categories.ts';
import { nearness, type Location } from '../lib/nearby.ts';
import { pageTitle, WHOLE_CATEGORY } from '../lib/titles.ts';
import { playScene, reveal, stopMotion } from './motion.ts';

const PAGE_SIZE = 12;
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
const panel = find<HTMLDialogElement>('#project');

// Format and maker keep their options as the server wrote them. Places are gathered from the projects.
const PLACE_KINDS = [['city:', 'Cidades'], ['state:', 'Estados'], ['region:', 'Regiões']] as const;
const allOptions = new Map(selects.map(select => [select, [...select.options]]));

let category: HTMLAnchorElement | undefined;
let subcategory: HTMLAnchorElement | undefined;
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
  list(card, 'categories').includes(category!.dataset.category!)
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
  const found = new Set(cards.filter(card => matches(card, select)).flatMap(card => valuesOf(card, select)));
  select.replaceChildren(...(select === placeSelect
    ? placeOptions(found)
    : allOptions.get(select)!.filter(option => !option.value || found.has(option.value))));
  select.value = value;
  if (select.selectedIndex < 0) select.value = '';
}

function resetFilters() {
  for (const select of selects) select.value = '';
  withInactive.checked = false;
}

/** The subcategory wins over the filters: those that would leave the list empty go back to "Todos", and without an active project it shows the others. */
function useFilters(wanted: string[], inactive: boolean) {
  resetFilters();
  withInactive.checked = inactive || !cards.some(card => matches(card));
  selects.forEach((select, index) => {
    fillOptions(select);
    select.value = wanted[index] ?? '';
    if (select.selectedIndex < 0) select.value = '';
  });
}

function draw() {
  const found = cards.filter(card => matches(card));
  selects.forEach(fillOptions);
  const either = cards.filter(card => matchesAnyStatus(card));
  withInactive.disabled = !either.some(isActive) || either.every(isActive); // it would empty the list, or change nothing
  for (const card of cards) card.hidden = true;
  for (const card of found.slice(0, limit)) card.hidden = false;
  for (const link of subcategories) {
    if (link === subcategory) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    link.querySelector('.count')!.firstChild!.textContent = String(cards.filter(card =>
      list(card, 'subcategories').includes(link.dataset.subcategory!) && (withInactive.checked || isActive(card))).length);
  }
  resultsTitle.textContent = nameOf(subcategory) ?? WHOLE_CATEGORY;
  find('#total').textContent = String(found.length);
  clearButton.hidden = !subcategory && !withInactive.checked && selects.every(select => !select.value);
  moreButton.hidden = found.length <= limit;
}

/** Brings the nearest projects to the front of each status. Without a location, the order stays as it came. */
async function sortByNearness() {
  const here = await fetch('/perto.json').then(answer => answer.ok ? answer.json() as Promise<Location | null> : null).catch(() => null);
  if (!here) return;
  const statuses = Object.keys(statusName);
  const rank = new Map(cards.map(card => [card, statuses.indexOf(card.dataset.status!) * 10 + nearness(list(card, 'places'), here)]));
  cards.sort((a, b) => rank.get(a)! - rank.get(b)!);
  find('.cards').append(...cards);
  if (category) draw();
}

const nameOf = (link?: HTMLAnchorElement) => link?.querySelector('.name, strong')!.textContent;
const setTitle = () => { document.title = pageTitle(nameOf(category), nameOf(subcategory)); };

function saveToAddress() {
  const state = new URLSearchParams();
  for (const select of selects) if (select.value) state.set(select.name, select.value);
  if (withInactive.checked) state.set(withInactive.name, '1');
  if (limit > PAGE_SIZE) state.set('mostrar', String(limit));
  const search = state.toString().replaceAll('%3A', ':');
  listAddress = (subcategory ?? category!).pathname + (search && `?${search}`);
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
  drawFromAddress();
  if (category && category !== previous && !(isFirst && scrollY)) find('#categories').scrollIntoView();
}

function drawFromAddress() {
  const { pathname, search } = location;
  listAddress = pathname + search;
  const previous = category;
  category = categories.find(link => `${pathname}/`.startsWith(`${link.pathname}/`));
  subcategory = subcategories.find(link => link.pathname === pathname);
  setTitle();

  find('.home').classList.toggle('open', Boolean(category));
  for (const link of categories) link.parentElement!.hidden = Boolean(category) && link !== category;
  for (const group of findAll('.subcategories')) group.hidden = group.dataset.category !== category?.dataset.category;
  find('.back').hidden = !category;
  find('#results').hidden = !category;
  find('.search').hidden = Boolean(category);

  if (category) {
    const state = new URLSearchParams(search);
    const chosen = subcategory;
    subcategory = undefined;
    resetFilters();
    withInactive.checked = true; // so that a filter only the others need is there when they are included
    for (const select of selects) {
      fillOptions(select);
      select.parentElement!.hidden = select.options.length < 3; // it would not narrow anything
    }
    subcategory = chosen;
    useFilters(selects.map(select => state.get(select.name) ?? ''), state.get(withInactive.name) === '1');
    limit = Math.max(PAGE_SIZE, Number(state.get('mostrar')) || 0);
    draw();
    find('.filters').hidden = false;
  } else {
    previous?.focus({ preventScroll: true });
  }
}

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
    leaving: [...categories.filter(other => other !== link), find('.search')],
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
  useFilters([], false);
  update();
  resultsTitle.focus(); // the button is gone
});

moreButton.addEventListener('click', () => {
  const shown = visibleCards();
  const next = cards.filter(card => matches(card))[limit]!;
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
