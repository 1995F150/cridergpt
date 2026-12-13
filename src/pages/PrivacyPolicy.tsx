import { Link, useParams, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Database, Lock, Mail, Baby, Globe, Trash2, Megaphone } from "lucide-react";
import { openCookieSettings } from "@/components/consent/ConsentManager";

export default function PrivacyPolicy() {
  const lastUpdated = "December 13, 2026";
  const { pkg } = useParams<{ pkg?: string }>();
  const [params] = useSearchParams();

  // App-specific mode when /privacy/:pkg is used
  const appName = params.get("name") || (pkg ? prettyName(pkg) : "CriderGPT");
  const isAppSpecific = Boolean(pkg);
  const headerTitle = isAppSpecific ? `${appName} — Privacy Policy` : "Privacy Policy";
  const canonical = isAppSpecific
    ? `https://cridergpt.com/privacy/${pkg}`
    : "https://cridergpt.com/privacy";

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{`Privacy Policy — ${appName}`}</title>
        <meta
          name="description"
          content={`Privacy Policy for ${appName}. What we collect, how we use it, third parties, children's data, and how to delete your account.`}
        />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <header className="border-b border-border bg-card/40 backdrop-blur">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <h1 className="text-3xl font-bold tracking-tight">{headerTitle}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Last updated: <strong>{lastUpdated}</strong>
          </p>
          <p className="text-sm text-muted-foreground">
            Developer: <strong>Jessie Crider</strong> · App: <strong>{appName}</strong>
            {pkg && (
              <>
                {" "}· Package: <code className="font-mono">{pkg}</code>
              </>
            )}
          </p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" /> Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>
              {appName} respects your privacy. We do <strong>not</strong> sell your personal data,
              your content, or your cookies to anyone — ever. On the website we do share limited
              visit and purchase activity with Meta (Facebook) to measure our own advertising,
              as described under "Advertising measurement" below.
            </p>
            <p>
              We collect only what we need to run the app: your account info, your content,
              and basic device/usage signals to keep things working and stop abuse.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" /> What we collect
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <ul className="list-disc list-inside text-muted-foreground space-y-1">
              <li><strong className="text-foreground">Account info:</strong> email, display name, auth provider (Google, Apple, etc.), profile picture if you provide one.</li>
              <li><strong className="text-foreground">Your content:</strong> entries, records, notes, generated media, and files you create or upload inside {appName}.</li>
              <li><strong className="text-foreground">Subscription metadata:</strong> plan tier, Stripe / Google Play / Apple purchase IDs (we never see your card number).</li>
              <li><strong className="text-foreground">Device & usage:</strong> device model, OS version, app version, crash logs, anonymized analytics events.</li>
              <li><strong className="text-foreground">Push tokens:</strong> only if you opt in to notifications.</li>
              <li><strong className="text-foreground">Sensor data (location, weather, sensors):</strong> only when you actively use a feature that needs them, and only for that request.</li>
              <li><strong className="text-foreground">Camera, microphone, NFC, photos:</strong> accessed only when you tap the feature that uses them. Nothing is captured in the background.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" /> How we use it
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <ul className="list-disc list-inside space-y-1">
              <li>Provide and operate {appName}.</li>
              <li>Personalize features to your preferences (stored to your account only).</li>
              <li>Process subscriptions and in-app purchases.</li>
              <li>Detect abuse, fraud, and policy violations.</li>
              <li>Improve stability via aggregated, anonymized analytics.</li>
            </ul>
            <p className="pt-2">
              We do <strong>not</strong> sell or rent your data, and we do not share it with data
              brokers. Your chats, records, files and account details are never sent to advertising
              platforms. The one advertising-related sharing we do is described under
              "Advertising measurement" below.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" /> Third-party services
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>{appName} may use a small set of trusted vendors strictly to run the app:</p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong className="text-foreground">Supabase</strong> — authentication, database, storage (when cloud sync is enabled).</li>
              <li><strong className="text-foreground">Stripe</strong> — payments for physical goods and web subscriptions.</li>
              <li><strong className="text-foreground">Google Play Billing / Apple In-App Purchase</strong> — mobile digital purchases.</li>
              <li><strong className="text-foreground">OpenAI &amp; Lovable AI Gateway</strong> — AI model inference (when the app uses AI features). Prompts are processed transiently and are not used to train public models.</li>
              <li><strong className="text-foreground">Google AdMob</strong> — ads (free tier only; paid apps and paid users see no ads). See Google's <a className="underline text-primary" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">partner policy</a>.</li>
              <li><strong className="text-foreground">Meta (Facebook) Pixel</strong> — advertising measurement on the website, subject to your choice in Cookie settings.</li>
              <li><strong className="text-foreground">Google Analytics / Firebase</strong> — anonymized usage analytics and crash reporting.</li>
              <li><strong className="text-foreground">Optional integrations</strong>: Google, Snapchat, TikTok, GitHub, X, Spotify — only if you connect them.</li>
            </ul>
          </CardContent>
        </Card>

        <Card id="advertising">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Megaphone className="w-5 h-5 text-primary" /> Advertising measurement
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>
              We advertise CriderGPT on Facebook. To see whether those ads work, the website
              (cridergpt.com) uses the <strong className="text-foreground">Meta Pixel</strong>, a
              tool provided by Meta Platforms.
            </p>
            <ul className="list-disc list-inside space-y-1">
              <li><strong className="text-foreground">What is shared with Meta:</strong> that a page on our site was visited, and that a paid plan was purchased, with the amount and currency and a checkout reference. Meta also receives standard browser details such as IP address and browser type, and sets its own cookies.</li>
              <li><strong className="text-foreground">What is not shared:</strong> your chats, records, uploads, email address, name or payment card details.</li>
              <li><strong className="text-foreground">Why:</strong> to measure and improve our advertising, including letting Meta show our ads to people more likely to be interested.</li>
              <li><strong className="text-foreground">Your choice:</strong> visitors in the EU/EEA, the UK, Switzerland and Canada are asked first, and nothing is sent to Meta unless they accept. Elsewhere it is on by default. Everyone can turn it off at any time in{" "}
                <button type="button" onClick={openCookieSettings} className="underline text-primary">Cookie settings</button>, and we honor the Global Privacy Control browser signal as a refusal.</li>
            </ul>
            <p>
              We are not paid for this data and we do not sell it. Meta handles what it receives
              under its own{" "}
              <a className="underline text-primary" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer">privacy policy</a>.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Baby className="w-5 h-5 text-primary" /> Children
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>
              {appName} is intended for users <strong>13 and older</strong>. Users under 18 should
              have a parent or guardian review this policy. We do not knowingly collect personal
              information from children under 13. If we learn we have, we delete it.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-primary" /> Your rights & deletion
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2">
            <p>You can at any time:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Export your data (in-app: Profile → Manage Account → Download my data, when supported).</li>
              <li>Delete your account and all associated data — see{" "}
                <Link to="/delete-account" className="underline text-primary">cridergpt.com/delete-account</Link>.
              </li>
              <li>Revoke any connected third-party account from its provider.</li>
            </ul>
            <p className="pt-2">
              Deletion is immediate in-app. Backups are purged on a rolling 30-day cycle.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" /> Security
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Data is encrypted in transit (TLS) and at rest. Database access is gated by row-level
            security so users can only read/write their own rows. No system is 100% hacker-proof,
            so use a strong password and don't share your login.
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-primary" /> Contact
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2">
            <p className="text-muted-foreground">
              Privacy questions, data requests, or complaints — email:
            </p>
            <a
              href={`mailto:jessiecrider3@gmail.com?subject=Privacy%20Request%20-%20${encodeURIComponent(appName)}`}
              className="inline-block text-primary underline font-mono"
            >
              jessiecrider3@gmail.com
            </a>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-center pt-4">
          This page satisfies the Google Play and Apple App Store privacy-policy disclosure
          requirements. See also our{" "}
          <Link to="/user-agreement" className="underline">User Agreement</Link> and{" "}
          <Link to="/delete-account" className="underline">Account Deletion</Link> pages.
        </p>
      </main>
    </div>
  );
}

function prettyName(pkg: string): string {
  // com.crider.ranchcommand → "Ranchcommand" (fallback when no ?name=)
  const last = pkg.split(".").pop() || pkg;
  return last.charAt(0).toUpperCase() + last.slice(1);
}
