import { Reveal } from "@/components/Reveal";

const PILLS = [
  "Know your number in 60 seconds.",
  "No sign-up. No bank login.",
  "Nobody from here will ever call you.",
];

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

export function TrustRow() {
  const doubled = [...MARQUEE, ...MARQUEE];
  return (
    <Reveal as="section" className="px-4 sm:px-6 py-14 max-w-6xl mx-auto">
      <ul className="grid gap-3 sm:grid-cols-3">
        {PILLS.map((p) => (
          <li
            key={p}
            className="rounded-2xl border border-line bg-cream-2 px-5 py-4 text-center"
          >
            <p className="font-display italic text-lg text-ink leading-snug">{p}</p>
          </li>
        ))}
      </ul>
      <div
        className="mt-8 overflow-hidden py-3"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
        }}
      >
        <div className="flex gap-8 whitespace-nowrap animate-marquee">
          {doubled.map((item, i) => (
            <span
              key={i}
              className="text-[11px] font-mono uppercase tracking-widest text-ink-soft"
            >
              · {item}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
