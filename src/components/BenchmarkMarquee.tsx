/**
 * Infinite marquee of the public, factual references the planner's math
 * is grounded in. No third-party logos — just labels of the sources
 * anyone can verify. Two rows scrolling in opposite directions.
 */
const REFS_A = [
  "SEBI · MF disclosures",
  "RBI · repo & CPI",
  "Nifty 50 · 12.1% 20Y CAGR",
  "NPS · Tier-I NAV",
  "PPF · 7.1% (FY26)",
  "EPFO · 8.25% (FY24-25)",
  "Sensex · 30Y record",
  "CAMS · CAS statements",
  "KFintech · CAS statements",
];
const REFS_B = [
  "Income Tax Act · New regime FY26-27",
  "Section 80C · ₹1.5L",
  "80CCD(1B) · ₹50k NPS",
  "LTCG · 12.5% > ₹1.25L",
  "STCG · 20% on equity",
  "Sukanya Samriddhi · 8.2%",
  "Senior Citizen SCSS · 8.2%",
  "HRA · rule of 3",
  "Emergency fund · 6× expenses",
];

function Row({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div
      className="group relative overflow-hidden py-3"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
      }}
    >
      <div
        className={`flex gap-3 whitespace-nowrap w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest text-ink-soft"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sage/70" aria-hidden />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BenchmarkMarquee() {
  return (
    <section className="px-0 pb-14 border-y border-line bg-cream-2/60">
      <div className="text-center pt-5 pb-1 px-4">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Grounded in India's real numbers
        </div>
        <p className="mt-2 font-display italic text-ink-soft text-sm sm:text-base">
          No inflated returns. No fake logos. Only rates you can verify.
        </p>
      </div>
      <div className="mt-2">
        <Row items={REFS_A} />
        <Row items={REFS_B} reverse />
      </div>
    </section>
  );
}
