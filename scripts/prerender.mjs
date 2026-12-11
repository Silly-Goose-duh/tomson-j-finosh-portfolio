import { createServer } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distRoot = path.join(projectRoot, process.env.PRERENDER_OUT || 'dist');

const vite = await createServer({
  configFile: path.join(projectRoot, 'vite.config.ts'),
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true },
  logLevel: 'error',
});

const esc = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

try {
  const [{ renderApp }, { content }, { getPageMeta }] = await Promise.all([
    vite.ssrLoadModule('/src/entry-server.tsx'),
    vite.ssrLoadModule('/src/content/content.ts'),
    vite.ssrLoadModule('/src/lib/pageMeta.ts'),
  ]);

  const template = await readFile(path.join(distRoot, 'index.html'), 'utf8');
  const configuredUrl = process.env.PUBLIC_SITE_URL || content.seo.siteUrl;
  const siteUrl = configuredUrl ? new URL(configuredUrl).origin.replace(/\/$/, '') : '';
  const shareImage = /^https?:\/\//i.test(content.seo.ogImage)
    ? content.seo.ogImage
    : siteUrl ? new URL(content.seo.ogImage, `${siteUrl}/`).toString() : '';

  const { seo, identity, projects } = content;
  const routes = [
    '/', '/about', '/projects', '/events', '/research', '/education', '/skills', '/contact',
    ...projects.details.map((project) => `/projects/${project.slug}`),
  ];
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    jobTitle: seo.personJobTitle,
    email: `mailto:${identity.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Trivandrum', addressRegion: 'Kerala', addressCountry: 'IN' },
    sameAs: identity.socials.map((link) => link.href),
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
  };
  const schemaTag = `<script type="application/ld+json">${JSON.stringify(person).replaceAll('<', '\\u003c')}</script>`;

  for (const route of routes) {
    const meta = getPageMeta(route);
    const rendered = renderApp(route);
    let html = template.replace('<div id="root"></div>', `<div id="root">${rendered}</div>`);

    const replaceMeta = (pattern, replacement) => { html = html.replace(pattern, replacement); };
    replaceMeta(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
    replaceMeta(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${esc(meta.description)}" />`);
    replaceMeta(/<meta name="keywords" content="[^"]*"\s*\/>/, `<meta name="keywords" content="${esc(seo.keywords.join(', '))}" />`);
    replaceMeta(/<meta property="og:site_name" content="[^"]*"\s*\/>/, `<meta property="og:site_name" content="${esc(seo.siteName)}" />`);
    replaceMeta(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${esc(meta.title)}" />`);
    replaceMeta(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${esc(meta.description)}" />`);
    replaceMeta(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${esc(meta.title)}" />`);
    replaceMeta(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${esc(meta.description)}" />`);

    let headExtras = schemaTag;
    if (shareImage) {
      headExtras += `\n    <meta property="og:image" content="${esc(shareImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${esc(shareImage)}" />`;
    }
    if (siteUrl) {
      const absolute = `${siteUrl}${route === '/' ? '/' : `${route}/`}`;
      headExtras += `\n    <link rel="canonical" href="${esc(absolute)}" />
    <meta property="og:url" content="${esc(absolute)}" />`;
    }
    html = html.replace('</head>', `${headExtras}\n  </head>`);

    const outputPath = route === '/'
      ? path.join(distRoot, 'index.html')
      : path.join(distRoot, route.slice(1), 'index.html');
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html);
    console.log(`Prerendered ${route.padEnd(28)} ${rendered.length.toLocaleString()} chars`);
  }

  await writeFile(path.join(distRoot, 'manus-routes.json'), `${JSON.stringify(routes, null, 2)}\n`);

  if (siteUrl) {
    const urls = routes.map((route) => `<url><loc>${esc(`${siteUrl}${route === '/' ? '/' : `${route}/`}`)}</loc></url>`).join('');
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`;
    await writeFile(path.join(distRoot, 'sitemap.xml'), sitemap);
    await writeFile(path.join(distRoot, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
    console.log(`Canonical URLs, sitemap and robots generated for ${siteUrl}`);
  } else {
    console.log('Canonical, sitemap and robots origin entries deferred until PUBLIC_SITE_URL is configured.');
  }
} finally {
  await vite.close();
}
