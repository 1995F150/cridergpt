import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const seed = JSON.parse(await readFile(new URL('../src/systems/editorial-seed.json', import.meta.url), 'utf8'));
const milestones = JSON.parse(await readFile(new URL('../src/data/cridergptTimeline.json', import.meta.url), 'utf8')).milestones;
export const editorialRoots = [
  {path:'/founder', label:'Founder'}, {path:'/technology',label:'Technology'},
  {path:'/research',label:'Research'}, {path:'/projects',label:'Projects'},
  {path:'/newsroom',label:'Newsroom'}, {path:'/history',label:'History'}, {path:'/press',label:'Press'},
];
const byKind = {
  founder:'/founder', technology:'/technology', research:'/research', benchmark:'/technology/benchmarks',
  project:'/projects', news:'/newsroom', milestone:'/history', press:'/press',
};
const singletons = new Set(['founder']);
const reserved = new Set(['index','rss','atom']);

export async function loadEditorial(connection) {
  if (!connection) return seed;
  const response = await fetch(new URL('/rest/v1/systems_documents?select=kind,slug,title,summary,author,publish_at,hardware_slug,photo_ids,content,updated_at&classification=eq.public&state=in.(scheduled,published)&order=publish_at.desc', connection.url), {
    headers:{apikey:connection.key}, signal:AbortSignal.timeout(12000),redirect:'error',
  });
  if (!response.ok) throw new Error(`Cannot read public Systems documents: HTTP ${response.status}`);
  return response.json();
}

function documentPath(row) {
  return singletons.has(row.kind) ? byKind[row.kind] : byKind[row.kind] + '/' + row.slug;
}

export function editorialPages(records, photos, photoList, escape, https, origin) {
  const sections = records.filter(row => Object.hasOwn(byKind, row.kind) && /^[a-z][a-z0-9-]+$/.test(row.slug) && !reserved.has(row.slug));
  const entries = kind => sections.filter(row => row.kind === kind);
  const person = origin + '/founder#jessie-crider';
  const org = origin + '/#organization';
  const cardList = items => items.length
    ? `<div class="cards">${items.map(row => `<article class="card"><a href="${documentPath(row)}"><strong>${escape(row.title)}</strong></a><p>${escape(row.summary)}</p>${row.content?.status ? `<small>${escape(row.content.status)}</small>` : ''}</article>`).join('')}</div>`
    : '<p>No approved entries have been published.</p>';
  const updates = items => items.map(row => row.updated_at);
  const date = value => value && /^\d{4}-\d{2}(?:-\d{2})?/.test(value) ? value.slice(0,10) : '';
  const enumTypes = ['Measured','Estimated','Experimental','Unverified'];
  const measurementsFor = row => Array.isArray(row.content?.measurements) ? row.content.measurements.filter(m => m && typeof m.label === 'string' && typeof m.unit === 'string' && typeof m.value === 'number' && Number.isFinite(m.value) && m.value >= 0 && enumTypes.includes(m.type)) : [];
  const table = (caption, headings, rows) => rows.length ? `<div class="table-scroll" tabindex="0"><table><caption>${escape(caption)}</caption><thead><tr>${headings.map(heading => `<th scope="col">${escape(heading)}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(value => `<td>${escape(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
  const chart = row => {
    const measured = measurementsFor(row);
    if (!measured.length) return '';
    return '<details><summary>Show measurement chart</summary>' + [...new Set(measured.map(m=>m.unit))].map(unit => {
      const group = measured.filter(m=>m.unit===unit);
      const maximum = Math.max(1,...group.map(m=>m.value));
      return `<figure><figcaption>${escape(unit)}</figcaption>${group.map(metric=>`<label>${escape(metric.label)} (${escape(metric.type)}) <meter value="${metric.value}" max="${maximum}">${metric.value}</meter> ${metric.value} ${escape(unit)}</label>`).join('')}</figure>`;
    }).join('') + '</details>' + table('Measurements', ['Metric','Value','Unit','Classification'], measured.map(m=>[m.label,m.value,m.unit,m.type]));
  };
  const history = milestones.filter(row => row.status !== 'Planned').map(row => [row.date, row.title, row.status, row.description]);
  const historyTable = (rows, planned = false) => table(planned ? 'Planned milestones' : 'Development milestones', ['Date','Milestone','Status','Description'], rows);
  function render(row) {
    const c = row.content ?? {};
    const path = documentPath(row);
    const associated = photos.filter(photo => row.photo_ids?.includes(photo.id));
    const links = (Array.isArray(c.links) ? c.links : []).filter(link => link && typeof link.label === 'string' && https(link.url));
    const headings = {
      methodology:'Methodology',hardware:'Hardware',cpu:'CPU',gpu:'GPU',ram:'RAM',vram:'VRAM',operating_system:'Operating system',
      backend:'Compute backend',model_architecture:'Model architecture',model_size:'Model size',quantization:'Quantization',
      software_version:'Software version',duration:'Duration',test_date:'Test date',results:'Results',limitations:'Limitations',
      revision:'Revision', format:'Publication format',
    };
    let body = `${c.status ? `<p class="systems-status">${escape(c.status)}</p>` : ''}${row.kind === 'news' || row.kind === 'research' ? `<p>${escape(row.author ?? 'Jessie Crider')}${date(row.publish_at) ? ` · <time datetime="${date(row.publish_at)}">${date(row.publish_at)}</time>` : ''}</p>` : ''}`;
    body += (Array.isArray(c.sections) ? c.sections : []).filter(section => section?.title && section?.text).map(section=>`<section><h2>${escape(section.title)}</h2><p>${escape(section.text)}</p></section>`).join('');
    body += Object.entries(headings).filter(([key])=>typeof c[key]==='string' && c[key]).map(([key,label])=>`<section><h2>${label}</h2><p>${escape(c[key])}</p></section>`).join('');
    if (Array.isArray(c.diagram) && c.diagram.length) body += `<h2>Conceptual request flow</h2><ol class="systems-flow">${c.diagram.map(stage=>`<li>${escape(stage)}</li>`).join('')}</ol>`;
    if (Array.isArray(c.compatibility)) body += table('Hardware compatibility',['Device','Validation status','Workload scope'],c.compatibility.filter(item=>item && ['Verified','Experimental','Untested','Unsupported','Planned'].includes(item.status)).map(item=>[item.device,item.status,item.scope]));
    if (links.length) body += `<h2>Sources and official links</h2><ul>${links.map(link=>`<li><a href="${escape(https(link.url))}" rel="noopener noreferrer">${escape(link.label)}</a></li>`).join('')}</ul>`;
    if (row.hardware_slug) body += `<p><a href="/systems/${escape(row.hardware_slug)}">Associated hardware profile</a></p>`;
    if (associated.length) body += '<h2>Photography</h2>' + photoList(associated);
    if (row.kind==='founder') body += historyTable(history);
    if (row.kind==='benchmark') body += chart(row);
    if (row.kind==='technology' && row.slug==='benchmarks') {
      body += cardList(entries('benchmark')) + table('Measured result comparison',['Benchmark','Metric','Value','Unit','Classification'],entries('benchmark').flatMap(report=>measurementsFor(report).map(m=>[report.title,m.label,m.value,m.unit,m.type])));
    }
    if (row.kind==='research') body += '<p><a href="/technology/benchmarks">Engineering benchmarks</a></p>';
    if (row.slug==='compute-engine') body += '<p><a href="/research/vulkan-adapter-research">Vulkan adapter research</a></p>';
    const author = row.author && row.author!=='Jessie Crider' ? {'@type':'Person',name:row.author} : {'@id':person};
    const sameAs = (Array.isArray(c.sameAs) ? c.sameAs : []).map(https).filter(Boolean);
    const schemaType = row.kind==='founder' ? 'ProfilePage' : row.kind==='news' ? 'NewsArticle' : ['technology','research','benchmark'].includes(row.kind) ? 'TechArticle' : 'Article';
    const article = {'@type':schemaType,'@id':origin+path+'#document',url:origin+path,headline:row.title,description:row.summary,publisher:{'@id':org}, ...(date(row.publish_at) ? {datePublished:row.publish_at} : {}), ...(row.updated_at ? {dateModified:row.updated_at} : {})};
    const schema = row.kind==='founder' ? [
      {...article, mainEntity:{'@id':person}},
      {'@type':'Person','@id':person,name:'Jessie Crider',url:origin+'/founder',jobTitle:'Founder and independent AI developer',worksFor:{'@id':org}, ...(sameAs.length ? {sameAs} : {})},
    ] : [{...article,author}, ...(row.slug==='compute-engine' ? [{'@type':'SoftwareApplication','@id':origin+path+'#software',name:row.title,url:origin+path,applicationCategory:'DeveloperApplication',creator:{'@id':org}}] : [])];
    return {path, title:row.title, label:row.title, description:row.summary, group:byKind[row.kind==='benchmark'?'technology':row.kind], body,schema, photos:associated, updated:[row.updated_at, ...associated.map(image=>image.updated_at)]};
  }

  const summary = (root, title, description, body, items=[]) => ({path:root,label:editorialRoots.find(link=>link.path===root).label,title,description,group:root,body,updated:updates(items)});
  const base = [
    summary('/technology','CriderGPT technology','Technical documentation for CriderGPT software, model development and compute.',cardList(entries('technology')),entries('technology')),
    summary('/research','Research & development','Public CriderGPT engineering notes and experimental findings.',cardList(entries('research')),entries('research')),
    summary('/projects','Project directory','CriderGPT software, hardware and agricultural technology initiatives.',cardList(entries('project')),entries('project')),
    summary('/newsroom','CriderGPT newsroom','Official announcements and engineering updates.','<nav aria-label="News feeds"><a href="/newsroom/rss.xml">RSS</a><a href="/newsroom/atom.xml">Atom</a></nav>'+cardList(entries('news')),entries('news')),
    summary('/history','CriderGPT history','A chronology from project records and approved development milestones.',historyTable(history)+historyTable(milestones.filter(row=>row.status==='Planned').map(row=>[row.date,row.title,row.status,row.description]),true)+(entries('milestone').length?cardList(entries('milestone')):''),entries('milestone')),
    summary('/press','Media & press kit','Official CriderGPT identity, organization background and public assets.','<p><a href="/founder">Founder biography</a> · <a href="/systems/gallery">Approved hardware photography</a> · <a href="/technology">Technology summaries</a></p><p><a href="/cridergpt-logo.png" download>Download the official CriderGPT logo (PNG)</a></p>'+cardList(entries('press')),entries('press')),
  ];
  if (!entries('founder').length) base.push(summary('/founder','CriderGPT founder','Public founder profile and development history.',historyTable(history)));
  return [...base,...sections.map(render)];
}

export async function writeNewsFeeds(outDir, records, origin, escape) {
  const articles = records.filter(row => row.kind==='news' && row.publish_at && /^[a-z][a-z0-9-]+$/.test(row.slug) && !reserved.has(row.slug));
  const itemUrl = row => origin + '/newsroom/' + row.slug;
  const latest = articles.map(article=>article.updated_at || article.publish_at).sort().at(-1);
  const rss = `<?xml version="1.0" encoding="utf-8"?><rss version="2.0"><channel><title>CriderGPT Newsroom</title><link>${origin}/newsroom</link><description>Official CriderGPT announcements</description>${articles.map(row=>`<item><title>${escape(row.title)}</title><link>${itemUrl(row)}</link><guid>${itemUrl(row)}</guid><pubDate>${new Date(row.publish_at).toUTCString()}</pubDate><description>${escape(row.summary)}</description></item>`).join('')}</channel></rss>`;
  const atom = `<?xml version="1.0" encoding="utf-8"?><feed xmlns="http://www.w3.org/2005/Atom"><title>CriderGPT Newsroom</title><id>${origin}/newsroom</id><link href="${origin}/newsroom/atom.xml" rel="self"/><updated>${latest ? new Date(latest).toISOString() : '2026-12-24T00:00:00Z'}</updated><author><name>CriderGPT</name></author>${articles.map(row=>`<entry><title>${escape(row.title)}</title><id>${itemUrl(row)}</id><link href="${itemUrl(row)}"/><updated>${new Date(row.updated_at || row.publish_at).toISOString()}</updated><published>${new Date(row.publish_at).toISOString()}</published><author><name>${escape(row.author)}</name></author><summary>${escape(row.summary)}</summary></entry>`).join('')}</feed>`;
  await Promise.all([writeFile(resolve(outDir,'newsroom/rss.xml'),rss),writeFile(resolve(outDir,'newsroom/atom.xml'),atom)]);
}
