import { CheckCircle2, Clock } from "lucide-react";

const Connector = () => (
  <div className="flex justify-center" aria-hidden="true">
    <div className="h-6 w-px bg-border md:h-8" />
  </div>
);

const LayerLabel = ({ children }: { children: string }) => (
  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground md:text-xs">
    {children}
  </p>
);

const Chip = ({ children }: { children: string }) => (
  <span className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground md:text-sm">
    {children}
  </span>
);

const Validated = () => (
  <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
    Validated
  </span>
);

const Planned = () => (
  <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-muted-foreground/50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
    <Clock className="h-3 w-3" aria-hidden="true" />
    In development
  </span>
);

/** Cross-platform architecture of the Universal Compute Engine, top (workload) to bottom (hardware). */
export function ComputeArchitectureDiagram() {
  return (
    <figure
      aria-label="CriderGPT Universal Compute Engine architecture diagram"
      className="rounded-xl border border-border bg-card p-4 md:p-8"
    >
      <div className="rounded-lg border border-border bg-muted/40 p-4">
        <LayerLabel>AI training workload</LayerLabel>
        <div className="flex flex-wrap gap-2">
          <Chip>LoRA adapter training</Chip>
          <Chip>Gradient calculations</Chip>
          <Chip>AdamW optimization</Chip>
        </div>
      </div>

      <Connector />

      <div className="rounded-lg border-2 border-primary/60 bg-primary/5 p-4">
        <LayerLabel>CriderGPT Universal Compute Engine</LayerLabel>
        <div className="grid gap-2 sm:grid-cols-2">
          <Chip>Custom GPU compute shaders</Chip>
          <Chip>Hybrid CPU/GPU execution</Chip>
          <Chip>Hardware detection</Chip>
          <Chip>Automated thermal protection</Chip>
        </div>
      </div>

      <Connector />

      <div className="rounded-lg border border-border bg-muted/40 p-4 text-center">
        <LayerLabel>Open graphics and compute standard</LayerLabel>
        <p className="text-sm font-semibold text-foreground md:text-base">Vulkan compute</p>
        <p className="mt-1 text-xs text-muted-foreground">
          One vendor-neutral interface instead of a proprietary platform
        </p>
      </div>

      <Connector />

      <div>
        <LayerLabel>Graphics hardware</LayerLabel>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border-2 border-primary/60 bg-primary/5 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-foreground">AMD</p>
              <Validated />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Adapter training confirmed on a Radeon RX 580
            </p>
          </div>
          <div className="rounded-lg border border-dashed border-border p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-foreground">Intel</p>
              <Planned />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Support for compatible hardware is a development objective
            </p>
          </div>
          <div className="rounded-lg border border-dashed border-border p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-foreground">NVIDIA</p>
              <Planned />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Support for compatible hardware is a development objective
            </p>
          </div>
        </div>
      </div>

      <figcaption className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-5 rounded-sm border-2 border-primary/60 bg-primary/5" aria-hidden="true" />
          Solid outline: validated today
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-5 rounded-sm border border-dashed border-border" aria-hidden="true" />
          Dashed outline: future objective
        </span>
      </figcaption>
    </figure>
  );
}
