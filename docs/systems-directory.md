# CriderGPT Systems directory

## Deployment

1. Apply the additive `systems_directory` migration to the existing CriderGPT Supabase project through the established migration workflow. The migration uses the existing `public.has_role` administrator check. The admin UI uses the signed-in Supabase session.
2. Set `SYSTEMS_SUPABASE_URL` and `SYSTEMS_SUPABASE_PUBLIC_KEY` in the website build environment. Use the publishable or anonymous key. The prerender fetches published rows only. With neither variable set, the build uses the founder-supplied seed profile and produces a directory with no database content.
3. Build the existing app with `npm run build`. Systems routes publish as prebuilt HTML under `dist/systems`. Configure clean URLs to serve each matching `index.html` before the app's SPA fallback. The included Vercel rewrite configuration does this on Vercel. Verify the actual Lovable host honors equivalent routing before releasing.
4. Verify the five public routes, one regular signed-in workflow, a non-admin account, and an administrator on the preview deployment. Upload a founder-supplied draft, review the private preview, publish and rebuild. Confirm the stable image URL, both WebP sizes, JSON-LD, image sitemap and link rendering before releasing. Repeat with a controlled unpublish and rebuild.
5. In Google Search Console, verify ownership of `cridergpt.com` with the property's supported DNS or URL-prefix method. The repository already contains a Google HTML verification file. Confirm it belongs to the intended property before relying on it. Submit `/sitemap.xml` and submit `/systems-images.xml` after the gallery has approved photos. Search Console verification and sitemap submission require access to the property.

## Editorial workflow

The admin panel's **Systems Management** tab edits hardware records, receives WebP photo drafts and accepts manually imported HTTPS source links. Draft originals never leave the browser. Canvas re-encoding removes original EXIF and GPS data. Examine the rendered pixels for labels, credentials, screens, serial numbers, identifiable home details and other sensitive information before approving a photo. Check source identity and publication rights before publishing external references. Media entries link to the source. Photo captions, alt text and attribution are supplied by the administrator.

Photo publishing copies approved variants to public Storage. Unpublishing removes those variants. The site host must rebuild and publish following any publication change to update prerendered pages, metadata and sitemap entries. Cached copies already downloaded by third parties may persist. The public build is deliberately deferred if configured database reads fail.

## Discovery

The scheduled GitHub workflow uses the official repository search API, runs daily after it reaches the default branch, and stores matching links in the pending review list. Set repository variable `SYSTEMS_SUPABASE_URL` and the restricted GitHub Actions secret `SYSTEMS_SUPABASE_SERVICE_KEY` for server-side ingestion. Do not use that key in the browser or website build. An optional `SYSTEMS_GITHUB_SEARCH_TOKEN` can raise rate limits. `SYSTEMS_DISCOVERY_MAX_REQUESTS` caps attempted GitHub requests including retries at a maximum of 30 per run. The GitHub API has no per-query charge in this configuration. The dashboard shows recent run details and pending items.

Manual import works without search-provider credentials once the migration is applied. Google, LinkedIn, TikTok and YouTube connectors, external administrator notifications, automatic content-triggered rebuilds, and Search Console API status are not implemented in this branch. Link checks are implemented for supported published GitHub repository URLs. Review other platforms manually until their authorized APIs are integrated.

## Rollback

Restore the preceding site build to remove the directory and navigation. Keep the additive database and Storage records for recovery. Remove public objects through the admin workflow if a photo must be withdrawn. Disable the scheduled workflow separately if rolling back discovery.
