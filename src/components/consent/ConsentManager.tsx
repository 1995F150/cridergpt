import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  needsAnswer,
  onConsentChange,
  readChoice,
  saveChoices,
  type Purpose,
} from "@/lib/consent";
import { syncMetaPixel } from "@/lib/metaPixel";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

type View = "closed" | "banner" | "settings";

export function ConsentManager() {
  const { pathname } = useLocation();
  const [view, setView] = useState<View>("closed");
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const gpc = (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  const onPolicyPage = pathname === "/privacy" || pathname.startsWith("/privacy/");
  const blocking = view !== "closed" && !onPolicyPage;

  const loadSwitches = useCallback(() => {
    setAnalytics(readChoice("analytics") === "granted");
    setAdvertising(readChoice("advertising") === "granted");
  }, []);

  useEffect(() => {
    let active = true;
    void syncMetaPixel();
    void needsAnswer(PURPOSES).then((needed) => {
      if (active && needed) setView((current) => (current === "closed" ? "banner" : current));
    });
    const stop = onConsentChange(() => {
      void syncMetaPixel();
    });
    const open = () => {
      loadSwitches();
      setView("settings");
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
    return () => {
      active = false;
      stop();
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, open);
    };
  }, [loadSwitches]);

  // Block the page behind the dialog, except on the policy page so it can be read first.
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root) return;
    if (blocking) {
      root.setAttribute("inert", "");
      document.body.style.overflow = "hidden";
      panelRef.current?.focus();
    }
    return () => {
      root.removeAttribute("inert");
      document.body.style.overflow = "";
    };
  }, [blocking, view]);

  // On the policy page the panel sits at the bottom; pad the page so it never covers the end.
  useEffect(() => {
    if (view === "closed" || !onPolicyPage) return;
    const pad = () => {
      document.body.style.paddingBottom = `${panelRef.current?.offsetHeight ?? 0}px`;
    };
    pad();
    window.addEventListener("resize", pad);
    return () => {
      window.removeEventListener("resize", pad);
      document.body.style.paddingBottom = "";
    };
  }, [view, onPolicyPage]);

  if (view === "closed") return null;

  const answerAll = (choice: "granted" | "denied") => {
    saveChoices({ analytics: choice, advertising: choice });
    setView("closed");
  };
  const saveSettings = () => {
    saveChoices({
      analytics: analytics ? "granted" : "denied",
      advertising: advertising ? "granted" : "denied",
    });
    setView("closed");
  };

  const panel = (
    <div
      ref={panelRef}
      tabIndex={-1}
      role={blocking ? "dialog" : "region"}
      aria-modal={blocking ? true : undefined}
      aria-labelledby="consent-title"
      className={
        blocking
          ? "w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-lg border border-border bg-card p-5 sm:p-6 text-card-foreground shadow-lg outline-none"
          : "fixed inset-x-0 bottom-0 z-[100] max-h-[70vh] overflow-y-auto border-t border-border bg-card p-4 sm:p-5 text-card-foreground shadow-lg outline-none"
      }
    >
      <div className={blocking ? "" : "mx-auto max-w-3xl"}>
        <h2 id="consent-title" className="text-lg font-semibold">
          {view === "banner" ? "Your privacy choices" : "Cookie settings"}
        </h2>

        {view === "banner" ? (
          <>
            <p className="mt-2 text-sm text-muted-foreground">
              We count visits without identifying you. If you accept, we also measure how the site is
              used, and use advertising cookies to see whether our ads lead to purchases. This helps
              us improve the site and measure our advertising. Read our{" "}
              <Link to="/privacy" className="underline text-primary">
                privacy policy
              </Link>
              .
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => answerAll("denied")}>
                Reject all
              </Button>
              <Button variant="outline" onClick={() => answerAll("granted")}>
                Accept all
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="mt-2 w-full text-muted-foreground"
              onClick={() => {
                loadSwitches();
                setView("settings");
              }}
            >
              Cookie settings
            </Button>
          </>
        ) : (
          <>
            {gpc && (
              <p className="mt-2 text-sm text-muted-foreground">
                Your browser sends a privacy signal asking not to be tracked, so these stay off.
              </p>
            )}
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium">Necessary</p>
                  <p className="text-muted-foreground">
                    Sign-in, security and payments. Always on. We count visits without identifying
                    you.
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">Always on</span>
              </li>
              <li className="flex items-start justify-between gap-4">
                <div>
                  <p id="consent-analytics" className="font-medium">
                    Analytics, provided by Lovable and Google
                  </p>
                  <p className="text-muted-foreground">Measures how the site is used so we can improve it.</p>
                </div>
                <Switch
                  aria-labelledby="consent-analytics"
                  checked={!gpc && analytics}
                  disabled={gpc}
                  onCheckedChange={setAnalytics}
                />
              </li>
              <li className="flex items-start justify-between gap-4">
                <div>
                  <p id="consent-advertising" className="font-medium">
                    Advertising, provided by Meta (Facebook)
                  </p>
                  <p className="text-muted-foreground">
                    Uses cookies to tell Meta about visits and purchases so we can measure our ads.
                  </p>
                </div>
                <Switch
                  aria-labelledby="consent-advertising"
                  checked={!gpc && advertising}
                  disabled={gpc}
                  onCheckedChange={setAdvertising}
                />
              </li>
            </ul>
            <Button className="mt-5 w-full" onClick={saveSettings}>
              Save choices
            </Button>
          </>
        )}
      </div>
    </div>
  );

  return createPortal(
    blocking ? (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm">
        {panel}
      </div>
    ) : (
      panel
    ),
    document.body,
  );
}
