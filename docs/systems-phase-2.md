# CriderGPT Systems Phase II engineering report

## Routes and sources

The Phase I Vite prerender now also builds `/founder`, `/technology` and its six requested profiles, `/research`, `/projects`, `/newsroom`, `/history`, and `/press`. Approved entries get permanent detail routes under their directories. Benchmark details live under `/technology/benchmarks/`. Newsroom RSS and Atom use approved announcements only. The site sitemap includes these routes, and the existing image sitemap includes published photos attached to editorial entries.

The baseline founder dates and milestones come from `src/data/cridergptTimeline.json`. The RX 580 published fixture summary uses the reviewed Universal Compute Vulkan audit record: 28.842047 ms median wall time and 0.268341 ms median GPU submit-and-wait time. The raw internal audit is excluded. The numbers describe two timings of a bounded synthetic calculation. There is no corresponding inference or training throughput measurement in that record. Intel and NVIDIA are marked planned. The record does not establish that the test device belongs to CG-AI-01.

The age-at-start detail, direct social profiles, project ownership for Apollo Core and CriderGPT Helper, standalone Farming Simulator product releases, approved portraits, and print-ready press assets require editorial evidence or approved files. The public chronology distinguishes development work and planned milestones. The existing official logo is offered in its available PNG resolution with an explicit scope of use.

## Editorial backend and publishing

`systems_editorial` adds documents, revisions and administrator-only search reports. It reuses Phase I hardware and published photograph IDs and the existing administrator role. Published reads expose only documents marked public with a due publication time. Authenticated non-admin users have the same visibility as anonymous readers. Internal and confidential documents, revisions, and search metrics are excluded from the public build. Revision rows are written by a trigger in a non-exposed schema; clients cannot write directly. The public-build query uses a publishable key and allowlists selected fields. A backend constraint rejects common credential and private-address patterns in public content. Publication requires a human review because detection cannot identify every sensitive detail. Credentials and customer data belong outside the editor.

Systems Management now includes an editorial editor for founder, technology, research, benchmarks, projects, news, milestones and press. Titles and summaries drive SEO. JSON content supports sections, diagrams, links, approved sameAs references, test configuration, structured measurements and limitations. The editor supports private preview, an explicit scheduled publication timestamp, archival, and restoring a saved revision as a draft. Choose only existing approved image records. Administrative preview is a content preview; the release preview should also be checked for final formatting.

Once a document has been public, downstream copies may persist. For an urgent withdrawal, archive the entry and redeploy immediately. The scheduled job is suitable for routine publication, with up to a daily refresh delay and additional deployment time.

## Release and credentials

1. Confirm the Phase I and Phase II migrations are present. The Phase I admin role and both photo buckets remain in place.
2. Set the host build variables `SYSTEMS_SUPABASE_URL` and `SYSTEMS_SUPABASE_PUBLIC_KEY`. Both are required for managed publication. Do not use an elevated key to prerender. An unconfigured local build uses the reviewed public seed.
3. Verify the preview host serves prebuilt HTML at extensionless routes before the SPA fallback. Vite preview and the Vercel adapter have route mappings. The production Lovable hosting path still requires live verification.
4. Configure Actions using `SYSTEMS_SUPABASE_URL` and `SYSTEMS_SUPABASE_SERVICE_KEY` in repository settings. Use a server-only secret for the service key. Optional `SYSTEMS_GITHUB_SEARCH_TOKEN` and `SYSTEMS_DISCOVERY_MAX_REQUESTS` control official GitHub search. Discovered entries are drafts. Public GitHub records receive a bounded link check; other linked platforms need manual verification.
5. Configure `SYSTEMS_DEPLOY_HOOK_URL` as a protected host-owned HTTPS deployment hook to enable the scheduled snapshot refresh. The job checks document changes and due schedules before invoking it. Keep the URL secret.
6. For search reporting, grant a Google service account access to the verified Search Console property, enable the Search Console API, and set `SYSTEMS_SEARCH_CONSOLE_PROPERTY` to `sc-domain:cridergpt.com` or `https://cridergpt.com/`. Store the JSON credential as `SYSTEMS_SEARCH_CONSOLE_SERVICE_ACCOUNT`. Read-only is the default. Set `SYSTEMS_SUBMIT_SITEMAPS=true` only once the site is live and the account is authorized for sitemap submission. Reports show returned web and image queries, impressions, clicks, position, selected page inspection outcomes and sitemap status. Empty data is displayed as unavailable or an empty authorized response. No Google Indexing API is used.
7. Run production smoke checks for direct URLs, feed URLs, public images, existing account/subscription workflows and admin publish/unpublish with an approved photo. Never enable a production AI route as part of this deployment.

## Remaining scope and rollback

Provider integrations beyond GitHub, public-facing media discovery across other platforms, exact-time scheduled releases, and dedicated administrator notifications beyond dashboard activity and Actions status remain open. The editor uses structured JSON for advanced fields. The maintenance job samples up to five published WebP variants for metadata and access. Full-collection image auditing, visual editorial preview parity, and authorized live Search Console tests remain release tasks. No new photo was published for Phase II.

Revert the site deployment to roll the frontend back. Preserve editorial records and version history for recovery. Disable the maintenance workflow or remove its deploy hook to stop scheduled rebuilds. Search Console metrics and operational records should remain in the private administrator view.
