import { useMemo, useState } from "react";
import { Reveal } from "@/components/Reveal";

/**
 * "The art of spending" — spending isn't the enemy of wealth, thoughtless
 * spending is. User splits their monthly free money across four buckets and
 * sees both what it buys and what it would have compounded into.
 */

type BucketId = "stuff" | "moments" | "time" | "people";

const BUCKETS: {
  id: BucketId;
  label: string;
  line: string;
  bar: string;
  dot: string;
}[] = [
  {
    id: "stuff",
    label: "Things",
    line: "Fades fastest. The new phone is ordinary by week three.",
    bar: "bg-ink-soft/40",
    dot: "bg-ink-soft",
  },
  {
    id: "moments",
    label: "Moments",
    line: "A trip you still talk about two years later keeps paying out.",
    bar: "bg-terracotta",
    dot: "bg-terracotta",
  },
  {
    id: "time",
    label: "Time bought back",
    line: "A cab instead of two hours in traffic. You just bought a morning.",
    bar: "bg-sage",
    dot: "bg-sage",
  },
  {
    id: "people",
    label: "People",
    line: "Dinner you paid for. The cheapest happiness on this list.",
    bar: "bg-butter",
    dot: "bg-butter",
  },
];

function fv(monthly: number, rate: number, years: number) {
  const r = rate / 12;
  const n = years * 12;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

function money(n: number) {
  const v = Math.round(n);
  if (v >= 1_00_00_000) return `₹${(v / 1_00_00_000).toFixed(2)} Cr`;
  if (v >= 1_00_000) return `₹${(v / 1_00_000).toFixed(1)} L`;
  return `₹${v.toLocaleString("en-IN")}`;
}

export function SpendingWell() {
  const [free, setFree] = useState(15000);
  const [shares, setShares] = useState<Record<BucketId, number>>({
    stuff: 45,
    moments: 25,
    time: 15,
    people: 15,
  });

  const total = Object.values(shares).reduce((a, b) => a + b, 0) || 1;

  const set = (id: BucketId, v: number) =>
    setShares((s) => ({ ...s, [id]: v }));

  const stuffRupees = (free * shares.stuff) / total;
  const shifted = useMemo(() => fv(stuffRupees / 2, 0.11, 20), [stuffRupees]);

  return (
    <Reveal as="section" className="px-4 sm:px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Spending, done on purpose
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight text-balance">
            Saving isn't the goal.{" "}
            <span className="italic text-sage">Spending well is.</span>
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            Money you never enjoy is just a number on a screen. The trick isn't
            spending less — it's moving rupees towards the things that are still
            worth it a year later. Move the sliders the way your month actually looks.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-3 rounded-3xl border border-line bg-cream-2/70 p-6">
            <label className="block text-[11px] font-mono uppercase tracking-widest text-ink-soft mb-2">
              Free money after bills and SIPs
            </label>
            <div className="flex items-center gap-2 rounded-2xl border border-line bg-cream focus-within:border-sage/60 px-4 py-3">
              <span className="font-display text-2xl text-sage">₹</span>
              <input
                inputMode="numeric"
                value={free ? free.toLocaleString("en-IN") : ""}
                onChange={(e) =>
                  setFree(Number(e.target.value.replace(/[^\d]/g, "")) || 0)
                }
                placeholder="15,000"
                aria-label="Monthly free money in rupees"
                className="flex-1 bg-transparent outline-none font-display text-2xl tabular-nums placeholder:text-ink-soft/40"
              />
              <span className="text-[10px] font-mono uppercase text-ink-soft">/mo</span>
            </div>

            <div className="mt-6 space-y-5">
              {BUCKETS.map((b) => {
                const rupees = (free * shares[b.id]) / total;
                return (
                  <div key={b.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="flex items-center gap-2 font-display text-lg">
                        <span className={`w-2 h-2 rounded-full ${b.dot}`} aria-hidden />
                        {b.label}
                      </span>
                      <span className="font-mono text-sm tabular-nums text-ink">
                        {money(rupees)}
                        <span className="text-ink-soft">
                          {" "}
                          · {Math.round((shares[b.id] / total) * 100)}%
                        </span>
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={shares[b.id]}
                      onChange={(e) => set(b.id, Number(e.target.value))}
                      className={`vybe mt-2 ${b.id === "moments" ? "terracotta" : ""}`}
                      aria-label={`${b.label} share`}
                    />
                    <p className="mt-1 text-xs text-ink-soft leading-relaxed">{b.line}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl border border-line bg-cream p-6 flex flex-col justify-between">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                One small swap
              </div>
              <p className="mt-3 font-display text-2xl leading-snug text-balance">
                Move half of your <span className="italic">Things</span> budget into a
                SIP and, in twenty years, it&apos;s{" "}
                <span className="text-sage">{money(shifted)}</span>.
              </p>
              <p className="mt-4 text-sm text-ink-soft leading-relaxed">
                Not an instruction — a price tag. Some things are worth that price.
                Knowing which ones is the whole skill.
              </p>
            </div>
            <div className="mt-6 space-y-2">
              <div className="h-2 rounded-full overflow-hidden flex" aria-hidden>
                {BUCKETS.map((b) => (
                  <div
                    key={b.id}
                    className={b.bar}
                    style={{ width: `${(shares[b.id] / total) * 100}%` }}
                  />
                ))}
              </div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                Illustration at 11% a year · education only
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
