import { canTrack } from "@/lib/consent";

// Advertising purchase counting for Meta (Facebook). Loads only on the live site
// and only while the visitor's advertising choice permits it.
export const META_PIXEL_ID = "1913222539801151";
const LIVE_HOSTS = ["cridergpt.com", "www.cridergpt.com", "cridergpt.lovable.app"];
const SENT_PREFIX = "meta_purchase_sent_";

type Fbq = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: unknown;
  loaded: boolean;
  version: string;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let initialised = false;
let granted = false;

export function isLiveAdHost(hostname: string = window.location.hostname): boolean {
  return LIVE_HOSTS.includes(hostname);
}

function install() {
  if (window.fbq) return;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod.apply(fbq, args);
    else fbq.queue.push(args);
  } as Fbq;
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
}

/** Starts, resumes or stops Meta reporting to match the visitor's current advertising choice. */
export async function syncMetaPixel(): Promise<boolean> {
  if (typeof window === "undefined" || !isLiveAdHost()) return false;
  const allowed = await canTrack("advertising");
  if (allowed) {
    if (!initialised) {
      install();
      window.fbq?.("init", META_PIXEL_ID, {}, { agent: "lovable" });
      window.fbq?.("track", "PageView");
      initialised = true;
    } else if (!granted) {
      window.fbq?.("consent", "grant");
    }
    granted = true;
  } else {
    if (initialised && granted) window.fbq?.("consent", "revoke");
    granted = false;
  }
  return granted;
}

/** Reports one confirmed purchase. The checkout session ID keeps reloads from counting twice. */
export async function trackMetaPurchase(purchase: {
  eventId: string;
  value: number;
  currency: string;
}): Promise<boolean> {
  if (!purchase.eventId || !Number.isFinite(purchase.value) || !purchase.currency) return false;
  if (!(await syncMetaPixel())) return false;
  const key = SENT_PREFIX + purchase.eventId;
  try {
    if (localStorage.getItem(key)) return false;
    localStorage.setItem(key, "1");
  } catch {
    // Storage unavailable: Meta still de-duplicates on the event ID.
  }
  window.fbq?.(
    "track",
    "Purchase",
    { value: purchase.value, currency: purchase.currency.toUpperCase() },
    { eventID: purchase.eventId },
  );
  return true;
}
