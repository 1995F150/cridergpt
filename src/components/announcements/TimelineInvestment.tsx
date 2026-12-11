import { Coins, HardDrive, Server } from "lucide-react";
import { investmentMoney, investmentReports, milestoneDate } from "@/lib/productTimeline";

export function TimelineInvestment() {
  return (
    <section id="investment" aria-labelledby="investment-heading" className="border-t border-border">
      <div className="container max-w-5xl px-4 py-10 md:py-14">
        <p className="text-sm font-medium text-primary">Founder-funded growth</p>
        <h2 id="investment-heading" className="mt-2 text-2xl font-bold md:text-3xl">Investment &amp; infrastructure</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">Direct investment is money Jessie has put into CriderGPT. Infrastructure is part of that investment. The software replacement-cost estimate below is a separate measure, not money spent.</p>

        {[...investmentReports].sort((a, b) => b.asOf.localeCompare(a.asOf)).map((report) => (
          <article key={report.asOf} aria-label={`Investment report: ${milestoneDate(report.asOf)}`} className="mt-8 border-t border-border pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
              <p>As of <time dateTime={report.asOf}>{milestoneDate(report.asOf)}</time></p>
              <p>{report.source}</p>
            </div>
            <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1.5fr]">
              <div>
                <Coins className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="mt-3 font-semibold">Direct founder-funded investment</h3>
                <p className="mt-3 text-4xl font-bold text-primary">{investmentMoney(report.directInvestment.amount, report.currency)}+</p>
                <p className="mt-2 text-sm text-muted-foreground">{report.directInvestment.qualifier}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Personally funded by Jessie Crider. The categories alongside are included in this total, not added on top.</p>
              </div>
              <dl className="space-y-6">
                {report.breakdown.map((item) => (
                  <div key={item.id} className="border-l-2 border-primary/40 pl-4">
                    <dt className="font-semibold">{item.title}</dt>
                    <dd className="mt-2 text-xl font-semibold">{item.qualifier} {investmentMoney(item.amount, report.currency)}</dd>
                    <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 grid gap-5 border-y border-border py-6 sm:grid-cols-[1fr_1fr_2fr]">
              <div><Server className="h-5 w-5 text-primary" aria-hidden="true" /><p className="mt-2 text-2xl font-bold">{report.infrastructure.serverCount} servers</p><p className="mt-1 text-sm text-muted-foreground">Founder-reported operating setup</p></div>
              <div><HardDrive className="h-5 w-5 text-primary" aria-hidden="true" /><p className="mt-2 text-2xl font-bold">{report.infrastructure.cabinetSizeU}U cabinet</p><p className="mt-1 text-sm text-muted-foreground">Dedicated server infrastructure</p></div>
              <p className="self-center text-sm leading-relaxed text-muted-foreground">{report.infrastructure.description}</p>
            </div>

            <div className="mt-8 border-l-2 border-border pl-4 md:pl-6">
              <p className="text-xs font-medium uppercase text-muted-foreground">Separate from financial investment</p>
              <h3 className="mt-2 text-xl font-semibold">Estimated commercial software replacement cost</h3>
              <p className="mt-3 text-3xl font-bold">{report.softwareReplacementEstimate.qualifier} {investmentMoney(report.softwareReplacementEstimate.amount, report.currency)}</p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">{report.softwareReplacementEstimate.basis}</p>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">An estimate of the commercial cost to replace the software portfolio's development. This is <strong className="text-foreground">not actual spending or a formal company valuation</strong>, and it has not been independently verified.</p>
              <p className="mt-3 text-sm text-muted-foreground">{report.softwareReplacementEstimate.assessmentStatus}.</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}