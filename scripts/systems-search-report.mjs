import { createSign } from 'node:crypto';
import { appendFile } from 'node:fs/promises';

const origin = 'https://cridergpt.com';
const roots = ['/systems','/systems/cg-ai-01','/founder','/technology','/technology/compute-engine','/technology/local-first-ai','/technology/model-training','/technology/inference','/technology/benchmarks','/technology/application-infrastructure','/research','/projects','/newsroom','/history','/press'];
const googleProperty = process.env.SYSTEMS_SEARCH_CONSOLE_PROPERTY;
const credentials = process.env.SYSTEMS_SEARCH_CONSOLE_SERVICE_ACCOUNT;
const supabaseUrl = process.env.SYSTEMS_SUPABASE_URL;
const supabaseKey = process.env.SYSTEMS_SUPABASE_SERVICE_KEY;
const refreshUrl = process.env.SYSTEMS_DEPLOY_HOOK_URL;
const allowSubmission = process.env.SYSTEMS_SUBMIT_SITEMAPS === 'true';
const store = async (table, query, body) => {
  if (!supabaseUrl || !supabaseKey) return null;
  const u = new URL('/rest/v1/'+table,supabaseUrl);
  if (query) u.search=query;
  const response = await fetch(u,{
    redirect:'error',signal:AbortSignal.timeout(12000),
    headers:{apikey:supabaseKey,Authorization:'Bearer '+supabaseKey,'Content-Type':'application/json',Prefer:'return=minimal'},
    ...(body?{method:'POST',body:JSON.stringify(body)}:{}),
  });
  if (!response.ok) throw new Error('Systems DB returned '+response.status);
  return body?null:response.json();
};

async function checkPage(path) {
  try {
    const url = origin+path;
    const response = await fetch(url,{signal:AbortSignal.timeout(9000),redirect:'error'});
    const markup = await response.text();
    const canonical = markup.includes(`rel="canonical" href="${url}"`);
    const ld = /<script type="application\/ld\+json">([^<]+)<\/script>/.exec(markup);
    const schema = ld && JSON.parse(ld[1]);
    return {path,status:response.status,canonical,schemaOk:!!schema?.['@graph']?.some(node=>node['@type']==='BreadcrumbList'),title:/<title>([^<]+)<\/title>/.test(markup)};
  } catch {
    return {path,status:'request failed',canonical:false,schemaOk:false,title:false};
  }
}
const health = [];
for (let offset=0;offset<roots.length;offset+=4) health.push(...await Promise.all(roots.slice(offset,offset+4).map(checkPage)));
const sitemaps=['/sitemap.xml','/systems-images.xml'];
const sitemapStatus = await Promise.all(sitemaps.map(async path=>{
  try {
    const response=await fetch(origin+path,{redirect:'error',signal:AbortSignal.timeout(9000)});
    const body=await response.text();
    return {path,status:response.status,xml:body.includes('<urlset')&&body.includes('</urlset>'),
      hasEntries:body.includes('<url>'),founderListed:body.includes(origin+'/founder</loc>')};
  } catch {return {path,status:'request failed',xml:false,hasEntries:false};}
}));

async function checkPublishedImages() {
  if (!supabaseUrl || !supabaseKey) return [];
  const images = await store('systems_photos','select=id,filename&published=eq.true&order=updated_at.desc&limit=5');
  return Promise.all(images.map(async image => {
    const url=new URL(`/storage/v1/object/public/systems-published/${encodeURIComponent(image.id)}/800-${encodeURIComponent(image.filename)}`,supabaseUrl);
    try {
      const response=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(9000)});
      if(!response.ok || !response.headers.get('content-type')?.startsWith('image/webp')) return {id:image.id,status:'Missing or invalid image type'};
      const data=Buffer.from(await response.arrayBuffer());
      if(data.length<12 || data.length>8388608 || data.toString('ascii',0,4)!=='RIFF' || data.toString('ascii',8,12)!=='WEBP'
        || data.readUInt32LE(4)+8!==data.length) return {id:image.id,status:'Invalid WebP container'};
      for(let offset=12;offset<data.length;){
        if(offset+8>data.length)return {id:image.id,status:'Invalid WebP chunk'};
        const type=data.toString('ascii',offset,offset+4);
        if(type==='EXIF'||type==='XMP ')return {id:image.id,status:'Metadata requires review'};
        const length=data.readUInt32LE(offset+4);
        offset+=8+length+(length%2);
        if(offset>data.length)return {id:image.id,status:'Invalid WebP chunk length'};
      }
      return {id:image.id,status:'Passed WebP and metadata checks'};
    } catch {return {id:image.id,status:'Image request failed'};}
  }));
}

async function updateSnapshot() {
  if (!refreshUrl || !supabaseUrl || !supabaseKey) return 'No deployment hook configured.';
  const hook=new URL(refreshUrl);
  if (hook.protocol!=='https:' || hook.username || hook.password) throw new Error('Deploy hook must be an HTTPS secret.');
  const last=(await store('systems_search_reports','select=created_at,report&provider=eq.systems-maintenance&order=created_at.desc&limit=1'))?.[0];
  const since=last?.report?.snapshotCutoff ?? '1970-01-01T00:00:00Z';
  snapshotCutoff=since;
  if (last && Date.now()-Date.parse(last.created_at)<6*3600_000) return 'A snapshot was checked within six hours.';
  const now=new Date().toISOString();
  const tables=['systems_documents','systems_hardware','systems_photos','systems_media'];
  const changes=await Promise.all(tables.map(table=>store(table,`select=updated_at&updated_at=gt.${encodeURIComponent(since)}&updated_at=lte.${encodeURIComponent(now)}&limit=1`)));
  const due=await store('systems_documents',`select=publish_at&classification=eq.public&state=in.(scheduled,published)&publish_at=gt.${encodeURIComponent(since)}&publish_at=lte.${encodeURIComponent(now)}&limit=1`);
  if (changes.some(rows=>rows?.length) || due?.length || !last) {
    const response=await fetch(hook,{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000)});
    if (!response.ok) throw new Error('Deployment hook returned '+response.status);
    snapshotCutoff=now;
    return 'Deployment hook accepted a refresh. Check the host deployment status.';
  }
  snapshotCutoff=now;
  return 'No editorial changes or due publications.';
}

async function googleToken() {
  const account=JSON.parse(credentials);
  const scope='https://www.googleapis.com/auth/webmasters'+(allowSubmission?'':'.readonly');
  const issued=Math.floor(Date.now()/1000);
  const encode=value=>Buffer.from(JSON.stringify(value)).toString('base64url');
  const endpoint='https://oauth2.googleapis.com/token';
  const unsigned=encode({alg:'RS256',typ:'JWT'})+'.'+encode({iss:account.client_email,scope,aud:endpoint,iat:issued,exp:issued+900});
  const assertion=unsigned+'.'+createSign('RSA-SHA256').update(unsigned).sign(account.private_key,'base64url');
  const response=await fetch(endpoint,{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion}),redirect:'error',signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error('Google OAuth returned '+response.status);
  return (await response.json()).access_token;
}

async function searchConsole() {
  if (!googleProperty || !credentials) return {status:'Search Console authorization is unavailable.'};
  if (![origin+'/', 'sc-domain:cridergpt.com'].includes(googleProperty)) throw new Error('Unexpected Search Console property.');
  const token=await googleToken();
  let requests=0;
  const base='https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(googleProperty);
  async function google(url,method='GET',body) {
    for(let attempt=0;attempt<2;attempt++){
      if (++requests > 20) throw new Error('Search Console request budget reached.');
      const response=await fetch(url,{method,redirect:'error',signal:AbortSignal.timeout(12000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:body&&JSON.stringify(body)});
      if(response.ok)return response.status===204?null:response.json();
      if(attempt || response.status<500 && response.status!==429) return {error:'HTTP '+response.status};
      await new Promise(resolve=>setTimeout(resolve,1800));
    }
  }
  const day = offset=>new Date(Date.now()-offset*86400000).toISOString().slice(0,10);
  const period={startDate:day(30),endDate:day(3)};
  const query=async type=>await google(base+'/searchAnalytics/query','POST',{...period,type,dimensions:['query'],rowLimit:25,dataState:'final',
    dimensionFilterGroups:[{filters:[{dimension:'page',operator:'includingRegex',expression:'^https://cridergpt\\.com/(systems|founder|technology|research|projects|newsroom|history|press)(/|$)'}]}]});
  const web=await query('web');
  const image=await query('image');
  const indexing=[];
  for (const path of ['/founder','/systems/cg-ai-01','/technology/compute-engine']) {
    const result=await google('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect','POST',{inspectionUrl:origin+path,siteUrl:googleProperty});
    const status=result?.inspectionResult?.indexStatusResult;
    indexing.push({path,...(status?{verdict:status.verdict,coverage:status.coverageState,robots:status.robotsTxtState,lastCrawl:status.lastCrawlTime}:{error:result?.error??'Unavailable'})});
  }
  const listing=await google(base+'/sitemaps');
  const submission=[];
  if(allowSubmission && listing && !listing.error) {
    for(const sitemap of sitemapStatus.filter(item=>item.xml&&item.hasEntries&&(item.path!=='/sitemap.xml'||item.founderListed))) {
      const url=origin+sitemap.path;
      if(!listing.sitemap?.some(item=>item.path===url)) submission.push({path:sitemap.path,result:await google(base+'/sitemaps/'+encodeURIComponent(url),'PUT')??'Submitted'});
    }
  }
  return {status:'Search Console connected',period,requests,web: web?.rows??web?.error??[],image:image?.rows??image?.error??[],indexing,
    sitemaps:listing?.sitemap?.filter(item=>sitemaps.some(path=>item.path===origin+path))??listing?.error??[],submission};
}

let snapshotCutoff;
let snapshot, search, images=[], failed=false;
try {snapshot=await updateSnapshot();} catch(error) {snapshot=error.message;failed=true;}
try {search=await searchConsole();} catch(error) {search={status:error.message};failed=true;}
try {images=await checkPublishedImages();} catch {failed=true;}
if(images.some(image=>image.status!=='Passed WebP and metadata checks'))failed=true;
const unhealthy=health.filter(page=>page.status!==200||!page.canonical||!page.schemaOk||!page.title);
const report={health,sitemapStatus,images,snapshot,snapshotCutoff,search};
await store('systems_search_reports',null,{provider:'systems-maintenance',status:failed||unhealthy.length?'Needs review':'OK',report});
const summary=`Systems health: ${health.length-unhealthy.length}/${health.length} routes passed. ${search.status} ${snapshot}`;
console.log(summary);
if(process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY,summary+'\n');
if(failed||unhealthy.length)process.exitCode=1;
