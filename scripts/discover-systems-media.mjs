const terms = [
  'CriderGPT', 'CriderGPT Systems', 'CriderGPT Engine', 'CG-AI-01', 'CG-AI_01',
  'Jessie Crider', 'CriderGPT AI Compute Node', 'CriderGPT server infrastructure',
  'CriderGPT Wytheville Virginia', 'Jessie Crider AI developer', 'Jessie Crider CriderGPT',
  'CriderGPT Universal Compute Engine', 'CriderGPT AI research', 'CriderGPT Vulkan', 'CriderGPT infrastructure',
];
const database = process.env.SYSTEMS_SUPABASE_URL;
const serviceKey = process.env.SYSTEMS_SUPABASE_SERVICE_KEY;
const budget = Number(process.env.SYSTEMS_DISCOVERY_MAX_REQUESTS ?? 24);
if (!database || !serviceKey || !Number.isInteger(budget) || budget < terms.length || budget > 30) {
  throw new Error('Set Systems Supabase server credentials and a request budget between 15 and 30.');
}
const providerToken = process.env.SYSTEMS_GITHUB_SEARCH_TOKEN;
const headers = {Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28'};
if (providerToken) headers.Authorization = 'Bearer ' + providerToken;
const dbHeaders = {apikey: serviceKey, Authorization: 'Bearer ' + serviceKey, 'Content-Type': 'application/json'};

async function rest(table, options = {}) {
  const response = await fetch(new URL('/rest/v1/' + table, database), {
    ...options, redirect: 'error', headers: {...dbHeaders, ...options.headers}, signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`Systems database returned HTTP ${response.status}.`);
  return response.status === 204 ? null : response.json();
}

let requests = 0;
async function github(endpoint) {
  for (let attempt = 0; attempt < 2 && requests < budget; attempt++) {
    requests++;
    try {
      const response = await fetch(endpoint, {headers, redirect: 'error', signal: AbortSignal.timeout(12000)});
      if (response.ok) return response.json();
      if (response.status === 404 || response.status === 410) return null;
      if (response.status < 500 && response.status !== 429) return;
      if (Number(response.headers.get('retry-after') || 0) > 3) return;
    } catch {
      if (attempt) return;
    }
    await new Promise(resolve => setTimeout(resolve, 1800));
  }
}

const logs = await rest('systems_discovery_log?select=created_at&provider=eq.github&order=created_at.desc&limit=1');
if (logs[0] && Date.now() - Date.parse(logs[0].created_at) < 20 * 3600_000) {
  console.log('Recent discovery results are still current.');
  process.exit(0);
}

const matches = new Map();
let missed = 0;
let searches = 0;
for (const term of terms) {
  if (searches++ && !providerToken) await new Promise(resolve => setTimeout(resolve, 6500));
  const endpoint = new URL('https://api.github.com/search/repositories');
  endpoint.searchParams.set('q', `"${term}" in:name,description,readme`);
  endpoint.searchParams.set('per_page', '10');
  const result = await github(endpoint);
  if (!result?.items) {
    missed++;
    continue;
  }
  for (const repository of result.items) {
    const description = (repository.description ?? '').slice(0, 2000);
    const identity = [repository.full_name, description].join(' ');
    const nodeMatch = /\bcg[-_]ai[-_]01\b/i.test(identity);
    if (!nodeMatch && !/cridergpt/i.test(identity)) continue;
    if (/Jessie Crider/i.test(term) && !/cridergpt/i.test(identity)) continue;
    if (!/^https:\/\/github\.com\/[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+$/.test(repository.html_url)) continue;
    const existing = matches.get(repository.html_url);
    if (existing) existing.search_terms.push(term);
    else matches.set(repository.html_url, {
      url: repository.html_url, title: repository.full_name, description, platform: 'GitHub',
      hardware_slug: nodeMatch ? 'cg-ai-01' : null,
      publication_date: repository.created_at?.slice(0, 10) ?? null,
      search_terms: [term], relevance_score: nodeMatch ? 90 : 70,
    });
  }
}

let inserted = [];
if (matches.size) {
  inserted = await rest('systems_media?on_conflict=url', {
    method: 'POST',
    headers: {Prefer: 'resolution=ignore-duplicates,return=representation'},
    body: JSON.stringify([...matches.values()]),
  });
}

let missingLinks = 0;
const published = await rest('systems_media?select=url&platform=eq.GitHub&published=eq.true&order=updated_at.asc&limit=30');
for (const row of published) {
  if (requests >= budget) break;
  const path = new URL(row.url).pathname;
  if (!/^\/[A-Za-z0-9-]+\/[A-Za-z0-9_.-]+$/.test(path) || new URL(row.url).origin !== 'https://github.com') continue;
  const result = await github('https://api.github.com/repos' + path);
  if (result === null) missingLinks++;
}
const detail = `${inserted.length} new references are pending review. ${missed} searches could not be completed. ${missingLinks} published GitHub links need review. GitHub API cost estimate: $0.`;
await rest('systems_discovery_log', {
  method: 'POST',
  headers: {Prefer: 'return=minimal'},
  body: JSON.stringify({provider: 'github', requests, results: inserted.length, detail}),
});
console.log(detail);
if (missed === terms.length) process.exitCode = 1;
