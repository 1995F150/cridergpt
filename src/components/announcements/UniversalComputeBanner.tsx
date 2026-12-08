import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Cpu, X } from "lucide-react";

const DISMISS_KEY = "uce-milestone-banner-dismissed";

/** Slim homepage bar announcing the Universal Compute Engine milestone. */
export function UniversalComputeBanner() {
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (hidden) return null;

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* storage unavailable: hide for this visit only */
    }
    setHidden(true);
  };

  return (
    <div
      role="region"
      aria-label="Engineering milestone announcement"
      className="shrink-0 border-b border-primary/30 bg-gradient-to-r from-primary/15 via-accent/10 to-primary/15"
    >
      <div className="flex items-center gap-2 px-3 py-2 md:px-4">
        <Link
          to="/universal-compute-engine"
          className="group flex min-w-0 flex-1 items-center gap-2 md:gap-3"
        >
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground md:text-xs">
            <Cpu className="h-3 w-3" aria-hidden="true" />
            Milestone
          </span>
          <span className="min-w-0 truncate text-xs font-medium text-foreground md:text-sm">
            <span className="font-semibold">Introducing the CriderGPT Universal Compute Engine</span>
            <span className="hidden text-muted-foreground sm:inline">
              {" "}— our own Vulkan-based GPU computing framework, validated on AMD hardware.
            </span>
          </span>
          <span className="hidden shrink-0 items-center gap-1 text-xs font-semibold text-primary group-hover:underline md:flex">
            Read the announcement
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="shrink-0 rounded p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
