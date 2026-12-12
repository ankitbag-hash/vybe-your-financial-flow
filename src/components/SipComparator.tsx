import { useMemo, useState } from "react";

function fmtINR(n: number): string {
  const abs = Math.abs(Math.round(n));
  if (abs >= 1_00_00_000) return `₹${(n / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

function sipFV(monthly: number, years: number, ratePct: number): number {
  const r = ratePct / 100 / 12;
  const n = years * 12;
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

/** Live side-by-side SIP comparator — updates as inputs move, no Calculate button. */
export function SipComparator() {
  const [aMonthly, setAMonthly] = useState(10_000);
  const [bMonthly, setBMonthly] = useState(20_000);
  const [years, setYears] = useState(20);
  const [rate, setRate] = useState(12);

  const aFV = useMemo(() => sipFV(aMonthly, years, rate), [aMonthly, years, rate]);
  const bFV = useMemo(() => sipFV(bMonthly, years, rate), [bMonthly, years, rate]);
  const delta = bFV - aFV;

  return (
    <div className="rounded-2xl border border-line bg-cream-2 p-5">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Compare two SIPs · live</div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {[
          { label: "SIP A", value: aMonthly, set: setAMonthly, fv: aFV },
          { label: "SIP B", value: bMonthly, set: setBMonthly, fv: bFV },
        ].map((c) => (
          <div key={c.label} className="rounded-xl bg-cream border border-line p-4">
            <div className="text-xs text-ink-soft">{c.label} · monthly</div>
            <div className="mt-2 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft">₹</span>
              <input
                type="text" inputMode="numeric" aria-label={`${c.label}, monthly amount in rupees`}
                value={c.value ? c.value.toLocaleString("en-IN") : ""}
                onChange={(e) => c.set(Math.min(10_000_000, Number(e.target.value.replace(/[^\d]/g, "")) || 0))}
                className="w-full rounded-lg border border-line bg-cream pl-7 pr-3 py-2 text-base tabular-nums focus:outline-none focus:border-sage/60"
              />
            </div>
            <div className="mt-3 text-[10px] font-mono uppercase tracking-widest text-ink-soft">Projected FV</div>
            <div className="num text-2xl font-medium text-ink">{fmtINR(c.fv)}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="flex justify-between text-xs text-ink-soft"><span>Years</span><span className="font-mono tabular-nums">{years}</span></div>
          <input type="range" aria-label="Years" min={1} max={40} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full accent-sage mt-1" />
        </div>
        <div>
          <div className="flex justify-between text-xs text-ink-soft"><span>Expected return</span><span className="font-mono tabular-nums">{rate}%</span></div>
          <input type="range" aria-label="Expected return, % a year" min={4} max={18} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-sage mt-1" />
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-cream border border-line p-3 text-sm text-ink">
        Difference:{" "}
        <span className={`font-mono tabular-nums ${delta >= 0 ? "text-sage" : "text-terracotta"}`}>
          {delta >= 0 ? "+" : ""}{fmtINR(delta)}
        </span>{" "}
        over {years} years.
      </div>
    </div>
  );
}
