import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { MAINTAINER, SECRET } from '../../playwright.config.ts';
import { createSession } from '../../src/lib/session.ts';

const CLOSED = 'http://localhost:4402';
const login = (context: BrowserContext, userId = MAINTAINER, secret = SECRET) =>
  context.addCookies([{ name: 'session', value: createSession(userId, secret), domain: 'localhost', path: '/' }]);

test.describe('open to the public', () => {
  test('a visitor goes from the home page to a project that came from the database', async ({ page }) => {
    const problems: string[] = [];
    page.on('console', message => { if (message.type() === 'error') problems.push(message.text()); });
    page.on('pageerror', error => problems.push(error.message));
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Encontre ferramentas que te ajudam a');
    await expect(page.locator('.category')).toHaveCount(8);
    // The license asks a site to offer its source code to whoever uses it.
    await expect(page.getByRole('link', { name: 'Ver o código aberto' })).toHaveAttribute('href', /github\.com/);
    await page.getByRole('link', { name: 'Acompanhar política e governo' }).click();
    await page.getByRole('link', { name: 'O que acontece na minha cidade' }).click();
    await page.getByRole('link', { name: 'Querido Diário' }).click();
    await expect(page.getByRole('dialog', { name: 'Querido Diário' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Abrir o site' })).toHaveAttribute('href', 'https://queridodiario.org.br/');
    expect(problems).toEqual([]);
  });

  test('themes are not shown', async ({ page, request }) => {
    await page.goto('/categorias/acompanhar-politica-e-governo/o-que-acontece-na-minha-cidade');
    const card = page.locator('.card', { hasText: 'Querido Diário' });
    await expect(card.locator('.chips li')).toHaveText(['Todo o Brasil', 'Ativa']);
    await page.goto('/ferramentas/querido-diario');
    await expect(page.locator('dt')).toHaveText(['Quem fez', 'Onde', 'Categoria', 'Formato', 'Último sinal de atividade']);
    const { ferramentas } = await (await request.get('/ferramentas.json')).json();
    expect(ferramentas[0]).not.toHaveProperty('tema');
  });

  const cards = (page: Page) => page.locator('.card:visible');

  test('a category opens on the home page, and its subcategories narrow the list', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => { document.body.dataset.samePage = 'yes'; });
    await expect(cards(page)).toHaveCount(0);
    await page.getByRole('link', { name: 'Escolher em quem votar' }).click();
    await expect(page.locator('.category:visible')).toHaveText(['Escolher em quem votar']);
    await expect(page).toHaveTitle('Escolher em quem votar: civic.tec.br');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Encontre ferramentas');
    await expect(page.locator('.subcategory:visible strong')).toHaveText([
      'Quem são os candidatos', 'Que candidato pensa como eu', 'Quem financia cada candidato',
      'O que já fez quem tenta se reeleger', 'Como funciona a eleição',
    ]);
    await expect(page.locator('#total')).toHaveText('5');
    await expect(cards(page)).toHaveCount(5);
    await expect(page.getByRole('button', { name: 'Mostrar mais' })).toBeHidden();
    await expect(page.getByRole('button', { name: 'Remover filtros' })).toBeHidden();

    await page.getByRole('link', { name: 'Que candidato pensa como eu' }).click();
    await expect(page.locator('.card:visible h3')).toHaveText(['Politicando']);
    await page.getByLabel('Incluir as que não estão ativas').check();
    // Active, then outdated, then inactive.
    await expect(page.locator('.card:visible h3')).toHaveText(['Politicando', 'MeRepresenta', 'TemMeuVoto']);
    await expect(page.locator('.subcategory[aria-current]')).toContainText('Que candidato pensa como eu');
    await page.getByRole('button', { name: 'Remover filtros' }).click();
    await expect(page.locator('#total')).toHaveText('5');
    await page.goBack();
    await expect(page.locator('.category:visible')).toHaveCount(8);
    await expect(cards(page)).toHaveCount(0);
    await page.goForward();
    await page.getByRole('link', { name: 'Ver todas as categorias' }).click();
    await expect(page.locator('.category:visible')).toHaveCount(8);
    await expect(page).toHaveURL('/');
    expect(await page.evaluate(() => document.body.dataset.samePage)).toBe('yes');
  });

  test('the category colour marks its question and the chosen subcategory', async ({ page }) => {
    await page.goto('/categorias/participar-de-decisoes/apoiar-ou-criar-uma-campanha');
    await expect(page.locator('.subcategory[aria-current]')).toHaveCSS('background-color', 'rgb(232, 101, 10)');
    await expect(page.locator('.question:visible')).toHaveCSS('color', 'rgb(232, 101, 10)');
    // The words turn white in every category, by the maintainer's choice.
    await page.goto('/');
    for (const category of await page.locator('.category').all()) {
      await category.click();
      const first = page.locator('.subcategory:visible').first();
      await first.click();
      await expect(first).toHaveCSS('color', 'rgb(255, 255, 255)');
      await page.getByRole('link', { name: 'Ver todas as categorias' }).click();
    }
  });

  test('a long list shows twelve projects at a time', async ({ page }) => {
    await page.goto('/categorias/conhecer-e-monitorar-sua-regiao?inativas=1');
    await expect(page.locator('#total')).toHaveText('26');
    const total = Number(await page.locator('#total').textContent());
    expect(total).toBeGreaterThan(24);
    await expect(cards(page)).toHaveCount(12);
    await page.getByRole('button', { name: 'Mostrar mais' }).click();
    await expect(cards(page)).toHaveCount(24);
    await page.getByRole('button', { name: 'Mostrar mais' }).click();
    await expect(cards(page)).toHaveCount(total);
    await expect(page.getByRole('button', { name: 'Mostrar mais' })).toBeHidden();
  });

  test('filters narrow the list, stay in the address and never lead to nothing', async ({ page }) => {
    await page.goto('/categorias/entender-direitos-e-buscar-ajuda');
    const total = page.locator('#total');
    const all = await total.textContent();
    const place = page.getByLabel('Lugar');
    await expect(place.locator('option').first()).toHaveText('Todos');
    await place.selectOption('Curitiba');
    await expect(page.locator('.card:visible h3')).toHaveText(['Curitiba 156']);
    await expect(page.getByLabel('Formato').locator('option')).toHaveText(['Todos', 'Aplicativo']);
    await page.reload();
    await expect(page.locator('.card:visible h3')).toHaveText(['Curitiba 156']);
    await expect(place).toHaveValue('city:Curitiba');
    // The subcategory wins: a filter that would leave it empty goes back to "Todos".
    await page.getByRole('link', { name: 'Buscar ajuda contra a violência' }).click();
    await expect(place).toHaveValue('');
    await expect(cards(page).first()).toBeVisible();
    await page.getByRole('button', { name: 'Remover filtros' }).click();
    await expect(total).toHaveText(all!);
    await expect(page).toHaveURL('/categorias/entender-direitos-e-buscar-ajuda');
    await page.getByLabel('Incluir as que não estão ativas').check();
    expect(Number(await total.textContent())).toBeGreaterThan(Number(all));
    await page.getByLabel('Quem fez').selectOption('Poder público');
    await expect(page).toHaveURL('/categorias/entender-direitos-e-buscar-ajuda?quem=government&inativas=1');
  });

  test('only active projects are listed until the visitor asks for the others', async ({ page }) => {
    await page.goto('/categorias/entender-direitos-e-buscar-ajuda');
    const others = page.getByLabel('Incluir as que não estão ativas');
    const count = page.locator('.subcategory', { hasText: 'Saber quais são os meus direitos' }).locator('.count');
    await expect(others).not.toBeChecked();
    await expect(page.locator('#total')).toHaveText('10');
    await expect(page.locator('.card:visible .chips li:last-child')).toHaveText(Array(10).fill('Ativa'));
    await expect(count).toHaveText('1 ferramentas');
    await others.check();
    await expect(page.locator('#total')).toHaveText('17');
    await expect(count).toHaveText('5 ferramentas');
    await page.reload();
    await expect(others).toBeChecked();
    await expect(page.locator('#total')).toHaveText('17');

    // The button that undoes it stays under the title of the list.
    const box = async (selector: string) => (await page.locator(selector).boundingBox())!;
    const [title, button] = [await box('#results-title'), await box('#clear')];
    expect(button.y).toBeGreaterThanOrEqual(title.y + title.height - 1);
    expect(Math.abs(button.x - title.x)).toBeLessThan(2);
    await page.locator('#clear').click();
    await expect(others).not.toBeChecked();
    await expect(page.locator('#total')).toHaveText('10');
  });

  test('a project opens over the list, with an address of its own', async ({ page }) => {
    const list = '/categorias/escolher-em-quem-votar/que-candidato-pensa-como-eu?inativas=1';
    await page.goto(list);
    const panel = page.locator('#project');
    const open = async () => {
      await page.getByRole('link', { name: 'TemMeuVoto' }).click();
      await expect(panel.getByRole('heading', { name: 'TemMeuVoto' })).toBeVisible();
      await expect(page).toHaveURL('/ferramentas/temmeuvoto');
    };
    const isBack = async () => {
      await expect(panel).toBeHidden();
      await expect(page).toHaveURL(list);
      await expect(cards(page)).toHaveCount(3);
    };
    await open();
    await panel.getByRole('button', { name: 'Sugerir mudança' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'Fechar' }).last().click();
    await panel.getByRole('button', { name: 'Fechar' }).click();
    await isBack();
    await open();
    await page.keyboard.press('Escape');
    await isBack();
    await open();
    await page.mouse.click(2, 2);
    await isBack();
    await open();
    await page.goBack();
    await isBack();
    // Reloading gives the full page, and going back still finds the list.
    await open();
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('TemMeuVoto');
    await page.goBack();
    await isBack();
  });

  test('a project appears in both of its categories', async ({ page }) => {
    for (const list of ['contribuir-para-o-lugar-onde-vive/avisar-de-um-problema-na-rua', 'participar-de-decisoes/opinar-sobre-leis-e-planos-do-governo']) {
      await page.goto(`/categorias/${list}`);
      await expect(page.getByRole('link', { name: 'Colab', exact: true })).toBeVisible();
    }
  });

  test('a project page warns about what does not work', async ({ page }) => {
    await page.goto('/ferramentas/temmeuvoto');
    await expect(page.locator('.warning')).toContainText('A plataforma foi suspensa em 30 de setembro de 2026');
    await page.goto('/ferramentas/votenaweb');
    await expect(page.locator('.warning')).toHaveText('A plataforma saiu do ar. No endereço dela funciona hoje um blog de notícias sem relação com a original. (Última checagem: 28/12/2026)');
    await expect(page.getByRole('link', { name: 'Abrir o site' })).toHaveCount(0);
    await page.goto('/ferramentas/cidadera');
    await expect(page.locator('.chips')).toContainText('Inativa');
    await expect(page.locator('.warning')).toContainText('O site saiu do ar');
    await expect(page.locator('main a[target=_blank]')).toHaveCount(0);
  });

  test('the brand and both buttons share one line, also on narrow phones', async ({ page }) => {
    await page.goto('/');
    for (const width of [320, 360, 375, 390, 412, 1280]) {
      await page.setViewportSize({ width, height: 700 });
      const boxes = await Promise.all(['.brand', '.header .nav-link', '.header .button', '.header'].map(part => page.locator(part).boundingBox()));
      const [brand, about, add, header] = boxes.map(box => ({ ...box!, middle: box!.y + box!.height / 2, end: box!.x + box!.width }));
      expect(Math.abs(brand!.middle - add!.middle), `at ${width}`).toBeLessThan(2);
      expect(Math.abs(about!.middle - add!.middle), `at ${width}`).toBeLessThan(2);
      expect(brand!.end).toBeLessThanOrEqual(about!.x);
      expect(about!.end).toBeLessThanOrEqual(add!.x);
      expect(header!.end - add!.end).toBeLessThan(26); // only its padding
      expect(header!.end - add!.end, `at ${width}`).toBeGreaterThan(11);
    }
  });

  test('nothing is wider than the screen', async ({ page }) => {
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ['/', '/categorias/preservar-cultura-e-historia', '/categorias/entender-direitos-e-buscar-ajuda', '/ferramentas/pegabot', '/entrar']) {
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} at ${width}`).toBeLessThanOrEqual(0);
      }
    }
  });

  test('unbuilt parts say so', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Adicionar ferramenta' }).click();
    await expect(page.getByRole('dialog')).toContainText('ainda não foi construída');
  });

  const searchFor = async (page: Page, words: string) => {
    await page.getByRole('searchbox').fill(words);
    await page.getByRole('searchbox').press('Enter');
  };

  test('a search shows its results below the field, and the categories stay', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => { document.body.dataset.samePage = 'yes'; });
    await searchFor(page, 'transporte');
    await expect(page).toHaveURL('/busca?q=transporte');
    await expect(page).toHaveTitle('Busca por “transporte”: civic.tec.br');
    await expect(page.locator('.category:visible')).toHaveCount(8);
    await expect(page.getByRole('heading', { name: 'Resultados para “transporte”' })).toBeFocused();
    await expect(page.locator('.card:visible h3')).toHaveText(['CicloMapa', 'Cittamobi', 'COR Rio']);
    await expect(page.locator('.filters')).toBeHidden();
    const top = async (selector: string) => (await page.locator(selector).boundingBox())!.y;
    expect(await top('.search')).toBeGreaterThan(await top('#categories'));
    expect(await top('#results')).toBeGreaterThan(await top('.search'));
    expect(await top('.search')).toBeLessThan(200); // the page went to it

    await page.getByRole('link', { name: 'COR Rio' }).click();
    await expect(page.getByRole('dialog', { name: 'COR Rio' })).toBeVisible();
    await page.goBack();
    await expect(cards(page)).toHaveCount(3);
    await page.getByRole('navigation', { name: 'Assuntos relacionados' }).getByRole('link', { name: 'Como me locomover' }).click();
    await expect(page).toHaveURL('/categorias/conhecer-e-monitorar-sua-regiao/como-me-locomover');
    await expect(page.locator('.search')).toBeHidden();
    await expect(page.locator('#found-subjects')).toBeHidden();
    await expect(page.getByText('Ferramentas relacionadas')).toBeHidden();
    await expect(page.locator('#results-title')).toHaveText('Como me locomover');
    await page.goBack();
    await expect(page.getByRole('searchbox')).toHaveValue('transporte');
    await expect(cards(page)).toHaveCount(3);
    await page.goBack();
    await expect(page).toHaveURL('/');
    await expect(page.locator('#results')).toBeHidden();
    await expect(page.getByRole('searchbox')).toHaveValue('');
    expect(await page.evaluate(() => document.body.dataset.samePage)).toBe('yes');
  });

  test('a search has the same filters, and an address that brings it back', async ({ page }) => {
    await page.goto('/busca?q=gastos');
    const others = page.getByLabel('Incluir as que não estão ativas');
    const total = page.locator('#total');
    await expect(total).toHaveText('12');
    await expect(others).toBeChecked(); // a search looks everywhere
    const order = await page.locator('#results > :visible').evaluateAll(parts => parts.map(part => part.id || part.className));
    expect(order.slice(0, 5)).toEqual(['results-header', 'found-subjects', 'filters', 'found-projects', 'cards']);
    await expect(page.getByRole('button', { name: 'Remover filtros' })).toBeHidden();
    await others.uncheck();
    await expect(total).toHaveText('8');
    await expect(page).toHaveURL('/busca?q=gastos&inativas=0');
    await page.reload();
    await expect(total).toHaveText('8');
    await page.getByRole('button', { name: 'Remover filtros' }).click();
    await expect(total).toHaveText('12');
    await expect(page).toHaveURL('/busca?q=gastos');
    await searchFor(page, 'eleições');
    await expect(cards(page)).toHaveCount(12);
    await page.getByRole('button', { name: 'Mostrar mais' }).click();
    await expect(cards(page)).toHaveCount(Number(await total.textContent()));

    // Opening a category from the results leaves nothing of the search behind.
    await page.getByRole('link', { name: 'Escolher em quem votar' }).click();
    await expect(page.locator('#results-title')).toHaveText('Tudo desta categoria');
    await expect(total).toHaveText('5');
    await expect(others).not.toBeChecked();
  });

  test('a search explains what it understood, and odd ones break nothing', async ({ page }) => {
    const problems: string[] = [];
    page.on('pageerror', error => problems.push(error.message));
    await page.goto('/');
    const note = page.locator('#note');
    await searchFor(page, 'tranporte');
    await expect(page.locator('#results-title')).toHaveText('Resultados para “transporte”');
    await expect(note).toHaveText('Você escreveu “tranporte”.');
    await searchFor(page, 'dengue Londrina');
    await expect(note).toContainText('todas as palavras');
    await searchFor(page, 'gay');
    await expect(cards(page)).toHaveCount(2); // both inactive
    await expect(note).toBeHidden();
    for (const words of ['<img src=qqq onerror=zzz()>', '%', 'x'.repeat(200)]) {
      await searchFor(page, words);
      await expect(note).toContainText('Nenhuma ferramenta encontrada');
      await expect(page.getByText('Ferramentas relacionadas')).toBeHidden();
      await expect(page.locator('#results-title img')).toHaveCount(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), words).toBe(true);
    }
    await searchFor(page, '   ');
    await expect(page).toHaveURL('/');
    await expect(page.locator('#results')).toBeHidden();
    await page.goto('/busca');
    await expect(page.locator('.category:visible')).toHaveCount(8);
    await expect(page.locator('#results')).toBeHidden();
    expect(problems).toEqual([]);
  });

  test('Google is told to ignore searches', async ({ request }) => {
    expect((await request.get('/busca?q=dengue')).headers()['x-robots-tag']).toBe('noindex');
    expect((await request.get('/')).headers()['x-robots-tag']).toBeUndefined();
  });

  test('the title starts at any word and keeps changing, also with less motion', async ({ page }) => {
    await page.clock.install();
    const word = page.locator('.verbs .shown');
    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
      await page.emulateMedia({ reducedMotion });
      await page.addInitScript(() => { Math.random = () => 0.99; });
      await page.goto('/');
      await expect(word).toHaveText('preservar');
      await expect(word).toHaveCSS('opacity', '1');
      await page.clock.runFor(3100);
      await expect(word).toHaveText('participar');
    }
    await expect(page.locator('h1 button')).toHaveCount(0);
  });

  test('a category opens step by step, and the way there can be interrupted', async ({ page }) => {
    await page.goto('/');
    const icon = page.locator('.category[data-category="voting"] .icon');
    const top = () => icon.evaluate(element => element.getBoundingClientRect().top);
    const start = await top();
    const question = page.locator('.question:visible');
    // Recorded inside the page at every frame, because from here a busy computer could miss the whole way.
    await icon.evaluate(element => {
      const way: number[] = [];
      Object.assign(window, { way });
      const record = () => { way.push(element.getBoundingClientRect().top); requestAnimationFrame(record); };
      record();
    });
    await page.getByRole('link', { name: 'Escolher em quem votar' }).click();
    await expect(question).toHaveCSS('opacity', '0');
    await expect.poll(top).toBeLessThan(80);
    const way = await page.evaluate(() => (window as unknown as { way: number[] }).way);
    expect(way.filter(position => position > 100 && position < start - 5).length).toBeGreaterThan(3); // it did not jump
    await expect(question).toHaveCSS('opacity', '1');

    await page.getByRole('link', { name: 'Ver todas as categorias' }).click();
    await expect(page.locator('.category:visible')).toHaveCount(8);
    await page.getByRole('link', { name: 'Participar de decisões' }).click();
    await page.goBack(); // before the others have left
    await page.waitForTimeout(600);
    await expect(page.locator('.category:visible')).toHaveCount(8);
    await expect(page.locator('.category').first()).toHaveCSS('opacity', '1');
    await expect(page).toHaveURL('/');
  });

  test('with less motion, a category opens at once at its place', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.getByRole('link', { name: 'Escolher em quem votar' }).click();
    await page.locator('.question:visible').waitFor();
    expect(await page.locator('#categories').evaluate(section => Math.round(section.getBoundingClientRect().top))).toBe(12);
    expect(await page.evaluate(() => document.getAnimations().some(({ effect }) => (effect as KeyframeEffect).getKeyframes().some(frame => 'transform' in frame)))).toBe(false);
  });

  test('projects near the visitor come first, after the ones that work', async ({ browser }) => {
    const open = async (headers: Record<string, string>) => {
      const page = await (await browser.newContext({ extraHTTPHeaders: headers })).newPage();
      await page.goto('http://localhost:4401/categorias/contribuir-para-o-lugar-onde-vive');
      return page;
    };
    const order = (page: Page) => page.locator('.card').evaluateAll(all => all.map(card => ({ status: (card as HTMLElement).dataset.status!, places: (card as HTMLElement).dataset.places! })));
    const far = await open({});

    const near = await open({ 'x-vercel-ip-country': 'BR', 'x-vercel-ip-country-region': 'PA', 'x-vercel-ip-city': 'Bel%C3%A9m' });
    await expect(near.locator('.card:visible').first()).toHaveAttribute('data-places', /state:Pará/);
    const cards = await order(near);
    const statuses = ['active', 'outdated', 'unverified', 'inactive'];
    expect(cards.map(card => statuses.indexOf(card.status))).toEqual(cards.map(card => statuses.indexOf(card.status)).sort());
    expect(cards).toHaveLength((await order(far)).length);
    await expect(near.getByText('perto de você')).toHaveCount(0); // the order is not announced
  });

  test('a location is never kept for another visitor', async ({ request }) => {
    const answer = await request.get('/perto.json', { headers: { 'x-vercel-ip-country': 'BR', 'x-vercel-ip-country-region': 'BA', 'x-vercel-ip-city': 'Salvador' } });
    expect(await answer.json()).toEqual({ city: 'Salvador', state: 'Bahia' });
    expect(answer.headers()['cache-control']).toBe('private, no-store');
    expect(answer.headers()['vercel-cdn-cache-control']).toBeUndefined();
    expect(await (await request.get('/perto.json')).json()).toBeNull();
  });

  test('an outdated project says what stopped, and still leads to its site', async ({ page }) => {
    await page.goto('/ferramentas/meu-municipio');
    await expect(page.locator('.chips')).toContainText('Desatualizada');
    await expect(page.locator('main')).toContainText('Os dados param em 2021.');
    await expect(page.getByRole('link', { name: /Abrir o site/ })).toBeVisible();
  });

  test('agents read the same projects', async ({ request }) => {
    const { ferramentas } = await (await request.get('/ferramentas.json')).json();
    expect(ferramentas).toHaveLength(121);
    const find = (name: string) => ferramentas.find((project: { nome: string }) => project.nome === name);
    expect(find('Colab')).toMatchObject({
      pagina: 'http://localhost:4401/ferramentas/colab',
      site: 'https://www.colab.com.br/sou-cidadao/',
      categoria: 'Contribuir para o lugar onde vive',
      segunda_categoria: 'Participar de decisões',
      subcategorias: ['Opinar sobre leis e planos do governo', 'Avisar de um problema na rua'],
    });
    // An address that no longer leads to the project is not passed on.
    expect(ferramentas.find((project: { pagina: string }) => project.pagina.endsWith('/votenaweb'))).toMatchObject({ site: null });
    expect(find('Cidadera')).toMatchObject({ segunda_categoria: null });
  });

  test('an unknown address is a 404', async ({ page }) => {
    for (const path of ['/ferramentas/nada', '/categorias/nada', '/categorias/escolher-em-quem-votar/nada', '/categorias/escolher-em-quem-votar/quem-sao-os-candidatos/nada', '/nada']) {
      expect((await page.goto(path))!.status()).toBe(404);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
    }
  });

  test('security headers are present', async ({ request }) => {
    const headers = (await request.get('/')).headers();
    expect(headers['content-security-policy']).toContain("default-src 'self'");
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-robots-tag']).toBeUndefined();
  });

  test('Vercel keeps a copy of public pages, and of nothing else', async ({ request }) => {
    const copy = async (path: string) => (await request.get(path, { maxRedirects: 0 })).headers()['vercel-cdn-cache-control'];
    for (const path of ['/', '/categorias/participar-de-decisoes', '/ferramentas/colab', '/ferramentas/nada', '/ferramentas.json']) expect(await copy(path), path).toBe('max-age=86400');
    for (const path of ['/entrar', '/saude', '/revisao', `${CLOSED}/`, `${CLOSED}/ferramentas.json`]) expect(await copy(path), path).toBeUndefined();
  });

  test('the review area opens only for the maintainer', async ({ page, context }) => {
    await page.goto('/revisao');
    await expect(page).toHaveURL('/entrar?para=%2Frevisao');
    await login(context, '2');
    await page.goto('/revisao');
    await expect(page).toHaveURL('/entrar?para=%2Frevisao');
    await login(context, MAINTAINER, 'x'.repeat(32));
    await page.goto('/revisao');
    await expect(page).toHaveURL('/entrar?para=%2Frevisao');
    await login(context);
    await page.goto('/revisao');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Revisão');
    await page.getByRole('button', { name: 'Sair' }).click();
    await page.goto('/revisao');
    await expect(page).toHaveURL('/entrar?para=%2Frevisao');
  });

  test('login goes to GitHub, and an answer nobody asked for is refused', async ({ request }) => {
    const start = await request.post('/entrar/github', { form: { para: '/revisao' }, headers: { origin: 'http://localhost:4401' }, maxRedirects: 0 });
    expect(start.status()).toBe(303);
    expect(start.headers().location).toContain('https://github.com/login/oauth/authorize?client_id=test-client');
    const forged = await request.get('/entrar/retorno?code=x&state=forged', { maxRedirects: 0 });
    expect(forged.headers().location).toBe('/entrar?erro=falha');
  });

  test('a form sent from another site is refused', async ({ request }) => {
    const answer = await request.post('/sair', { form: {}, headers: { origin: 'https://evil.example' }, maxRedirects: 0 });
    expect(answer.status()).toBe(403);
  });
});

test.describe('closed to the public', () => {
  test('a visitor sees only the login page, and Google is told to ignore it', async ({ page, request }) => {
    await page.goto(`${CLOSED}/ferramentas/colab`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('O mapa ainda não abriu');
    const json = await request.get(`${CLOSED}/ferramentas.json`);
    expect(json.status()).toBe(401);
    expect(json.headers()['x-robots-tag']).toBe('noindex');
    expect(await (await request.get(`${CLOSED}/saude`)).text()).toBe('ok');
  });

  test('the maintainer sees everything', async ({ page, context }) => {
    await login(context);
    const answer = (await page.goto(`${CLOSED}/ferramentas/colab`))!;
    expect(answer.headers()['vercel-cdn-cache-control']).toBeUndefined();
    expect(answer.headers()['cache-control']).toBe('private, no-store');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Colab');
  });
});
