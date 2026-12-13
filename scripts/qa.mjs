import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const base = process.env.QA_BASE || 'http://localhost:3000';
const routes = [
  '/', '/about', '/projects', '/projects/makeyourpass', '/projects/nyayaai',
  '/projects/neuroad', '/events', '/research', '/education', '/skills', '/contact',
];

const browser = await chromium.launch({ headless: true });
const results = [];
const errors = [];

for (const route of routes) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') pageErrors.push(`console: ${message.text()}`);
  });
  const response = await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  const title = await page.title();
  const h1 = await page.locator('h1').count();
  const mainText = (await page.locator('#main').innerText()).trim();
  results.push({ route, status: response?.status(), title, h1, chars: mainText.length, errors: pageErrors });
  if (pageErrors.length) errors.push(`${route}: ${pageErrors.join(' | ')}`);

  if (['/', '/projects', '/events', '/contact'].includes(route)) {
    const axe = await new AxeBuilder({ page }).analyze();
    if (axe.violations.length) {
      errors.push(`${route} axe: ${axe.violations.map((v) => `${v.id}(${v.nodes.length})`).join(', ')}`);
    }
  }
  await context.close();
}

// Mobile checks
const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const mobile = await mobileContext.newPage();
const mobileErrors = [];
mobile.on('pageerror', (error) => mobileErrors.push(error.message));
for (const route of routes) {
  await mobile.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (overflow > 2) errors.push(`${route} mobile overflow: ${overflow}px`);
}
await mobile.goto(base, { waitUntil: 'networkidle' });
await mobile.locator('.menu-toggle').click();
await mobile.locator('.primary-nav--open').waitFor({ timeout: 4000 }).catch(() => {});
const menuVisible = await mobile.locator('.primary-nav').evaluate((el) => getComputedStyle(el).visibility === 'visible');
if (!menuVisible) errors.push('mobile menu did not open');
await mobile.locator('.primary-nav__link[href="/about"]').click();
await mobile.waitForURL('**/about');
await mobileContext.close();

// Desktop nav smoke
const desktopContext = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const desktop = await desktopContext.newPage();
await desktop.goto(base, { waitUntil: 'networkidle' });
await desktop.locator('.hero__actions a').first().click();
await desktop.waitForURL('**/projects');
await desktop.locator('.panel-card').first().waitFor({ timeout: 5000 });
const cards = await desktop.locator('.panel-card').count();
if (cards < 3) errors.push(`expected >=3 project panels on index, found ${cards}`);
await desktop.locator('.panel-card').first().click();
await desktop.locator('.panel-detail.is-open').waitFor({ timeout: 3000 }).catch(() => {});
const detailVisible = await desktop.locator('.panel-detail.is-open').isVisible().catch(() => false);
if (!detailVisible) errors.push('project panel did not expand on click');
await desktopContext.close();

await browser.close();

console.log(JSON.stringify({ results, errors }, null, 2));
if (errors.length) process.exitCode = 1;
