import { expect, test, type BrowserContext } from '@playwright/test';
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
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Encontre projetos que te ajudam a');
    await expect(page.locator('.category')).toHaveCount(8);
    // The license asks a site to offer its source code to whoever uses it.
    await expect(page.getByRole('link', { name: 'Ver o código aberto' })).toHaveAttribute('href', /github\.com/);
    await page.getByRole('link', { name: 'Querido Diário' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Querido Diário' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Abrir o site' })).toHaveAttribute('href', 'https://queridodiario.org.br/');
    expect(problems).toEqual([]);
  });

  test('themes are not shown', async ({ page, request }) => {
    await page.goto('/');
    const card = page.locator('.card', { hasText: 'Querido Diário' });
    await expect(card.locator('.chips li')).toHaveText(['Todo o Brasil', 'Ativo']);
    await page.goto('/projetos/querido-diario');
    await expect(page.locator('dt')).toHaveText(['Quem fez', 'Onde', 'Categoria', 'Último sinal de atividade']);
    const { projetos } = await (await request.get('/projetos.json')).json();
    expect(projetos[0]).not.toHaveProperty('tema');
  });

  test('nothing is wider than the screen', async ({ page }) => {
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of ['/', '/projetos/pegabot', '/entrar']) {
        await page.goto(path);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${path} at ${width}`).toBeLessThanOrEqual(0);
      }
    }
  });

  test('unbuilt parts say so', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Participar de decisões' }).click();
    await expect(page.getByRole('dialog')).toContainText('ainda não foi construída');
    await page.getByRole('button', { name: 'Fechar' }).click();
    await page.getByRole('button', { name: 'Buscar' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('the title changes words, and stays still when asked', async ({ page }) => {
    await page.clock.install();
    await page.goto('/');
    const word = page.locator('.verbs .shown');
    await expect(word).toHaveText('participar');
    await page.clock.runFor(3100);
    await expect(word).toHaveText('acompanhar');
    await page.locator('#verbs').click();
    await page.clock.runFor(9000);
    await expect(word).toHaveText('acompanhar');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.clock.runFor(9000);
    await expect(word).toHaveText('participar');
  });

  test('agents read the same projects', async ({ request }) => {
    const { projetos } = await (await request.get('/projetos.json')).json();
    expect(projetos).toHaveLength(6);
    expect(projetos[0]).toMatchObject({ nome: 'Colab', pagina: 'http://localhost:4401/projetos/colab', categoria: 'Contribuir para o lugar onde vive' });
  });

  test('an unknown address is a 404', async ({ page }) => {
    for (const path of ['/projetos/nada', '/nada']) {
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
    for (const path of ['/', '/projetos/colab', '/projetos/nada', '/projetos.json']) expect(await copy(path), path).toBe('max-age=86400');
    for (const path of ['/entrar', '/saude', '/revisao', `${CLOSED}/`, `${CLOSED}/projetos.json`]) expect(await copy(path), path).toBeUndefined();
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
    await page.goto(`${CLOSED}/projetos/colab`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('O mapa ainda não abriu');
    const json = await request.get(`${CLOSED}/projetos.json`);
    expect(json.status()).toBe(401);
    expect(json.headers()['x-robots-tag']).toBe('noindex');
    expect(await (await request.get(`${CLOSED}/saude`)).text()).toBe('ok');
  });

  test('the maintainer sees everything', async ({ page, context }) => {
    await login(context);
    const answer = (await page.goto(`${CLOSED}/projetos/colab`))!;
    expect(answer.headers()['vercel-cdn-cache-control']).toBeUndefined();
    expect(answer.headers()['cache-control']).toBe('private, no-store');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Colab');
  });
});
