# Project architecture

- Keep public product-history milestones in `src/data/cridergptTimeline.json`; the public timeline derives years, ordering, and review date from this source so later entries do not require page redesigns.
- Keep the public product-history route separate from the authenticated activity timeline; product milestones must not expose personal activity or private financial records.
- Public history uses documented dates and explicit development/validation states; never infer releases, completed capabilities, or spending from plans.