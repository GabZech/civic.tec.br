// Opens an address in a real browser, as a visitor would, and prints what is there.
const HELP = `Usage: node scripts/check-projects/visit.cjs <address> [steps] [options]
Steps run in the order given:
  --click <text or css=selector>   --type <css selector>=<text>   --select <css selector>=<option>   --press <key>   --scroll
Options:
  --shot <file.png>  where to save the screenshot (default: a new file in the system's temporary folder)
  --full             screenshot of the whole page
  --chars <n>        how much text to print (default 3000)
  --wait <seconds>   after loading and after each step (default 3)`;
const { chromium } = require('playwright');
const { tmpdir } = require('node:os');
const { join } = require('node:path');

const args = process.argv.slice(2);
const address = args.shift();
if (!address || address === '--help') { console.log(HELP); process.exit(address ? 0 : 1); }
const steps = [];
const options = { shot: join(tmpdir(), `visit-${process.pid}.png`), chars: 3000, wait: 3, full: false };
while (args.length) {
  const name = args.shift().replace(/^--/, '');
  if (name === 'scroll') steps.push([name]);
  else if (name === 'full') options.full = true;
  else if (['click', 'type', 'select', 'press'].includes(name)) steps.push([name, args.shift()]);
  else if (name in options) options[name] = name === 'shot' ? args.shift() : Number(args.shift());
  else { console.error(`Unknown option --${name}\n${HELP}`); process.exit(1); }
}

(async () => {
  const browser = await chromium.launch();
  const giveUp = setTimeout(() => { console.log('GAVE UP after 3 minutes'); process.exit(2); }, 180_000);
  try {
    const context = await browser.newContext({ locale: 'pt-BR', timezoneId: 'America/Sao_Paulo', viewport: { width: 1280, height: 900 } });
    let page = await context.newPage();
    const failures = [];
    page.on('response', response => { if (response.status() >= 400) failures.push(`${response.status()} ${response.url().slice(0, 150)}`); });
    page.on('requestfailed', request => failures.push(`${request.failure()?.errorText} ${request.url().slice(0, 150)}`));
    context.on('page', opened => { page = opened; });
    const settle = () => page.waitForTimeout(options.wait * 1000);
    let response;
    try {
      response = await page.goto(address, { waitUntil: 'domcontentloaded', timeout: 30_000 });
    } catch (error) {
      console.log(`DID NOT OPEN: ${error.message.split('\n')[0]}`);
      process.exitCode = 2;
      return;
    }
    await settle();
    for (const [name, value] of steps) {
      try {
        if (name === 'click') await (value.startsWith('css=') ? page.locator(value) : page.getByText(value)).first().click({ timeout: 8000 });
        if (name === 'press') await page.keyboard.press(value);
        if (name === 'scroll') await page.mouse.wheel(0, 2500);
        if (name === 'type' || name === 'select') {
          const cut = value.lastIndexOf('=');
          const field = page.locator(value.slice(0, cut)).first();
          if (name === 'type') await field.fill(value.slice(cut + 1), { timeout: 8000 });
          else await field.selectOption(value.slice(cut + 1), { timeout: 8000 });
        }
      } catch (error) {
        console.log(`STEP FAILED --${name} ${value ?? ''}: ${error.message.split('\n')[0]}`);
      }
      await settle();
    }
    await page.screenshot({ path: options.shot, fullPage: options.full });
    const texts = await Promise.all(page.frames().map(frame => frame.innerText('body', { timeout: 5000 }).catch(() => '')));
    const text = texts.filter(Boolean).join('\n--- embedded page ---\n').replace(/\n\s*\n+/g, '\n');
    const years = {};
    for (const [year] of text.matchAll(/\b20[0-3]\d\b/g)) years[year] = (years[year] ?? 0) + 1;
    const links = await page.$$eval('a[href]', found => [...new Set(found.map(a => `${a.innerText.trim().replace(/\s+/g, ' ').slice(0, 60)} -> ${a.href}`))]);
    console.log(`STATUS ${response?.status()}\nADDRESS ${page.url()}\nTITLE ${await page.title()}\nSCREENSHOT ${options.shot}`);
    console.log(`YEARS ${JSON.stringify(years)}\nFAILED REQUESTS ${failures.length}\n${failures.slice(0, 8).join('\n')}`);
    console.log(`LINKS ${links.length}\n${links.slice(0, 60).join('\n')}\nTEXT ${text.length} characters\n${text.slice(0, options.chars)}`);
  } finally {
    clearTimeout(giveUp);
    await browser.close();
  }
})();
