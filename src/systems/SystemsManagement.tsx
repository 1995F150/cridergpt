import { SystemsEditorial } from "./SystemsEditorial";
import { useEffect, useState, type FormEvent } from "react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import hardwareSeed from "./hardware.json";

const db: SupabaseClient = supabase;
const widths = [800, 1600];
const draftBucket = "systems-drafts";
const publicBucket = "systems-published";
type Profile = typeof hardwareSeed[number];
type Item = { id: string; title: string; filename?: string; published: boolean; url?: string; platform?: string; description?: string };
type ProfileRow = { slug: string; profile: Profile; published: boolean };

function objectPaths(item: Item) {
  if (!item.filename) throw new Error("Missing photo filename.");
  return widths.map(width => `${item.id}/${width}-${item.filename}`);
}

async function toWebp(file: File, limit: number) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 20 * 1024 * 1024) {
    throw new Error("Choose a JPEG, PNG, or WebP image under 20 MB.");
  }
  const image = await createImageBitmap(file);
  try {
    if (image.width * image.height > 60_000_000) throw new Error("The photo exceeds 60 megapixels.");
    const ratio = Math.min(1, limit / image.width, limit / image.height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.width * ratio));
    canvas.height = Math.max(1, Math.round(image.height * ratio));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image processing is unavailable.");
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const output = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/webp", .87));
    if (output?.type !== "image/webp") throw new Error("This browser cannot encode WebP.");
    return output;
  } finally {
    image.close();
  }
}

async function updatePublication(item: Item, kind: "systems_photos" | "systems_media") {
  if (kind === "systems_media") {
    const result = await db.from(kind).update({published: !item.published, verified_at: item.published ? null : new Date().toISOString()}).eq("id", item.id).select("id").single();
    if (result.error) throw result.error;
    return;
  }
  const paths = objectPaths(item);
  if (item.published) {
    const removal = await db.storage.from(publicBucket).remove(paths);
    if (removal.error) throw removal.error;
  } else {
    for (const path of paths) {
      const { data, error } = await db.storage.from(draftBucket).download(path);
      if (error) throw error;
      const upload = await db.storage.from(publicBucket).upload(path, data, { contentType: "image/webp", upsert: true, cacheControl: "300" });
      if (upload.error) throw upload.error;
    }
  }
  const result = await db.from(kind).update({published: !item.published, published_at: item.published ? null : new Date().toISOString()}).eq("id", item.id).select("id").single();
  if (result.error) throw result.error;
}

export function SystemsManagement() {
  const [photos, setPhotos] = useState<Item[]>([]);
  const [media, setMedia] = useState<Item[]>([]);
  const [inventory, setInventory] = useState<ProfileRow[]>([]);
  const [profile, setProfile] = useState<Profile>(hardwareSeed[0]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState("");
  const [logs, setLogs] = useState<{ id: string; created_at: string; provider: string; requests: number; results: number; detail: string }[]>([]);

  async function refresh() {
    const responses = await Promise.all([
      db.from("systems_photos").select("id,title,filename,published").order("updated_at", {ascending: false}),
      db.from("systems_media").select("id,title,published,url,platform,description").order("updated_at", {ascending: false}),
      db.from("systems_hardware").select("slug,profile,published").order("slug"),
      db.from("systems_discovery_log").select("*").order("created_at", {ascending: false}).limit(10),
    ]);
    for (const response of responses) if (response.error) throw response.error;
    setPhotos(responses[0].data ?? []);
    setMedia(responses[1].data ?? []);
    setInventory(responses[2].data ?? []);
    setLogs(responses[3].data ?? []);
  }

  useEffect(() => {
    refresh().catch(error => setStatus(error.message));
  }, []);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setStatus("");
    try {
      await action();
      await refresh();
      setStatus("Saved.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : (error as {message?: string})?.message ?? "Operation failed.");
    } finally {
      setBusy(false);
    }
  }

  function uploadPhotos(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    void run(async () => {
      const files = fields.getAll("files").filter((value): value is File => value instanceof File && value.size > 0);
      if (files.length < 1 || files.length > 12) throw new Error("Choose 1 to 12 photos.");
      for (const file of files) {
        const id = crypto.randomUUID();
        const slug = String(fields.get("hardware_slug"));
        const original = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
        const filename = `cridergpt-${slug}-${original || "hardware-photo"}.webp`;
        const uploaded: string[] = [];
        try {
          for (const width of widths) {
            const path = `${id}/${width}-${filename}`;
            const blob = await toWebp(file, width);
            const result = await db.storage.from(draftBucket).upload(path, blob, {contentType: "image/webp"});
            if (result.error) throw result.error;
            uploaded.push(path);
          }
          const result = await db.from("systems_photos").insert({
            id, filename, hardware_slug: slug, title: String(fields.get("title")),
            alt: String(fields.get("alt")), description: String(fields.get("description")),
            category: String(fields.get("category")), attribution: String(fields.get("attribution")),
            featured: fields.has("featured"), photo_date: fields.get("photo_date") || null,
          });
          if (result.error) throw result.error;
        } catch (error) {
          if (uploaded.length) await db.storage.from(draftBucket).remove(uploaded);
          throw error;
        }
      }
      form.reset();
    });
  }

  function importMedia(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    void run(async () => {
      const url = new URL(String(fields.url));
      if (url.protocol !== "https:" || url.username || url.password || url.port || !url.hostname.includes(".")) {
        throw new Error("Enter a public HTTPS source URL.");
      }
      url.hash = "";
      for (const key of [...url.searchParams.keys()]) if (/^utm_|^(fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
      url.searchParams.sort();
      const response = await db.from("systems_media").insert({
        ...fields, url: url.href, hardware_slug: fields.hardware_slug || null, publication_date: fields.publication_date || null,
      });
      if (response.error) throw response.error;
      form.reset();
    });
  }

  const field = "w-full max-w-xl rounded border bg-background p-2";
  const button = "rounded border px-3 py-2 disabled:opacity-50";
  const nodes = [...new Map([...hardwareSeed, ...inventory.map(row => row.profile)].map(node => [node.slug, node])).values()];
  return <section className="space-y-8">
    <h2 className="text-2xl font-semibold">Systems Management</h2>
    <SystemsEditorial />
    <p role="status">{status}</p>
    <form className="grid gap-3" onSubmit={event => {
      event.preventDefault();
      void run(async () => {
        const result = await db.from("systems_hardware").upsert({slug: profile.slug, profile, published: true});
        if (result.error) throw result.error;
      });
    }}>
      <h3 className="text-lg font-semibold">Hardware inventory</h3>
      <div className="flex flex-wrap gap-2">
        {nodes.map(node => <button className={button} key={node.slug} type="button" onClick={() => setProfile(node)}>{node.model}</button>)}
        <button className={button} type="button" onClick={() => setProfile({...hardwareSeed[0], slug: "", name: "", model: "", alternate: "", unit: "", purpose: ""})}>New profile</button>
      </div>
      {(Object.entries(profile) as [keyof Profile, string][]).map(([key, value]) => <label key={key} className="grid gap-1">
        {key}<input className={field} required={key !== "alternate"} maxLength={key === "purpose" ? 600 : 160} value={value}
          pattern={key === "slug" ? "[a-z][a-z0-9\\-]*" : undefined}
          readOnly={key === "slug" && nodes.some(node => node.slug === profile.slug)}
          onChange={event => setProfile({...profile, [key]: event.target.value})}/>
      </label>)}
      <button className={button} disabled={busy}>Save public hardware profile</button>
    </form>
    <form className="grid gap-3" onSubmit={uploadPhotos}>
      <h3 className="text-lg font-semibold">Upload photo drafts</h3>
      <label>Photographs <input type="file" name="files" accept="image/jpeg,image/png,image/webp" multiple required/></label>
      <label>Hardware <select className={field} name="hardware_slug">{nodes.map(node => <option value={node.slug} key={node.slug}>{node.model}</option>)}</select></label>
      {["title", "description", "alt", "category", "attribution"].map(name => <label className="grid gap-1" key={name}>{name}<input className={field} name={name} required maxLength={name === "description" ? 600 : 160}/></label>)}
      <label>Photo date <input className={field} type="date" name="photo_date"/></label>
      <label><input type="checkbox" name="featured"/> Featured</label>
      <button className={button} disabled={busy}>Save private drafts</button>
    </form>
    <section>
      <h3 className="text-lg font-semibold">Photo approval</h3>
      <p>Review each image for credentials, addresses and other sensitive details before publishing.</p>
      {preview && <img className="max-h-96 max-w-full" src={preview} alt="Private draft preview"/>}
      {photos.map(item => <div key={item.id} className="flex flex-wrap items-center gap-3 py-2">
        <span>{item.title} · {item.published ? "Published" : "Draft"}</span>
        <button className={button} disabled={busy} onClick={() => void run(async () => {
          const {data, error} = await db.storage.from(draftBucket).createSignedUrl(objectPaths(item)[0], 60);
          if (error) throw error;
          setPreview(data.signedUrl);
        })}>Preview</button>
        <button className={button} disabled={busy} onClick={() => {
          if (!item.published && !window.confirm("Have you verified publication rights and reviewed the image for sensitive details?")) return;
          void run(() => updatePublication(item, "systems_photos"));
        }}>{item.published ? "Unpublish" : "Approve and publish"}</button>
      </div>)}
    </section>
    <form className="grid gap-3" onSubmit={importMedia}>
      <h3 className="text-lg font-semibold">Import a public media reference</h3>
      {["title", "url", "platform", "description"].map(name => <label className="grid gap-1" key={name}>{name}<input className={field} name={name} type={name === "url" ? "url" : "text"} required maxLength={1000}/></label>)}
      <label>Hardware <select className={field} name="hardware_slug"><option value="">General</option>{nodes.map(node => <option value={node.slug} key={node.slug}>{node.model}</option>)}</select></label>
      <label>Publication date <input className={field} type="date" name="publication_date"/></label>
      <button className={button} disabled={busy}>Add to review queue</button>
    </form>
    <section>
      <h3 className="text-lg font-semibold">Media review and publication</h3>
      {media.map(item => <div className="flex flex-wrap items-center gap-3 py-2" key={item.id}>
        <span>{item.title} · {item.platform} · {item.published ? "Published" : "Pending"}</span>
        {item.url && /^https:\/\//i.test(item.url) && <a href={item.url} target="_blank" rel="noreferrer">Open source</a>}
        <p>{item.description}</p>
        <button className={button} disabled={busy} onClick={() => {
          if (!item.published && !window.confirm("Have you verified the source, its relevance, and publication rights?")) return;
          void run(() => updatePublication(item, "systems_media"));
        }}>{item.published ? "Unpublish" : "Verify and publish"}</button>
      </div>)}
    </section>
    <section>
      <h3 className="text-lg font-semibold">SEO and discovery</h3>
      <p><a href="/sitemap.xml">Page sitemap</a> · <a href="/systems-images.xml">Image sitemap</a></p>
      <p>Publishing changes enter the public HTML and sitemaps on the next configured site build. Verify Search Console ownership before submitting either sitemap.</p>
      {logs.length ? <ul>{logs.map(log => <li key={log.id}>{log.created_at} · {log.provider} · {log.requests} requests · {log.results} results · {log.detail}</li>)}</ul> : <p>No discovery activity recorded.</p>}
    </section>
  </section>;
}
