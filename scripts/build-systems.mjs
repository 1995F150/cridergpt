import { editorialPages, editorialRoots, loadEditorial, writeNewsFeeds } from "./systems-editorial.mjs";
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const origin = 'https://cridergpt.com';
const seed = JSON.parse(await readFile(new URL('../src/systems/hardware.json', import.meta.url), 'utf8'));
const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (c) =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const https = (value) => {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password && /^(?:[a-z0-9-]+\.)+[a-z][a-z0-9-]*$/i.test(url.hostname) && !/\.(?:local|internal|localhost|test)$/i.test(url.hostname) ? url.href : ''; }
  catch { return ''; }
};
const pages = [
  { path: '/systems', label: 'Systems', title: 'CriderGPT Systems', description: 'Official hardware directory for CriderGPT Systems, founded by Jessie Crider in Wytheville, Virginia.' },
  { path: '/systems/infrastructure', label: 'Infrastructure', title: 'Computing Infrastructure', description: 'Public documentation for CriderGPT’s physical compute and networking infrastructure.' },
  { path: '/systems/gallery', label: 'Gallery', title: 'Official Hardware Photography', description: 'Founder-published photographs documenting CriderGPT Systems equipment.' },
  { path: '/systems/media', label: 'Media', title: 'Verified Public Media', description: 'Reviewed public references to CriderGPT Systems and its hardware.' },
];

export async function buildSystems(outDir) {
  const url = process.env.SYSTEMS_SUPABASE_URL;
  const key = process.env.SYSTEMS_SUPABASE_PUBLIC_KEY;
  if (Boolean(url) !== Boolean(key)) throw new Error('Configure both Systems Supabase build variables.');
  async function published(table) {
    if (!url) return [];
    const endpoint = new URL('/rest/v1/' + table, url);
    endpoint.search = 'select=*&published=eq.true&order=updated_at.desc';
    const response = await fetch(endpoint, {headers: {apikey: key}, signal: AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error(`Cannot read published ${table}: HTTP ${response.status}`);
    return response.json();
  }
  const [registered, photos, media, editorial] = await Promise.all([
    published('systems_hardware'), published('systems_photos'), published('systems_media'),
    loadEditorial(url ? {url, key} : null),
  ]);
  const entries = new Map(seed.map((item) => [item.slug, item]));
  for (const row of registered) {
    if (!/^[a-z][a-z0-9-]*$/.test(row.slug) || pages.some((page) => page.path === '/systems/' + row.slug)) continue;
    entries.set(row.slug, {...entries.get(row.slug), ...row.profile, slug: row.slug, updated: row.updated_at});
  }
  const hardware = [...entries.values()];
  const imageUrl = (image, width) => `${new URL(url).origin}/storage/v1/object/public/systems-published/${image.id}/${width}-${image.filename}`;
  const photoList = (list) => {
    const images = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    return images.length ? `<div class="gallery">${images.map((image) => `<figure><a href="${escape(imageUrl(image, 1600))}"><img loading="lazy" src="${escape(imageUrl(image, 800))}" srcset="${escape(imageUrl(image, 800))} 800w, ${escape(imageUrl(image, 1600))} 1600w" sizes="(max-width: 640px) 100vw, 33vw" alt="${escape(image.alt)}"></a><figcaption><strong>${escape(image.title)}</strong><p>${escape(image.description)}</p><small>${escape(image.attribution)}</small></figcaption></figure>`).join('')}</div>` : '<p>Published hardware photographs will appear here after review.</p>';
  };
  const inventory = () => `<div class="cards">${hardware.map((node) => `<article class="card"><a href="/systems/${node.slug}"><strong>${escape(node.name)}</strong></a><p>${escape(node.model)} · ${escape(node.unit)}</p><p>${escape(node.purpose)}</p></article>`).join('')}</div>`;
  const verifiedMedia = media.filter((item) => https(item.url));
  const all = [
    {...pages[0], body: '<h2>Registered systems</h2>' + inventory(), updated: hardware.map((node) => node.updated)},
    {...pages[1], body: '<h2>Physical compute</h2>' + inventory() + '<h2>Networking documentation</h2><p>Public network equipment profiles are listed here as they are verified.</p>', updated: hardware.map((node) => node.updated)},
    {...pages[2], body: photoList(photos), photos, updated: photos.map((image) => image.updated_at)},
    {...pages[3], body: verifiedMedia.length ? `<ul>${verifiedMedia.map((item) => `<li><a href="${escape(https(item.url))}" rel="noopener noreferrer">${escape(item.title)}</a><p>${escape(item.platform)} ${escape(item.publication_date ?? '')}</p><p>${escape(item.description)}</p></li>`).join('')}</ul>` : '<p>Reviewed external references will appear here after approval.</p>', updated: verifiedMedia.map((item) => item.updated_at)},
    ...hardware.map((node) => {
      const associated = photos.filter((image) => image.hardware_slug === node.slug);
      const facts = [['Model', node.model], ['Alternate identifier', node.alternate], ['Unit', node.unit], ['Location', node.location], ['Founder and developer', node.founder], ['Category', node.category], ['Chassis', node.chassis]];
      return {path: '/systems/' + node.slug, label: node.model, title: node.name, description: `${node.brand} ${node.model}, ${node.unit}. ${node.purpose}`, body: `<dl>${facts.map(([label, value]) => `<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl><h2>Hardware photography</h2>${photoList(associated)}`, node, photos: associated, updated: [node.updated, ...associated.map((image) => image.updated_at)]};
    }),
  ];
  all.push(...editorialPages(editorial, photos, photoList, escape, https, origin));
  const org = origin + '/#organization';
  for (const page of all) {
    const canonical = origin + page.path;
    const title = page.path === '/systems' ? page.title : page.title + ' | CriderGPT Systems';
    const group = page.group ?? '/systems';
    const trail = [['Home', '/'], ...(page.path === group ? [] : [[editorialRoots.find(entry => entry.path === group)?.label ?? 'Systems', group]]), [page.label, page.path]];
    const images = (page.photos ?? []).map((image) => ({'@type': 'ImageObject', contentUrl: imageUrl(image, 1600), name: image.title, caption: image.description, creditText: image.attribution, copyrightNotice: image.attribution, creator: {'@id': org}}));
    const schema = {'@context': 'https://schema.org', '@graph': [
      {'@type': 'Organization', '@id': org, name: 'CriderGPT', url: origin, founder: {'@id': origin + '/founder#jessie-crider'}},
      {'@type': 'Organization', '@id': origin + '/systems#initiative', name: 'CriderGPT Systems', url: origin + '/systems', parentOrganization: {'@id': org}},
      {'@type': 'WebSite', '@id': origin + '/#website', url: origin, name: 'CriderGPT', publisher: {'@id': org}},
      {'@type': 'WebPage', '@id': canonical, url: canonical, name: title, description: page.description, isPartOf: {'@id': origin + '/#website'}, breadcrumb: {'@id': canonical + '#breadcrumbs'}},
      {'@type': 'BreadcrumbList', '@id': canonical + '#breadcrumbs', itemListElement: trail.map(([name, path], i) => ({'@type': 'ListItem', position: i + 1, name, item: origin + path}))},
      ...(page.node ? [{'@type': 'IndividualProduct', name: page.node.name, model: page.node.model, alternateName: page.node.alternate, identifier: page.node.unit, description: page.node.purpose, url: canonical, manufacturer: {'@id': origin + '/systems#initiative'}, ...(images.length ? {image: images} : {})}] : images),
      ...(page.schema ?? []),
    ]};
    const socialImage = images[0]?.contentUrl ?? origin + '/cridergpt-logo.png';
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)}</title><meta name="description" content="${escape(page.description)}"><link rel="canonical" href="${canonical}"><link rel="stylesheet" href="/systems-directory.css"><meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${escape(socialImage)}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script></head><body><header><a class="brand" href="/"><img src="/cridergpt-logo.png" width="36" height="36" alt="">CriderGPT</a><nav aria-label="Public directory">${[...pages, ...editorialRoots].map((entry) => `<a href="${entry.path}"${entry.path === page.path ? ' aria-current="page"' : ''}>${entry.label}</a>`).join('')}</nav></header><main><nav aria-label="Breadcrumb">${trail.map(([label, path]) => `<a href="${path}"${path === page.path ? ' aria-current="page"' : ''}>${escape(label)}</a>`).join('')}</nav><h1>${escape(page.title)}</h1><p>${escape(page.description)}</p>${page.body}</main><dialog id="photo-viewer" aria-label="Hardware photograph"><form method="dialog"><button>Close</button></form><img alt=""></dialog><script defer src="/systems-viewer.js"></script><footer><a href="/systems">CriderGPT Systems</a><a href="/privacy">Privacy</a></footer></body></html>`;
    const directory = resolve(outDir, '.' + page.path);
    await mkdir(directory, {recursive: true});
    await writeFile(resolve(directory, 'index.html'), html);
  }
  await writeNewsFeeds(outDir, editorial, origin, escape);
  const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
  const namespace = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
  const sitemapFile = resolve(outDir, 'sitemap.xml');
  const sitemap = await readFile(sitemapFile, 'utf8');
  const urls = all.map((page) => {
    const latest = page.updated.filter((date) => date && Number.isFinite(Date.parse(date))).sort().at(-1);
    return `<url><loc>${origin}${page.path}</loc>${latest ? `<lastmod>${new Date(latest).toISOString()}</lastmod>` : ''}</url>`;
  });
  await writeFile(sitemapFile, sitemap.replace('</urlset>', urls.join('\n') + '\n</urlset>'));
  await writeFile(resolve(outDir, 'systems-images.xml'), `${declaration}<urlset ${namespace} xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${all.filter((page) => page.photos?.length).map((page) => `<url><loc>${origin}${page.path}</loc>${page.photos.map((image) => `<image:image><image:loc>${escape(imageUrl(image, 1600))}</image:loc></image:image>`).join('')}</url>`).join('')}</urlset>`);
  if (all.some(page => page.photos?.length)) {
    const robots = resolve(outDir, 'robots.txt');
    await writeFile(robots, (await readFile(robots, 'utf8')).trimEnd() + '\n\nSitemap: ' + origin + '/systems-images.xml\n');
  }
}
