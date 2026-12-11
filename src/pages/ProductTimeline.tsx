import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, Clock3, Cpu, Flag, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Footer } from "@/components/Footer";
import { milestoneDate, milestoneYears, productMilestones, selectMilestones, timelineReviewedOn } from "@/lib/productTimeline";

export default function ProductTimeline() {
  const [year, setYear] = useState("All");
  const [category, setCategory] = useState("All");
  const years = milestoneYears(productMilestones);
  const categories = [...new Set(productMilestones.map((item) => item.category))];
  const visible = useMemo(() => selectMilestones(productMilestones, year, category), [year, category]);

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Helmet>
        <title>CriderGPT Timeline | From the First Build to Today</title>
        <meta name="description" content="Explore CriderGPT's journey from its first build in June 2025 to agricultural tools, its own AI engine and Vulkan-based GPU computing." />
        <link rel="canonical" href="https://cridergpt.com/our-story" />
        <meta property="og:title" content="The CriderGPT Timeline" />
        <meta property="og:description" content="An evolving record of the ideas, products and engineering milestones behind CriderGPT." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary" />
      </Helmet>

      <header className="border-b border-border">
        <div className="container flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-5">
          <Link to="/" aria-label="CriderGPT home"><img src="/cridergpt-logo-horizontal.png" alt="CriderGPT" className="h-9 w-auto max-w-[180px] object-contain" /></Link>
          <Button asChild variant="ghost" size="sm" className="gap-2"><Link to="/"><ArrowLeft className="h-4 w-4" />Back to CriderGPT</Link></Button>
        </div>
      </header>

      <main>
        <section className="border-b border-border">
          <div className="container max-w-5xl px-4 py-12 md:py-16">
            <p className="flex items-center gap-2 text-sm font-medium text-primary"><Flag className="h-4 w-4" />Built by Jessie Crider · Since 2025</p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">The CriderGPT timeline</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">From the first AI assistant to connected farm products, our own models and a new computing framework. This is the story of building something that lasts.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4" />June 2025 — present</span>
              <span>Last reviewed <time dateTime={timelineReviewedOn}>{milestoneDate(timelineReviewedOn)}</time></span>
            </div>
          </div>
        </section>

        <section aria-labelledby="evolution-heading" className="container max-w-5xl px-4 py-10">
          <h2 id="evolution-heading" className="text-xl font-semibold">An idea. A product. A platform.</h2>
          <div className="mt-6 grid gap-6 border-y border-border py-6 sm:grid-cols-3">
            {[{ icon: Flag, label: "Where it started", text: "An AI assistant, developed and launched by Jessie in 2025." }, { icon: Sprout, label: "What it became", text: "Agricultural tools, physical Smart ID tags and native-app development." }, { icon: Cpu, label: "Where it is now", text: "An expanding AI engine, own-server models and Vulkan compute research." }].map(({ icon: Icon, label, text }) => (
              <div key={label}><Icon className="mb-3 h-5 w-5 text-primary" /><h3 className="font-semibold">{label}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div>
            ))}
          </div>
        </section>

        <section aria-labelledby="milestones-heading" className="container max-w-5xl px-4 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
            <h2 id="milestones-heading" className="text-2xl font-bold">Major milestones</h2>
            <div className="flex min-w-0 flex-wrap items-center gap-3">
              <div className="flex gap-1 overflow-x-auto no-scrollbar" aria-label="Timeline years">
                {["All", ...years].map((value) => <Button key={value} variant={year === value ? "default" : "ghost"} size="sm" aria-pressed={year === value} onClick={() => setYear(value)}>{value === "All" ? "All years" : value}</Button>)}
              </div>
              <Select value={category} onValueChange={setCategory}><SelectTrigger className="w-[180px]" aria-label="Milestone category"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="All">All milestones</SelectItem>{categories.map((value) => <SelectItem key={value} value={value}>{value}</SelectItem>)}</SelectContent></Select>
            </div>
          </div>

          <div className="mt-8 space-y-10">
            {milestoneYears(visible).map((groupYear) => (
              <section key={groupYear} aria-labelledby={`year-${groupYear}`} className="grid gap-5 md:grid-cols-[100px_1fr] md:gap-8">
                <h3 id={`year-${groupYear}`} className="text-3xl font-bold text-primary md:sticky md:top-6 md:self-start">{groupYear}</h3>
                <ol className="ml-2 border-l border-border">
                  {visible.filter((item) => item.date.startsWith(groupYear)).map((item) => (
                    <li key={item.id} className="relative pb-8 pl-6 last:pb-0 md:pl-8">
                      <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-primary ring-4 ring-background" />
                      <article className="border-b border-border pb-8">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs"><time dateTime={item.date} className="font-medium text-muted-foreground">{milestoneDate(item.date)}</time><span className="text-primary">{item.category}</span><span className="inline-flex items-center gap-1 text-muted-foreground">{item.status === "Implemented" ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock3 className="h-3.5 w-3.5" />}{item.status}</span></div>
                        <h4 className="mt-3 text-xl font-semibold leading-snug md:text-2xl">{item.title}</h4>
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{item.description}</p>
                        <p className="mt-4 text-sm font-medium text-foreground">{item.progress}</p>
                        {item.note && <p className="mt-3 border-l-2 border-primary pl-3 text-sm leading-relaxed text-muted-foreground">{item.note}</p>}
                        {item.link && <Button asChild variant="link" className="mt-3 h-auto gap-2 p-0 text-sm"><Link to={item.link}>{item.linkLabel}<ArrowRight className="h-4 w-4" /></Link></Button>}
                      </article>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
            {visible.length === 0 && <p className="py-8 text-muted-foreground">No milestones in this category for the selected year.</p>}
          </div>
        </section>

        <section className="border-y border-border bg-muted/30" aria-labelledby="next-heading">
          <div className="container grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
            <div><p className="text-sm font-medium text-primary">Still being built</p><h2 id="next-heading" className="mt-2 text-2xl font-bold">The next chapter</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">Private-server synchronization, archives and the Training Control Center remain unfinished. Broader GPU compatibility and full GPU training are development objectives, not completed achievements.</p></div>
            <div><h2 className="text-xl font-semibold">The investment behind the journey</h2><p className="mt-4 text-sm leading-relaxed text-muted-foreground">Spending totals have not been published. This history does not estimate costs or treat product prices as development spending.</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">The direction has stayed consistent: practical tools, ownership of infrastructure and technology built for the long term.</p></div>
          </div>
        </section>
        <section className="container max-w-5xl px-4 py-12 text-center"><h2 className="text-2xl font-semibold">Build technology that lasts for generations.</h2><p className="mt-4 text-sm text-muted-foreground">Jessie Crider · Founder, Owner &amp; CTO</p><p className="mt-6 font-semibold text-primary">In CriderGPT We Trust.</p></section>
      </main>
      <Footer />
    </div>
  );
}