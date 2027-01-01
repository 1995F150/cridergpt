# Project architecture

- Keep public product-history milestones in `src/data/cridergptTimeline.json`; the public timeline derives years, ordering, and review date from this source so later entries do not require page redesigns.
- Keep investment figures and infrastructure in dated `investmentReports` records alongside milestones; render every report from that source so figures remain editable and additional reports can be added without changing presentation code.
- Keep the public product-history route separate from the authenticated activity timeline; product milestones must not expose personal activity or private financial records.
- Public history uses documented dates and explicit development/validation states; never infer releases, completed capabilities, or spending from plans.
- Derive replacements for legacy subscription model labels from the configured model registry through `planPresentation`; keep fetched prices, limits, and non-model features untouched so presentation updates cannot change entitlements.- Gate every advertising or analytics tag on `canTrack(purpose)` from `src/lib/consent.ts` and render consent UI only through `ConsentManager`; a tag that bypasses it would send data before the visitor's choice.
- Report ad conversions only from a server-confirmed outcome with the amount returned by the confirming function and the checkout session ID as event ID, so reloads and client-side prices cannot inflate counts.

- Keep Index eagerly imported and every other route page loaded with React.lazy inside the shared Routes Suspense boundary, so opening the homepage does not download unrelated pages.

- Generate finite public informational HTML at build time from the allowlist in `src/seo/publicRoutes.ts` and the existing page components; forbid live services in the renderer to prevent authenticated data entering static output. Keep browser authentication and application routing unchanged.
