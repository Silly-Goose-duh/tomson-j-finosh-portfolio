import { chromium } from 'playwright';

const base = process.env.QA_BASE || 'http://localhost:3100';
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(base, { waitUntil: 'networkidle' });
await page.locator('.primary-nav__link[href="/about"]').click();

const phases = [];
for (let i = 0; i < 14; i += 1) {
  const cls = await page.locator('.page-wipe').getAttribute('class');
  const phase = cls?.match(/page-wipe--(\w+)/)?.[1];
  if (phase && !phases.includes(phase)) phases.push(phase);
  await page.waitForTimeout(80);
}
await page.waitForTimeout(500);
const finalPath = new URL(page.url()).pathname;
const aboutVisible = await page.locator('.about-page').count();
const wipeHidden = await page.locator('.page-wipe').evaluate((el) => getComputedStyle(el).visibility === 'hidden' || getComputedStyle(el).clipPath.includes('100%'));

console.log(JSON.stringify({ phases, finalPath, aboutVisible, wipeHidden, errors }, null, 2));
if (!(phases.includes('cover') && phases.includes('reveal'))) errors.push('transition phases missing');
if (finalPath !== '/about' || aboutVisible !== 1) errors.push('route did not swap after wipe');
await context.close();
await browser.close();
if (errors.length) process.exitCode = 1;
