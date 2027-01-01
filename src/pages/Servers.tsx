import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, Camera, Expand, Server } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Footer } from '@/components/Footer';
import { serverPhotos, serverGalleryUrl, serverGalleryDescription, serverGallerySchema } from '@/data/serverPhotos';

export default function Servers() {
  const [selected, setSelected] = useState<(typeof serverPhotos)[number] | null>(null);
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Helmet>
        <title>CriderGPT Servers | Inside Our Infrastructure</title>
        <meta name="description" content={serverGalleryDescription} />
        <link rel="canonical" href={serverGalleryUrl} />
        <meta property="og:url" content={serverGalleryUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Inside CriderGPT: Our Servers" />
        <meta property="og:description" content={serverGalleryDescription} />
        <meta property="og:image" content={`https://cridergpt.com${serverPhotos[0].image.url}`} />
        <meta property="og:image:alt" content={serverPhotos[0].alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Inside CriderGPT: Our Servers" />
        <meta name="twitter:description" content={serverGalleryDescription} />
        <meta name="twitter:image" content={`https://cridergpt.com${serverPhotos[0].image.url}`} />
        <script type="application/ld+json">{JSON.stringify(serverGallerySchema)}</script>
      </Helmet>
      <header className="border-b border-border">
        <div className="container flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5">
          <Link to="/" aria-label="CriderGPT home"><img src="/cridergpt-logo-horizontal.png" alt="CriderGPT" className="h-9 w-auto max-w-[180px] object-contain" /></Link>
          <Button asChild variant="ghost" size="sm"><Link to="/"><ArrowLeft className="mr-2 h-4 w-4" />Back to CriderGPT</Link></Button>
        </div>
      </header>
      <main>
        <section className="container max-w-6xl px-4 py-12 md:py-16">
          <p className="flex items-center gap-2 text-sm font-medium text-primary"><Server className="h-4 w-4" />The infrastructure behind the ideas</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">Inside CriderGPT.<br /><span className="text-primary">Real hardware. Real work.</span></h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">A look inside Jessie Crider’s server setup: the cabinet, connections and computing equipment behind CriderGPT’s own-server development.</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><Camera className="h-4 w-4" />4 original photos</span>
            <Button asChild variant="outline"><Link to="/our-story#investment">Investment &amp; infrastructure<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </section>
        <section aria-label="Server photo gallery" className="container grid max-w-6xl gap-6 px-4 pb-14 sm:grid-cols-2">
          {serverPhotos.map((photo, index) => (
            <figure key={photo.id} id={photo.id} className="overflow-hidden rounded-2xl border border-border bg-card">
              <button type="button" onClick={() => setSelected(photo)} aria-label={`Enlarge ${photo.title}`} className="group relative block w-full bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset">
                <img src={photo.image.url} alt={photo.alt} width={photo.width} height={photo.height} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" className="h-[420px] w-full object-contain md:h-[560px]" />
                <span className="absolute bottom-4 right-4 rounded-full border border-border bg-background/90 p-2 text-foreground"><Expand className="h-4 w-4" aria-hidden="true" /></span>
              </button>
              <figcaption className="p-5 md:p-6"><p className="text-xs font-medium uppercase tracking-wider text-primary">Photo {String(index + 1).padStart(2, '0')}</p><h2 className="mt-2 text-xl font-semibold">{photo.title}</h2><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{photo.description}</p></figcaption>
            </figure>
          ))}
        </section>
        <section className="border-y border-border bg-muted/30">
          <div className="container grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-2">
            <div><h2 className="text-2xl font-semibold">Built one piece at a time.</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">In his December 11, 2026 infrastructure report, Jessie documented two servers, including a dedicated CriderGPT Engine environment, and a 22U server cabinet. These photos offer a view of the hardware, not a live service-status report.</p></div>
            <div className="flex flex-col items-start justify-center gap-3"><Button asChild variant="outline"><Link to="/our-story">Explore the CriderGPT timeline<ArrowRight className="ml-2 h-4 w-4" /></Link></Button><Button asChild variant="ghost"><Link to="/universal-compute-engine">Universal Compute Engine<ArrowRight className="ml-2 h-4 w-4" /></Link></Button></div>
          </div>
        </section>
        <section className="container max-w-6xl px-4 py-12"><p className="text-xl font-semibold">Build technology that lasts for generations.</p><p className="mt-3 text-sm text-muted-foreground">Jessie Crider · Founder, Owner &amp; CTO</p><p className="mt-5 font-semibold text-primary">In CriderGPT We Trust.</p></section>
      </main>
      <Footer />
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected && <DialogContent className="max-h-[95dvh] w-[calc(100%-2rem)] max-w-4xl overflow-auto p-4 sm:p-6"><DialogTitle className="pr-8">{selected.title}</DialogTitle><DialogDescription>{selected.description}</DialogDescription><img src={selected.image.url} alt={selected.alt} width={selected.width} height={selected.height} className="max-h-[70dvh] w-full object-contain" /></DialogContent>}
      </Dialog>
    </div>
  );
}
