import type { Plugin } from 'vite';
import { build } from 'esbuild';
import { mkdir, mkdtemp, readFile, writeFile, rm, readdir } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Finite, explicit public-content allowlist; no crawl, credentials or network fetches.
const MAX_PRERENDER_PAGES = 100;
export function publicPrerender(): Plugin {
  let outDir: string;
  return {
    name: 'cridergpt-public-prerender', apply: 'build',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir); },
    async closeBundle() {
      await mkdir(path.resolve('node_modules/.cache'), { recursive: true });
      const cacheDir = await mkdtemp(path.resolve('node_modules/.cache/cridergpt-seo-'));
      const outfile = path.join(cacheDir, 'render.cjs');
      await build({ entryPoints: ['src/seo/renderPublicPages.tsx'], outfile, bundle: true, platform: 'node', format: 'cjs', packages: 'external', jsx: 'automatic', alias: { '@': path.resolve('src') }, loader: { '.css': 'empty' },
        plugins: [{ name: 'no-runtime-services', setup(builder) {
          builder.onResolve({ filter: /integrations\/supabase\/client|components\/consent\/ConsentManager/ }, args => ({ path: args.path, namespace: 'seo-safe' }));
          builder.onLoad({ filter: /.*/, namespace: 'seo-safe' }, () => ({ contents: 'export const supabase = new Proxy({}, {get(){ throw new Error("Live services are forbidden during public prerendering"); }}); export function openCookieSettings() {}', loader: 'js' }));
          builder.onResolve({ filter: /contexts\/AuthContext/ }, args => ({ path: args.path, namespace: 'seo-guest' }));
          builder.onLoad({ filter: /.*/, namespace: 'seo-guest' }, () => ({ contents: 'export function useAuth() { return { user: null, session: null, loading: false }; }', loader: 'js' }));
        } }],
      });
      try {
        const { default: renderer } = await import(pathToFileURL(outfile).href);
        const { renderPublicPages, publicSitemapPaths } = renderer;
        const pages: { path: string; body: string; head: string }[] = renderPublicPages();
        if (pages.length > MAX_PRERENDER_PAGES) throw new Error('Public output limit exceeded');
        const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
        // Only replace page metadata; keep consent defaults, icons, stylesheet and app scripts.
        const shell = template.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
          .replace(/<meta\b[^>]*(?:name=["'](?:description|robots|twitter:[^"']+)["']|property=["']og:[^"']+["'])[^>]*>/gi, '')
          .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
          .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
        const infoStyles = (await readdir(path.join(outDir, 'assets'))).filter(file => /^Info-.*\.css$/.test(file));
        for (const page of pages) {
          if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(page.path)) throw new Error('Unsafe output path');
          const dest = page.path === '/' ? outDir : path.join(outDir, page.path.slice(1));
          await mkdir(dest, { recursive: true });
          const extraStyles = page.path === '/info' ? infoStyles.map(file => `<link rel="stylesheet" href="/assets/${file}" />`).join('\n') : '';
          const html = shell.replace('</head>', `${page.head}\n${extraStyles}\n</head>`).replace(/<div id="root"><\/div>/, `<div id="root">${page.body}</div>`);
          await writeFile(path.join(dest, 'index.html'), html);
        }
        await writeFile(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${publicSitemapPaths.map((p: string) => `  <url><loc>https://cridergpt.com${p}</loc></url>`).join('\n')}\n</urlset>\n`);
        console.log(`Prerendered ${pages.length} session-free public pages.`);
      } finally { await rm(cacheDir, { recursive: true, force: true }); }
    },
  };
}
