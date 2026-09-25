import { useMemo, useState } from "react";
import { Surface } from "@/components/Surface";

/**
 * The art of spending. Split your free money four ways; the only words on
 * screen are the payoff annotation that appears once you move something.
 */

type BucketId = "stuff" | "moments" | "time" | "people";

const BUCKETS: { id: BucketId; label: string; bar: string; dot: string }[] = [
  { id: "stuff", label: "Things", bar: "bg-ink-soft/40", dot: "bg-ink-soft" },
  { id: "moments", label: "Moments", bar: "bg-accent-terracotta", dot: "bg-accent-terracotta" },
  { id: "time", label: "Time bought back", bar: "bg-accent-forest", dot: "bg-accent-forest" },
  { id: "people", label: "People", bar: "bg-butter", dot: "bg-butter" },
];

const DEFAULTS: Record<BucketId, number> = { stuff: 45, moments: 25, time: 15, people: 15 };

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
  const [shares, setShares] = useState<Record<BucketId, number>>(DEFAULTS);
  const [moved, setMoved] = useState(false);

  const total = Object.values(shares).reduce((a, b) => a + b, 0) || 1;
  const set = (id: BucketId, v: number) => {
    setMoved(true);
    setShares((s) => ({ ...s, [id]: v }));
  };

  const stuffRupees = (free * shares.stuff) / total;
  const shifted = useMemo(() => fv(stuffRupees / 2, 0.11, 20), [stuffRupees]);

  return (
    <Surface surface="sand" innerClassName="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="type-eyebrow text-ink-soft">Spending, done on purpose</p>
        <h2 className="mt-3 type-h2 text-balance text-ink-body">
          Saving isn&apos;t the goal.{" "}
          <span className="italic text-accent-terracotta">Spending well is.</span>
        </h2>
        <p className="mt-3 type-body-lg text-ink-soft">
          Move the sliders the way your month actually looks.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-3xl border border-line bg-surface-cream min-w-0 p-6 lg:col-span-3">
          <label className="mb-2 block type-eyebrow text-ink-soft">
            Free money after bills and SIPs
          </label>
          <div className="flex items-center gap-2 rounded-2xl border border-line bg-surface-sand/60 px-4 py-3 focus-within:border-accent-forest/60">
            <span className="font-display text-2xl text-accent-forest">₹</span>
            <input
              inputMode="numeric"
              value={free ? free.toLocaleString("en-IN") : ""}
              onChange={(e) => setFree(Number(e.target.value.replace(/[^\d]/g, "")) || 0)}
              placeholder="15,000"
              aria-label="Monthly free money in rupees"
              className="tnum min-w-0 flex-1 bg-transparent font-display text-2xl outline-none placeholder:text-ink-soft/40"
            />
            <span className="font-mono text-[10px] uppercase text-ink-soft">/mo</span>
          </div>

          <div className="mt-6 space-y-5">
            {BUCKETS.map((b) => {
              const rupees = (free * shares[b.id]) / total;
              return (
                <div key={b.id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2 type-h3 text-[19px] text-ink-body">
                      <span className={`h-2 w-2 shrink-0 rounded-full ${b.dot}`} aria-hidden />
                      <span className="truncate">{b.label}</span>
                    </span>
                    <span className="tnum shrink-0 font-mono text-sm text-ink-body">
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
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-line bg-surface-terracotta-tint p-6 lg:col-span-2">
          <div>
            <p className="type-eyebrow text-ink-soft">One small swap</p>
            <div className="mt-3 figure-xl text-accent-forest">{money(shifted)}</div>
            <p className="mt-3 type-body text-ink-body">
              Half your <span className="italic">Things</span> budget, into a SIP, over twenty
              years.
            </p>
            {moved ? (
              <p className="mt-3 type-body text-ink-soft">
                A price tag, not an instruction. Some things are worth it.
              </p>
            ) : null}
          </div>
          <div className="mt-6 space-y-2">
            <div className="flex h-2 overflow-hidden rounded-full" aria-hidden>
              {BUCKETS.map((b) => (
                <div
                  key={b.id}
                  className={b.bar}
                  style={{ width: `${(shares[b.id] / total) * 100}%` }}
                />
              ))}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
              Illustration at 11% a year · education only
            </p>
          </div>
        </div>
      </div>
    </Surface>
  );
}
