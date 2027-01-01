import type { Plugin } from 'vite';
import { build } from 'esbuild';
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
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
      const cacheDir = path.resolve('node_modules/.cache/cridergpt-seo');
      await mkdir(cacheDir, { recursive: true });
      const outfile = path.join(cacheDir, 'render.mjs');
      await build({ entryPoints: ['src/seo/renderPublicPages.tsx'], outfile, bundle: true, platform: 'node', format: 'esm', packages: 'external', jsx: 'automatic', alias: { '@': path.resolve('src') }, loader: { '.css': 'empty' },
        plugins: [{ name: 'no-runtime-services', setup(builder) {
          builder.onResolve({ filter: /integrations\/supabase\/client|components\/consent\/ConsentManager/ }, args => ({ path: args.path, namespace: 'seo-safe' }));
          builder.onLoad({ filter: /.*/, namespace: 'seo-safe' }, () => ({ contents: 'export const supabase = new Proxy({}, {get(){ throw new Error("Live services are forbidden during public prerendering"); }}); export function openCookieSettings() {}', loader: 'js' }));
        } }],
      });
      try {
        const { renderPublicPages } = await import(pathToFileURL(outfile).href + `?v=${Date.now()}`);
        const pages = renderPublicPages();
        if (pages.length > MAX_PRERENDER_PAGES) throw new Error('Public output limit exceeded');
        const template = await readFile(path.join(outDir, 'index.html'), 'utf8');
        // Only replace page metadata; keep consent defaults, icons, stylesheet and app scripts.
        const shell = template.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '')
          .replace(/<meta\b[^>]*(?:name=["'](?:description|robots|twitter:[^"']+)["']|property=["']og:[^"']+["'])[^>]*>/gi, '')
          .replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi, '')
          .replace(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
        for (const page of pages) {
          if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(page.path)) throw new Error('Unsafe output path');
          const dest = page.path === '/' ? outDir : path.join(outDir, page.path.slice(1));
          await mkdir(dest, { recursive: true });
          const html = shell.replace('</head>', `${page.head}\n</head>`).replace(/<div id="root"><\/div>/, `<div id="root">${page.body}</div>`);
          await writeFile(path.join(dest, 'index.html'), html);
        }
        console.log(`Prerendered ${pages.length} session-free public pages.`);
      } finally { await rm(cacheDir, { recursive: true, force: true }); }
    },
  };
}
