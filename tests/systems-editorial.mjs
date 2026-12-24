import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildSystems } from '../scripts/build-systems.mjs';

const dist = await mkdtemp(join(tmpdir(),'systems-editorial-'));
const actualFetch = globalThis.fetch;
const originalEnvironment = [process.env.SYSTEMS_SUPABASE_URL,process.env.SYSTEMS_SUPABASE_PUBLIC_KEY];
const fixtures = [
  {kind:'founder',slug:'jessie-crider',title:'Jessie Crider',summary:'Founder profile',content:{}},
  {kind:'news',slug:'release-note',title:'Example & update',summary:'Literal <tag> in metadata',author:'Jessie Crider',
    publish_at:'2026-12-20T00:00:00Z',updated_at:'2026-12-21T00:00:00Z',
    photo_ids:['00000000-0000-4000-8000-000000000001'],content:{sections:[{title:'Example',text:'<script>escaped</script>'}]}},
  {kind:'benchmark',slug:'example-test',title:'Example test',summary:'Bounded measurement fixture',
    content:{measurements:[{label:'Wall time',unit:'ms',value:2,type:'Measured'},{label:'Not displayable',value:-5,unit:'ms',type:'Measured'}]}},
];
try {
  await writeFile(join(dist,'sitemap.xml'),'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>');
  await writeFile(join(dist,'robots.txt'),'User-agent: *\nAllow: /\n');
  process.env.SYSTEMS_SUPABASE_URL = 'https://systems-test.example.com';
  process.env.SYSTEMS_SUPABASE_PUBLIC_KEY = 'fixture-public';
  globalThis.fetch = async (url, options) => {
    assert.equal(options.headers.apikey,'fixture-public');
    if (url.pathname.endsWith('systems_documents')) {
      assert.equal(url.searchParams.get('classification'),'eq.public');
      assert.equal(url.searchParams.get('state'),'in.(scheduled,published)');
      return Response.json(fixtures);
    }
    assert.equal(url.searchParams.get('published'),'eq.true');
    return Response.json(url.pathname.endsWith('systems_photos')?[{
      id:fixtures[1].photo_ids[0],filename:'cridergpt-fixture.webp',hardware_slug:'cg-ai-01',
      alt:'Fixture illustration',title:'Photo fixture',attribution:'Test only',updated_at:'2026-12-21T00:00:00Z',
    }]:[]);
  };
  await buildSystems(dist);
  const article = await readFile(join(dist,'newsroom/release-note/index.html'),'utf8');
  assert.ok(article.includes('Example &amp; update'));
  assert.ok(article.includes('&lt;script&gt;escaped&lt;/script&gt;'));
  assert.ok(!article.includes('<script>escaped'));
  assert.ok(article.includes('NewsArticle'));
  assert.ok((await readFile(join(dist,'newsroom/rss.xml'),'utf8')).includes('Example &amp; update'));
  assert.ok((await readFile(join(dist,'newsroom/atom.xml'),'utf8')).includes('2026-12-20T00:00:00.000Z'));
  assert.ok((await readFile(join(dist,'systems-images.xml'),'utf8')).includes('/newsroom/release-note</loc>'));
  const benchmark = await readFile(join(dist,'technology/benchmarks/example-test/index.html'),'utf8');
  assert.ok(benchmark.includes('<meter value="2"'));
  assert.ok(!benchmark.includes('Not displayable'));
  console.log('PASS: public-only data request, safe HTML, news feeds, associated image sitemap, benchmark chart');
} finally {
  globalThis.fetch = actualFetch;
  for (const [i,key] of ['SYSTEMS_SUPABASE_URL','SYSTEMS_SUPABASE_PUBLIC_KEY'].entries()) {
    if (originalEnvironment[i] === undefined) delete process.env[key];
    else process.env[key] = originalEnvironment[i];
  }
  await rm(dist,{recursive:true});
}
