import { chromium } from 'playwright';

const base = process.env.QA_BASE || 'http://localhost:3100';
const routes = ['/', '/about', '/projects', '/events', '/research', '/education', '/skills', '/contact'];
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await context.newPage();
const problems = [];
const report = [];

for (const route of routes) {
  await page.goto(`${base}${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(700);

  const data = await page.evaluate(() => {
    const cs = (el) => getComputedStyle(el);
    const rect = (el) => {
      const r = el.getBoundingClientRect();
      return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) };
    };
    const h1 = document.querySelector('h1');
    const bodyP = [...document.querySelectorAll('#main p')].find((p) => {
      const style = getComputedStyle(p);
      return !/mono|courier/i.test(style.fontFamily) && p.innerText.trim().length > 40;
    }) ?? document.querySelector('#main p');
    const navLinks = [...document.querySelectorAll('.primary-nav__link')];
    const visual = document.querySelector('.hero-visual');
    const portrait = document.querySelector('.hero-visual__portrait');

    return {
      scrollHeight: document.documentElement.scrollHeight,
      viewportHeight: window.innerHeight,
      h1: h1 ? {
        text: h1.innerText.replaceAll('\n', ' / ').slice(0, 70),
        fontSize: cs(h1).fontSize,
        letterSpacing: cs(h1).letterSpacing,
        wordSpacing: cs(h1).wordSpacing,
        lineHeight: cs(h1).lineHeight,
        rect: rect(h1),
      } : null,
      body: bodyP ? {
        cls: (bodyP.className || '').toString().slice(0, 60),
        fontFamily: cs(bodyP).fontFamily.slice(0, 60),
        isMono: /mono|courier/i.test(cs(bodyP).fontFamily),
        fontSize: cs(bodyP).fontSize,
        letterSpacing: cs(bodyP).letterSpacing,
        wordSpacing: cs(bodyP).wordSpacing,
        lineHeight: cs(bodyP).lineHeight,
      } : null,
      nav: navLinks.map((el) => ({
        text: el.innerText.trim(),
        startsWithNumber: /^\d/.test(el.innerText.trim()),
        rect: rect(el),
      })),
      hero: visual && portrait ? {
        visual: rect(visual),
        portrait: rect(portrait),
        portraitOffsetX: +((rect(portrait).x + rect(portrait).w / 2) - (rect(visual).x + rect(visual).w / 2)).toFixed(1),
        portraitOffsetY: +((rect(portrait).y + rect(portrait).h / 2) - (rect(visual).y + rect(visual).h / 2)).toFixed(1),
      } : null,
    };
  });

  report.push({ route, ...data });

  if (data.nav.some((link) => link.startsWithNumber)) {
    problems.push(`${route}: navigation still contains numbering`);
  }
  const navTops = data.nav.map((link) => link.rect.y);
  if (navTops.length && Math.max(...navTops) - Math.min(...navTops) > 1.5) {
    problems.push(`${route}: nav links are not baseline-aligned (spread ${(Math.max(...navTops) - Math.min(...navTops)).toFixed(1)}px)`);
  }
  if (data.body && !data.body.isMono && (parseFloat(data.body.letterSpacing) > 1 || parseFloat(data.body.letterSpacing) < -0.5)) {
    problems.push(`${route}: body letter-spacing looks wrong (${data.body.letterSpacing})`);
  }
  if (data.body && data.body.wordSpacing !== 'normal' && parseFloat(data.body.wordSpacing) > 2) {
    problems.push(`${route}: body word-spacing looks wrong (${data.body.wordSpacing})`);
  }
  if (data.scrollHeight > data.viewportHeight + 24) {
    problems.push(`${route}: page requires scrolling (${data.scrollHeight}px vs ${data.viewportHeight}px viewport)`);
  }
  if (data.hero && (Math.abs(data.hero.portraitOffsetX) > 12 || Math.abs(data.hero.portraitOffsetY) > 12)) {
    problems.push(`${route}: hero portrait is off-centre (x ${data.hero.portraitOffsetX}px, y ${data.hero.portraitOffsetY}px)`);
  }
}

await context.close();
await browser.close();

console.log(JSON.stringify({ report, problems }, null, 2));
if (problems.length) process.exitCode = 1;
