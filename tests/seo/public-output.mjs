import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const output = process.env.SEO_OUTPUT_DIR || 'dist';
const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert(urls.length > 10 && urls.length <= 100, 'Public output must stay bounded');
assert.equal(new Set(urls).size, urls.length);
const forbidden = ['/auth', '/devhub', '/account', '/api', '/success', '/cancel', '/u/', '/tag/', '/payment', '/profile'];
for (const url of urls) {
  assert.equal(new URL(url).origin, 'https://cridergpt.com');
  for (const prefix of forbidden) assert(!new URL(url).pathname.startsWith(prefix), `Private route in sitemap: ${url}`);
}
for (const route of ['/', '/info', '/our-story', '/universal-compute-engine', '/servers', '/breeds', '/breeds/angus', '/privacy', '/user-agreement', '/rdr2-guide', '/recipes']) {
  const html = await readFile(path.join(output, route.slice(1), 'index.html'), 'utf8');
  const head = html.split('</head>')[0];
  assert.match(html, /<h1\b/, `${route} must contain a real heading without JavaScript`);
  assert.equal([...head.matchAll(/<title\b/g)].length, 1, `${route} duplicate title`);
  assert.equal([...head.matchAll(/<meta\b[^>]*name="description"/g)].length, 1, `${route} duplicate description`);
  assert.equal([...head.matchAll(/<link\b[^>]*rel="canonical"/g)].length, 1, `${route} duplicate canonical`);
  assert(head.includes(`href="https://cridergpt.com${route}"`), `${route} canonical mismatch`);
  assert(head.includes(`content="https://cridergpt.com${route}"`), `${route} Open Graph URL mismatch`);
  assert.match(head, /index,follow,max-image-preview:large/);
  assert(!/aggregateRating|ratingCount|reviewCount/.test(head), 'Unverified ratings must not enter structured data');
  for (const match of head.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
  assert.match(html, /src="\/assets\//, 'Nested routes must use root-relative application assets');
}
const timeline = await readFile(path.join(output, 'our-story/index.html'), 'utf8');
assert(timeline.includes('not actual spending or a formal company valuation'), 'Investment caveat must remain in static HTML');
const engine = await readFile(path.join(output, 'universal-compute-engine/index.html'), 'utf8');
assert(engine.includes('have') && engine.includes('not been completed'), 'Future GPU objectives must not become completed achievements');
const robots = await readFile(path.join(output, 'robots.txt'), 'utf8');
for (const block of robots.split(/User-agent:/).slice(1)) {
  assert(block.includes('Disallow: /devhub'), 'Every existing bot group must exclude developer pages');
  assert(block.includes('Disallow: /account'), 'Every existing bot group must exclude account pages');
}
assert(robots.includes('Sitemap: https://cridergpt.com/sitemap.xml'));
let count = 0, size = 0;
async function walk(dir) { for (const item of await readdir(dir, {withFileTypes:true})) { const file = path.join(dir,item.name); if (item.isDirectory()) await walk(file); else {count++; size += (await stat(file)).size;} } }
await walk(output);
assert(count < 50000 && size < 3 * 1024 ** 3, 'Publish output limits exceeded');
console.log(`Public SEO tests passed: ${urls.length} sitemap URLs; ${count} files; ${(size/1024**2).toFixed(1)} MiB total output.`);
