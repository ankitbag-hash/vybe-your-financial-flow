import { Surface } from "@/components/Surface";

const MARQUEE = [
  "RBI · repo & CPI",
  "NIFTY 50 · 12% 20Y CAGR",
  "PPF · 7.1% (FY26)",
  "EPFO · 8.25% (FY24-25)",
  "NPS · Tier-I NAV",
  "Sukanya · 8.2%",
  "SCSS · 8.2%",
  "LTCG · 12.5% > ₹1.25L",
  "SEBI · MF disclosures",
];

/** The reference-rate ticker. Motion, not decoration — it says "this is live". */
export function BenchmarkTicker() {
  const doubled = [...MARQUEE, ...MARQUEE];
  return (
    <Surface surface="cream" innerClassName="max-w-6xl mx-auto !py-8">
      <p className="type-eyebrow text-ink-soft">The numbers behind the numbers</p>
      <div
        className="mt-4 overflow-hidden py-2"
        style={{
          maskImage: "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div className="flex gap-8 whitespace-nowrap animate-marquee">
          {doubled.map((item, i) => (
            <span key={i} className="tnum font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              · {item}
            </span>
          ))}
        </div>
      </div>
    </Surface>
  );
}
