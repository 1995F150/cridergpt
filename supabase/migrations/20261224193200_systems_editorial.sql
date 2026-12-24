create table public.systems_documents (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('founder','technology','research','benchmark','project','news','milestone','press')),
  slug text not null check (slug ~ '^[a-z][a-z0-9-]{1,79}$'),
  title text not null check (length(btrim(title)) between 1 and 180),
  summary text not null check (length(btrim(summary)) between 1 and 600),
  author text not null default 'Jessie Crider' check (length(btrim(author)) between 1 and 120),
  classification text not null default 'internal' check (classification in ('public','internal','confidential')),
  state text not null default 'draft' check (state in ('draft','scheduled','published','archived')),
  publish_at timestamptz,
  hardware_slug text references public.systems_hardware(slug),
  photo_ids uuid[] not null default '{}' check (cardinality(photo_ids) <= 24),
  content jsonb not null default '{}' check (jsonb_typeof(content) = 'object' and octet_length(content::text) <= 64000),
  updated_at timestamptz not null default now(),
  unique (kind, slug),
  check (kind <> 'founder' or slug = 'jessie-crider'),
  check (state not in ('scheduled','published') or (
    classification = 'public' and publish_at is not null
    and concat_ws(' ', title, summary, author, content::text) !~* '-----BEGIN [A-Z ]*PRIVATE KEY-----|Bearer[[:space:]]+[A-Za-z0-9_.-]{15,}|(api[_ -]?key|password|secret|access[_ -]?token)\s*[:=]\s*["'']?[A-Za-z0-9_.-]{8,}|(^|[^0-9.])((127|10)\.[0-9]{1,3}\.|192\.168\.|172\.(1[6-9]|2[0-9]|3[01])\.|100\.(6[4-9]|[7-9][0-9]|1[01][0-9]|12[0-7])\.)[0-9]{1,3}\.[0-9]{1,3}([^0-9.]|$)|https?://localhost([/:"]|$)'
  ))
);

alter table public.systems_documents enable row level security;
grant select on public.systems_documents to anon, authenticated;
grant insert, update on public.systems_documents to authenticated;
grant select, insert, update on public.systems_documents to service_role;
create policy systems_live_documents on public.systems_documents for select to anon, authenticated
using (classification = 'public' and state in ('scheduled','published') and publish_at <= now());
create policy systems_editorial_admin_read on public.systems_documents for select to authenticated
using (public.has_role((select auth.uid()), 'admin'));
create policy systems_editorial_admin_insert on public.systems_documents for insert to authenticated
with check (public.has_role((select auth.uid()), 'admin'));
create policy systems_editorial_admin_update on public.systems_documents for update to authenticated
using (public.has_role((select auth.uid()), 'admin'))
with check (public.has_role((select auth.uid()), 'admin'));

create table public.systems_document_history (
  id bigint generated always as identity primary key,
  document_id uuid not null references public.systems_documents(id),
  actor uuid,
  operation text not null check (operation in ('INSERT','UPDATE')),
  recorded_at timestamptz not null default now(),
  snapshot jsonb not null
);
create index systems_document_history_lookup on public.systems_document_history (document_id, recorded_at desc);
alter table public.systems_document_history enable row level security;
revoke all on public.systems_document_history from anon, authenticated;
grant select on public.systems_document_history to authenticated;
create policy systems_editorial_admin_history on public.systems_document_history for select to authenticated
using (public.has_role((select auth.uid()), 'admin'));

create schema if not exists systems_private;
revoke all on schema systems_private from public, anon, authenticated;
create function systems_private.record_document_history() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.systems_document_history (document_id, actor, operation, snapshot)
  values (new.id, auth.uid(), tg_op, to_jsonb(new));
  return new;
end
$$;
revoke all on function systems_private.record_document_history() from public, anon, authenticated;
create trigger systems_editorial_timestamp before update on public.systems_documents
for each row execute function public.systems_stamp_update();
create trigger systems_editorial_history after insert or update on public.systems_documents
for each row execute function systems_private.record_document_history();

create table public.systems_search_reports (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  provider text not null,
  status text not null,
  report jsonb not null check (octet_length(report::text) <= 100000)
);
alter table public.systems_search_reports enable row level security;
revoke all on public.systems_search_reports from anon, authenticated;
grant select on public.systems_search_reports to authenticated;
grant select, insert on public.systems_search_reports to service_role;
create policy systems_admin_search_reports on public.systems_search_reports for select to authenticated
using (public.has_role((select auth.uid()), 'admin'));

-- Curated public catalog sourced from existing project records.
insert into public.systems_documents (kind, slug, title, summary, classification, state, publish_at, hardware_slug, content)
select kind, slug, title, summary, 'public', 'published', now(), hardware_slug, content
from jsonb_to_recordset($catalog$[{"kind":"founder","slug":"jessie-crider","title":"Jessie Crider","summary":"Founder and independent AI developer of CriderGPT, based in Wytheville, Virginia, United States.","content":{"sections":[{"title":"Professional work","text":"Jessie Crider develops AI assistants, full-stack applications, and self-hosted computing infrastructure. His work also includes agricultural software, livestock identification technology, and experiments with game modifications and integrations."},{"title":"Development history","text":"Project records place initial development in June 2025 and the public launch in July 2025. Later work expanded into native applications, local model inference, GPU computing and safety engineering."}]}},{"kind":"technology","slug":"compute-engine","title":"CriderGPT Universal Compute Engine","summary":"A Vulkan compute framework for testing AI workloads on accessible consumer graphics hardware.","content":{"status":"Experimental","sections":[{"title":"GPU execution","text":"The framework dispatches SPIR-V compute shaders through Vulkan. Workload inputs and output buffers are managed on the host. Tests compare selected GPU operations with reference calculations and record the device and execution scope."},{"title":"AI workloads","text":"A limited Radeon RX 580 validation covered fixture operations and hybrid adapter-update work. Model, loss, and adapter operations can run on different compute backends. GPU memory budgets, workload scheduling, and optimization remain workload-specific. Local inference integration and cross-vendor coverage are separate validation goals."}],"compatibility":[{"device":"AMD Radeon RX 580","status":"Verified","scope":"Bounded Vulkan fixture operations and separate hybrid adapter pilot"},{"device":"Other AMD Vulkan GPUs","status":"Untested","scope":"Validate each workload and device individually"},{"device":"Intel graphics","status":"Planned","scope":"No verified result in the reviewed records"},{"device":"NVIDIA graphics","status":"Planned","scope":"No verified result in the reviewed records"}]}},{"kind":"technology","slug":"local-first-ai","title":"Local-first AI","summary":"Self-hosted inference and research with explicit routing, safety controls, and authorized cloud fallback.","content":{"status":"Active development","sections":[{"title":"Request lifecycle","text":"Applications submit authorized requests to the backend. The routing layer can select a registered local compute service or an authorized provider where policy allows. Human operators retain control over release and recovery."},{"title":"Operational goals","text":"Locally maintained compute helps control where workloads run and reduces provider dependence. External backend and AI services remain part of the architecture. Capacity, failover and safety are validated separately for each route."}],"diagram":["Web and native apps","Authorized backend","Routing and safety controls","Local compute or approved provider"]}},{"kind":"technology","slug":"model-training","title":"Model training","summary":"Controlled model adaptation and checkpoint evaluation for local AI workloads.","content":{"status":"Experimental","sections":[{"title":"Training lifecycle","text":"Start with a pinned base checkpoint and curated training data, then evaluate the new revision against held-out capability and safety checks. Approved weight changes are staged separately from production inference."},{"title":"Adapter research","text":"Hybrid GPU adapter tests validate bounded operations with a CPU reference. Full training compatibility depends on model architecture, runtime, memory and the specific GPU execution path."}]}},{"kind":"technology","slug":"inference","title":"Inference","summary":"Local model execution, versioned deployments, and independent safety enforcement.","content":{"status":"Active development","sections":[{"title":"Release controls","text":"Record the actual model revision serving each route. Validate performance, policy enforcement and rollback before a public release. Private experimental checkpoints can be evaluated independently of public availability."}]}},{"kind":"technology","slug":"benchmarks","title":"Engineering benchmarks","summary":"Measured results with test context and clear limits on interpretation.","content":{"status":"Measured experiments","sections":[{"title":"Reading the results","text":"Compute microbenchmarks, inference throughput and training throughput measure different workloads. Compare only compatible conditions and check the evaluation scope for every result."}]}},{"kind":"technology","slug":"application-infrastructure","title":"Application infrastructure","summary":"The application, authentication and service interfaces that connect CriderGPT tools to its compute infrastructure.","content":{"status":"Active development","sections":[{"title":"Service boundaries","text":"Web and native clients share account and application workflows. Separate backend and compute services can evolve independently. Public documentation describes logical components and omits operational network details."}]}},{"kind":"research","slug":"vulkan-adapter-research","title":"Vulkan adapter validation on consumer graphics","summary":"An engineering note on bounded compute and hybrid adapter experiments.","content":{"status":"Experimental findings","methodology":"Run selected Vulkan fixture operations and compare their output to a CPU reference. Evaluate a separated hybrid adapter update in a separate test.","hardware":"AMD Radeon RX 580","results":"The fixture run recorded verified operations on the RX 580. The benchmark directory lists the measured timings for that specific fixture.","limitations":"The fixture does not establish model inference, full GPU training or cross-vendor compatibility."}},{"kind":"benchmark","slug":"rx-580-vulkan-fixture","title":"RX 580 Vulkan compute fixture","summary":"Measured latency for a small, validated synthetic compute fixture.","hardware_slug":null,"content":{"status":"Measured experimental result","hardware":"AMD Radeon RX 580","backend":"Vulkan (RADV)","methodology":"Measure wall-clock and GPU submission-and-wait time for the same bounded fixture; report the medians independently.","limitations":"Neither timing is model inference or training throughput. Memory, power and temperature were not measured for this result record.","measurements":[{"label":"Median wall clock","value":28.842047,"unit":"ms","type":"Measured"},{"label":"Median GPU submit and wait","value":0.268341,"unit":"ms","type":"Measured"}],"test_date":"2026-12-10"}},{"kind":"project","slug":"cridergpt-ai","title":"CriderGPT AI assistant","summary":"The CriderGPT assistant and its web, mobile, and agricultural tools.","content":{"status":"Public project","links":[{"label":"CriderGPT website","url":"https://cridergpt.com/"}]}},{"kind":"project","slug":"cridergpt-engine","title":"CriderGPT Engine","summary":"The service software for routing chat and connecting application workloads to model runtimes.","content":{"status":"Active development"}},{"kind":"project","slug":"universal-compute-engine","title":"Universal Compute Engine","summary":"CriderGPT’s Vulkan GPU compute research framework.","content":{"status":"Experimental"}},{"kind":"project","slug":"cridergpt-systems","title":"CriderGPT Systems","summary":"The hardware and physical computing initiative behind the CriderGPT engineering directory.","content":{"status":"Active development"}},{"kind":"project","slug":"cg-ai-01","title":"AI Compute Node 01","summary":"CG-AI-01 is the first registered CriderGPT Systems hardware profile.","content":{"status":"Registered hardware","links":[{"label":"Official hardware profile","url":"https://cridergpt.com/systems/cg-ai-01"}]}},{"kind":"project","slug":"livestock-smart-id","title":"Livestock Smart ID","summary":"NFC livestock identification and supporting agricultural records workflows.","content":{"status":"Implemented","links":[{"label":"Smart ID store","url":"https://cridergpt.com/store"}]}},{"kind":"project","slug":"agricultural-tools","title":"Agricultural software","summary":"CriderGPT’s agricultural information and record-keeping tools.","content":{"status":"Development and implemented tools"}},{"kind":"project","slug":"native-applications","title":"Native applications","summary":"Mobile client development alongside the existing web application.","content":{"status":"Development"}},{"kind":"press","slug":"organization","title":"Official organization description","summary":"CriderGPT is an independent AI and software project founded by Jessie Crider in Wytheville, Virginia. CriderGPT Systems documents its hardware and computing work.","content":{"sections":[{"title":"Asset usage","text":"The downloadable logo identifies CriderGPT. Copyright remains with the owner. Obtain separate permission for uses beyond identifying or reporting on the project."}]}}]$catalog$::jsonb) as item(kind text, slug text, title text, summary text, hardware_slug text, content jsonb);
