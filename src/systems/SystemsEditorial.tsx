import { useEffect, useState, type FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const db: SupabaseClient = supabase;
const kinds = ["founder", "technology", "research", "benchmark", "project", "news", "milestone", "press"];
type Classification = "public" | "internal" | "confidential";
type State = "draft" | "scheduled" | "published" | "archived";
type Document = {
  id?: string; kind: string; slug: string; title: string; summary: string; author: string;
  classification: Classification; state: State; publish_at: string | null;
  hardware_slug: string | null; photo_ids: string[]; content: Record<string, unknown>;
};
type Revision = { id: number; recorded_at: string; operation: string; snapshot: Document };
type SearchReport = { created_at: string; provider: string; status: string; report: Record<string, unknown> };
const empty: Document = {
  kind: "research", slug: "", title: "", summary: "", author: "Jessie Crider",
  classification: "internal", state: "draft", publish_at: null, hardware_slug: null, photo_ids: [],
  content: { status: "Experimental", sections: [{ title: "Overview", text: "" }] },
};
const field = "rounded border bg-background p-2";
const button = "rounded border px-3 py-2 disabled:opacity-50";

export function SystemsEditorial() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [photos, setPhotos] = useState<{id:string;title:string}[]>([]);
  const [hardware, setHardware] = useState<string[]>([]);
  const [report, setReport] = useState<SearchReport>();
  const [draft, setDraft] = useState<Document>(empty);
  const [body, setBody] = useState(JSON.stringify(empty.content, null, 2));
  const [history, setHistory] = useState<Revision[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(false);

  const showError = (error: unknown) => setMessage((error as {message?: string})?.message ?? "Operation failed.");
  async function refresh() {
    const [items, images, nodes, reports] = await Promise.all([
      db.from("systems_documents").select("*").order("updated_at", {ascending:false}),
      db.from("systems_photos").select("id,title").eq("published", true).order("title"),
      db.from("systems_hardware").select("slug").order("slug"),
      db.from("systems_search_reports").select("created_at,provider,status,report").order("created_at", {ascending:false}).limit(1),
    ]);
    for (const result of [items,images,nodes,reports]) if (result.error) throw result.error;
    setDocuments(items.data ?? []);
    setPhotos(images.data ?? []);
    setHardware((nodes.data ?? []).map(row => row.slug));
    setReport(reports.data?.[0]);
  }
  useEffect(() => {
    refresh().catch(showError);
  }, []);

  function select(row: Document) {
    setDraft(row);
    setBody(JSON.stringify(row.content, null, 2));
    setHistory([]);
    setPreview(false);
  }

  async function loadHistory() {
    if (!draft.id) return;
    const result = await db.from("systems_document_history").select("id,recorded_at,operation,snapshot")
      .eq("document_id",draft.id).order("recorded_at",{ascending:false}).limit(20);
    if (result.error) throw result.error;
    setHistory(result.data ?? []);
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const parsed: unknown = JSON.parse(body);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Document sections must be a JSON object.");
      const publicState = draft.state === "published" || draft.state === "scheduled";
      if (publicState && draft.classification !== "public") throw new Error("Only public information can be approved for publication.");
      const timestamp = draft.publish_at ? new Date(draft.publish_at) : null;
      if (draft.state === "scheduled" && (!timestamp || !Number.isFinite(+timestamp) || +timestamp <= Date.now())) {
        throw new Error("Set a future publication time for this scheduled document.");
      }
      if (publicState && !window.confirm("Confirm that these claims, dates, links, photos and metadata are approved for public release.")) return;
      const {id,kind,slug,title,summary,author,classification,state,hardware_slug,photo_ids} = draft;
      const values = {
        kind, slug, title, summary, author, classification, state, hardware_slug, photo_ids, content: parsed,
        publish_at: publicState ? (state === "scheduled" ? timestamp!.toISOString() : (timestamp && +timestamp <= Date.now() ? timestamp.toISOString() : new Date().toISOString())) : null,
      };
      const query = id ? db.from("systems_documents").update(values).eq("id",id) : db.from("systems_documents").insert(values);
      const result = await query.select("*").single();
      if (result.error) throw result.error;
      select(result.data);
      await refresh();
      setMessage(publicState ? "Approved. The next configured deployment refreshes the public pages and feeds." : "Saved privately.");
    } catch (error) {
      showError(error);
    } finally {
      setLoading(false);
    }
  }

  return <section className="space-y-5 rounded border p-4">
    <h3 className="text-xl font-semibold">Public documentation and brand</h3>
    <p role="status">{message}</p>
    <div className="flex flex-wrap gap-2">
      <button type="button" className={button} onClick={() => select(empty)}>New document</button>
      <select className={field} aria-label="Open document" value={draft.id ?? ""} onChange={event => {
        select(documents.find(row => row.id===event.target.value) ?? empty);
      }}>
        <option value="">Select an existing document</option>
        {documents.map(row=><option value={row.id} key={row.id}>{row.kind} · {row.title} · {row.state}</option>)}
      </select>
    </div>
    <form onSubmit={save} className="grid max-w-3xl gap-3">
      <label className="grid gap-1">Document type<select className={field} value={draft.kind} disabled={!!draft.id}
        onChange={event=>setDraft({...draft,kind:event.target.value,slug:event.target.value==="founder"?"jessie-crider":""})}>
        {kinds.map(kind=><option key={kind}>{kind}</option>)}</select></label>
      {(["slug","title","summary","author"] as const).map(key=><label className="grid gap-1" key={key}>{key}
        <input className={field} required value={draft[key]} maxLength={key==="summary"?600:key==="title"?180:key==="author"?120:80}
          readOnly={key==="slug" && (!!draft.id || draft.kind==="founder")}
          onChange={event=>setDraft({...draft,[key]:event.target.value})}/>
      </label>)}
      <label className="grid gap-1">Information classification
        <select className={field} value={draft.classification} onChange={event=>{
          const classification=event.target.value as Classification;
          setDraft({...draft,classification,state:classification==="public"?draft.state:"draft"});
        }}><option>internal</option><option>confidential</option><option>public</option></select>
      </label>
      <label className="grid gap-1">Publication state
        <select className={field} value={draft.state} onChange={event=>setDraft({...draft,state:event.target.value as State})}>
          <option>draft</option><option>archived</option>
          <option disabled={draft.classification!=="public"}>scheduled</option>
          <option disabled={draft.classification!=="public"}>published</option>
        </select>
      </label>
      {draft.state==="scheduled" && <label className="grid gap-1">Publish date and time in ISO 8601 with timezone
        <input className={field} required placeholder="2027-01-15T14:00:00Z" value={draft.publish_at ?? ""}
          onChange={event=>setDraft({...draft,publish_at:event.target.value})}/></label>}
      <label className="grid gap-1">Associated hardware
        <select className={field} value={draft.hardware_slug ?? ""} onChange={event=>setDraft({...draft,hardware_slug:event.target.value||null})}>
          <option value="">No hardware association</option>
          {hardware.map(slug=><option key={slug}>{slug}</option>)}
        </select>
      </label>
      <label className="grid gap-1">Approved photography
        <select className={field} multiple value={draft.photo_ids} onChange={event=>setDraft({...draft,photo_ids:Array.from(event.target.selectedOptions,option=>option.value)})}>
          {photos.map(photo=><option key={photo.id} value={photo.id}>{photo.title}</option>)}
        </select>
      </label>
      <label className="grid gap-1">Content and metadata
        <textarea className={field+" font-mono"} rows={12} value={body} onChange={event=>setBody(event.target.value)} spellCheck={false}/>
      </label>
      <p>Use sections, links, verified sameAs URLs, methodology, measurements and limitations as applicable. Use the summary as the search description. Keep credentials out of the editor.</p>
      <div className="flex flex-wrap gap-2">
        <button className={button} disabled={loading}>Save document</button>
        <button className={button} type="button" onClick={()=>setPreview(!preview)}>{preview?"Hide":"Show"} private preview</button>
        <button className={button} type="button" disabled={!draft.id} onClick={()=>void loadHistory().catch(showError)}>Load revision history</button>
      </div>
    </form>
    {preview && <article className="rounded border p-4"><h4 className="font-semibold">{draft.title}</h4><p>{draft.summary}</p><pre className="whitespace-pre-wrap break-words">{body}</pre></article>}
    {history.length>0 && <ul>{history.map(revision=><li className="flex items-center gap-2 py-1" key={revision.id}>
      {new Date(revision.recorded_at).toISOString()} · {revision.operation} · {revision.snapshot.title}
      <button className={button} type="button" onClick={()=>select({...revision.snapshot,state:"draft",publish_at:null})}>Restore as draft</button>
    </li>)}</ul>}
    <section className="space-y-2">
      <h4 className="font-semibold">Search visibility</h4>
      {report ? <><p>{report.provider} · {report.status} · {report.created_at}</p>
        <pre className="whitespace-pre-wrap break-words rounded border p-3">{JSON.stringify(report.report,null,2)}</pre></>
        : <p>No authorized search report is available.</p>}
    </section>
  </section>;
}
