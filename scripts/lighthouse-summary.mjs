import { readFile } from 'node:fs/promises';

const report = JSON.parse(await readFile('reports/lighthouse.json', 'utf8'));
for (const [key, category] of Object.entries(report.categories)) {
  console.log(`${key}: ${Math.round(category.score * 100)}`);
}
console.log('\nFailing / low audits:');
for (const audit of Object.values(report.audits)) {
  if (audit.score === null || audit.score >= 0.9 || audit.scoreDisplayMode === 'informative' || audit.scoreDisplayMode === 'notApplicable') continue;
  console.log(`- ${audit.id} (${audit.score}): ${audit.title}${audit.displayValue ? ` — ${audit.displayValue}` : ''}`);
  const items = Array.isArray(audit.details?.items) ? audit.details.items : [];
  for (const item of items.slice(0, 3)) {
    console.log(`    ${item.url || item.node?.snippet || item.source || ''} ${item.totalBytes ? `(${Math.round(item.totalBytes / 1024)} KB)` : ''}`);
  }
}
