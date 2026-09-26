/** Public references behind the planner's assumptions, without logos or motion. */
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

function Row({ items }: { items: string[] }) {
  return (
    <div className="py-2">
      <div className="flex flex-wrap justify-center gap-2">
        {items.map((item) => (
          <span
            key={item}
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
      <Row items={REFS_B} />
      </div>
    </section>
  );
}
