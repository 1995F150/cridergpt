import { Wheat } from "lucide-react";

const generations = [
  { name: "Great-grandfather", role: "FFA member" },
  { name: "Grandfather", role: "FFA member and inspiration" },
  { name: "Jessie Crider", role: "FFA officer, founder and technology developer" },
];

export function FounderLegacy() {
  return (
    <section
      aria-labelledby="founder-legacy-heading"
      className="container max-w-5xl px-4 pb-12"
    >
      <div className="rounded-2xl bg-[hsl(var(--ffa-navy))] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-12">
        <header className="max-w-3xl">
          <Wheat aria-hidden="true" className="mb-4 h-7 w-7 text-[hsl(var(--ffa-gold))]" />
          <h2 id="founder-legacy-heading" className="text-3xl font-bold leading-tight md:text-4xl">
            The Legacy Behind CriderGPT
          </h2>
          <p className="mt-3 text-base font-medium text-[hsl(var(--ffa-gold))] sm:text-lg">
            Three generations of agriculture. A new generation of innovation.
          </p>
        </header>
        <div className="mt-7 max-w-3xl space-y-4 text-base leading-relaxed text-slate-100">
          <p>CriderGPT’s story begins long before its first line of code. Its roots are grounded in family, agriculture, hard work and a tradition passed down through generations.</p>
          <p>Jessie Crider’s grandfather, Jack Roger Hoback Jr., shared stories about his involvement in FFA and how his own father had also been an FFA member. Inspired by these conversations, Jessie joined FFA, continuing the family tradition as a third-generation FFA member and eventually becoming an FFA officer.</p>
          <p>In November 2022, Jessie lost his grandfather at the age of 14. His grandfather’s influence, however, remained an important part of his life.</p>
          <p><strong className="font-semibold text-white">At just 16 years old, Jessie began building CriderGPT.</strong> What started as an ambition to develop artificial intelligence gradually expanded into agricultural software, independent computing infrastructure and AI engineering.</p>
          <p>Today, CriderGPT represents the intersection of agricultural heritage and technological innovation. Its agricultural applications reflect a family tradition carried forward through modern technology.</p>
          <p>Jessie continues to preserve his grandfather’s Bible as a personal reminder of his legacy and the generations that came before him.</p>
        </div>
        <ol aria-label="Three generations of FFA" className="mt-8 grid gap-5 border-l border-[hsl(var(--ffa-gold)/0.55)] pl-5 sm:grid-cols-3 sm:gap-6 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-5">
          {generations.map(({ name, role }) => (
            <li key={name} className="relative">
              <span aria-hidden="true" className="absolute -left-[25px] top-2 h-2 w-2 rounded-full bg-[hsl(var(--ffa-gold))] sm:left-0 sm:top-[-25px]" />
              <h3 className="font-semibold">{name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-100">{role}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 rounded-lg border border-[hsl(var(--ffa-gold)/0.65)] px-4 py-6 text-center sm:px-6">
          <p className="text-lg font-semibold">In loving memory of Jack Roger Hoback Jr.</p>
          <p className="mt-2 text-sm text-[hsl(var(--ffa-gold))]">
            <time dateTime="1963-08-14">August 14, 1963</time> – <time dateTime="2022-11-12">November 12, 2022</time>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-100">Your legacy continues through the generations that follow.</p>
        </div>
      </div>
    </section>
  );
}
