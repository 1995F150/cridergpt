import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, CheckCircle2, Clock, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";
import { ComputeArchitectureDiagram } from "@/components/announcements/ComputeArchitectureDiagram";

const VALIDATED = [
  "Successful AI adapter training on an AMD Radeon RX 580.",
  "Custom GPU compute shaders.",
  "GPU-accelerated gradient calculations and AdamW optimization.",
  "Eight-layer LoRA training with 225,280 trainable parameters.",
  "Hardware detection and automated thermal protection.",
  "Real AI model parameter updates executed on a hybrid CPU/GPU architecture.",
];

const FUTURE = [
  "Training across compatible AMD, Intel and NVIDIA graphics hardware through one unified framework.",
  "Validation on Intel and NVIDIA graphics hardware.",
  "Moving more of the training workload from the hybrid CPU/GPU path onto the GPU.",
  "Making AI development more accessible and hardware-independent.",
];

export default function UniversalComputeEngine() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Helmet>
        <title>CriderGPT Universal Compute Engine | Engineering Milestone</title>
        <meta
          name="description"
          content="CriderGPT has developed and validated its own Vulkan-based GPU computing framework, with AI adapter training confirmed on an AMD Radeon RX 580."
        />
        <link rel="canonical" href="https://cridergpt.com/universal-compute-engine" />
        <meta property="og:title" content="Introducing the CriderGPT Universal Compute Engine" />
        <meta
          property="og:description"
          content="A Vulkan-based GPU computing framework built to reduce dependence on proprietary computing platforms."
        />
      </Helmet>

      <header className="border-b border-border bg-gradient-to-b from-primary/15 to-background">
        <div className="container max-w-5xl px-4 py-10 md:py-16">
          <Button asChild variant="ghost" size="sm" className="-ml-2 mb-6 gap-2">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Back to CriderGPT
            </Link>
          </Button>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              Engineering milestone
            </span>
            <time dateTime="2026-12-08" className="text-sm text-muted-foreground">
              December 8, 2026
            </time>
          </div>
          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Introducing the CriderGPT Universal Compute Engine
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            CriderGPT has successfully developed and validated its own Vulkan-based GPU computing
            framework, designed to reduce dependence on proprietary computing platforms such as
            NVIDIA CUDA.
          </p>
          <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
            {[
              { v: "RX 580", l: "AMD Radeon test hardware" },
              { v: "8", l: "LoRA layers trained" },
              { v: "225,280", l: "Trainable parameters" },
              { v: "CPU + GPU", l: "Hybrid architecture" },
            ].map((s) => (
              <div key={s.l} className="rounded-lg border border-border bg-card p-3">
                <dd className="text-lg font-bold text-primary md:text-xl">{s.v}</dd>
                <dt className="mt-1 text-xs text-muted-foreground">{s.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <main className="container max-w-5xl space-y-14 px-4 py-10 md:space-y-20 md:py-16">
        <section aria-labelledby="status-heading">
          <h2 id="status-heading" className="text-2xl font-bold md:text-3xl">
            Where the engine stands today
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
            We keep what is proven separate from what is planned. The left column lists what has
            been confirmed on real hardware. The right column lists what we are still working
            toward.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border-2 border-primary/60 bg-primary/5 p-5 md:p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <CheckCircle2 className="h-5 w-5 text-primary" aria-hidden="true" />
                Validated capabilities
              </h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                Confirmed technical achievements
              </p>
              <ul className="mt-4 space-y-3">
                {VALIDATED.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-dashed border-border bg-card p-5 md:p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold">
                <Clock className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                Future development objectives
              </h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                Not yet completed
              </p>
              <ul className="mt-4 space-y-3">
                {FUTURE.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-5 rounded-lg border border-border bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
            <strong className="text-foreground">A note on scope:</strong> validation so far has been
            carried out on a single AMD graphics card, using a hybrid CPU/GPU architecture.
            Universal GPU compatibility and full GPU training are goals of this project and have
            not been completed.
          </p>
        </section>

        <section aria-labelledby="architecture-heading">
          <h2 id="architecture-heading" className="text-2xl font-bold md:text-3xl">
            Cross-platform computing architecture
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
            The engine sits between the training workload and the graphics hardware. Because it is
            built on Vulkan rather than a vendor-specific platform, the same framework is designed
            to reach graphics hardware from more than one manufacturer.
          </p>
          <div className="mt-6">
            <ComputeArchitectureDiagram />
          </div>
        </section>

        <section aria-labelledby="vision-heading" className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5 md:p-6">
            <h2 id="vision-heading" className="text-xl font-bold md:text-2xl">Our vision</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Enable AI training across compatible AMD, Intel and NVIDIA graphics hardware through a
              unified computing framework, making artificial intelligence development more
              accessible and hardware-independent.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5 md:p-6">
            <h2 className="text-xl font-bold md:text-2xl">Our mission</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              Build technology that lasts for generations.
            </p>
          </div>
        </section>

        <section className="border-t border-border pt-10 text-center">
          <p className="text-base font-semibold md:text-lg">Jessie Crider</p>
          <p className="text-sm text-muted-foreground">Founder, Owner &amp; CTO, CriderGPT</p>
          <p className="mt-6 text-lg font-bold tracking-wide text-primary md:text-xl">
            In CriderGPT We Trust.
          </p>
          <Button asChild variant="link" className="mt-4"><Link to="/our-story">Explore the CriderGPT timeline</Link></Button>
        </section>
      </main>

      <Footer />
    </div>
  );
}
