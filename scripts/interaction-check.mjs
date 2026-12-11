import { chromium } from 'playwright';

const base = process.env.QA_BASE || 'http://localhost:3100';
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const errors = [];
const ok = [];

await page.goto(`${base}/projects`, { waitUntil: 'networkidle' });
const firstPanel = page.locator('.panel-card').first();
await firstPanel.hover();
await page.waitForTimeout(450);
const previewOpacity = await page.locator('.panel-card__preview').first().evaluate((el) => getComputedStyle(el).opacity);
if (parseFloat(previewOpacity) < 0.5) errors.push(`hover preview not visible (opacity ${previewOpacity})`);
else ok.push(`projects hover preview opacity ${previewOpacity}`);
await firstPanel.click();
await page.locator('.panel-detail.is-open').waitFor();
ok.push('projects panel expands');
await page.keyboard.press('Escape');
await page.waitForTimeout(250);
const closed = await page.locator('.panel-detail.is-open').count();
if (closed !== 0) errors.push('projects panel did not close with Escape');
else ok.push('projects panel closes with Escape');

await page.goto(`${base}/events`, { waitUntil: 'networkidle' });
await page.locator('.events-tab').nth(1).click();
const leadershipVisible = await page.locator('.events-view').nth(1).isVisible().catch(() => false);
const leadershipCards = await page.locator('.events-view').nth(1).locator('li, .events-role').count();
if (!leadershipVisible || leadershipCards < 5) errors.push(`leadership tab empty (visible=${leadershipVisible}, items=${leadershipCards})`);
else ok.push(`events leadership tab shows ${leadershipCards} roles`);

await page.goto(`${base}/education`, { waitUntil: 'networkidle' });
const certTab = page.getByRole('button', { name: /certification/i }).first();
await certTab.click();
const certText = await page.locator('#main').innerText();
if (!/Anthropic/i.test(certText) || !/Higgsfield/i.test(certText)) errors.push('certifications tab missing data');
else ok.push('education certifications tab works');

await page.goto(`${base}/research`, { waitUntil: 'networkidle' });
const researchPanel = page.locator('#main [aria-expanded]').first();
await researchPanel.click();
await page.waitForTimeout(250);
const expanded = await page.locator('#main [aria-expanded="true"]').count();
if (expanded < 1) errors.push('research panel did not expand');
else ok.push('research panel expands');

console.log(JSON.stringify({ ok, errors }, null, 2));
await context.close();
await browser.close();
if (errors.length) process.exitCode = 1;
