import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const base = process.env.QA_BASE || 'http://localhost:3100';
const dir = 'reports/screenshots';
await mkdir(dir, { recursive: true });

const browser = await chromium.launch({ headless: true });

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await desktop.newPage();
for (const [name, route] of [
  ['home', '/'], ['about', '/about'], ['projects', '/projects'],
  ['detail', '/projects/makeyourpass'], ['events', '/events'],
  ['research', '/research'], ['education', '/education'],
  ['skills', '/skills'], ['contact', '/contact'],
]) {
  await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${dir}/desktop-${name}.png`, fullPage: true });
}
await desktop.close();

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const mobilePage = await mobile.newPage();
for (const [name, route] of [['home', '/'], ['projects', '/projects'], ['events', '/events'], ['contact', '/contact']]) {
  await mobilePage.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(400);
  await mobilePage.screenshot({ path: `${dir}/mobile-${name}.png`, fullPage: true });
}
await mobile.close();
await browser.close();
console.log('Screenshots written to', dir);
