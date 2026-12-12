import { useMemo, useState } from "react";

// Simplified FY 2025-26 (and structurally-identical FY 2026-27) slab calculators
// for the /tax-planner marketing page comparator. The authoritative engine
// with HRA/NPS/surcharge/cess lives in the main planner on the homepage.

function newRegimeTax(taxable: number): number {
  const slabs: [number, number][] = [
    [400_000, 0], [800_000, 0.05], [1_200_000, 0.10], [1_600_000, 0.15],
    [2_000_000, 0.20], [2_400_000, 0.25], [Infinity, 0.30],
  ];
  let last = 0, tax = 0;
  for (const [cap, rate] of slabs) {
    if (taxable <= last) break;
    const chunk = Math.min(taxable, cap) - last;
    tax += chunk * rate;
    last = cap;
    if (taxable <= cap) break;
  }
  // 87A rebate — nil tax up to ₹12L taxable
  if (taxable <= 1_200_000) tax = 0;
  return tax * 1.04; // cess
}

function oldRegimeTax(taxable: number): number {
  const slabs: [number, number][] = [
    [250_000, 0], [500_000, 0.05], [1_000_000, 0.20], [Infinity, 0.30],
  ];
  let last = 0, tax = 0;
  for (const [cap, rate] of slabs) {
    if (taxable <= last) break;
    const chunk = Math.min(taxable, cap) - last;
    tax += chunk * rate;
    last = cap;
    if (taxable <= cap) break;
  }
  if (taxable <= 500_000) tax = 0; // 87A
  return tax * 1.04;
}

function fmtINR(n: number): string {
  const abs = Math.round(n);
  if (abs >= 1_00_000) return `₹${(n / 1_00_000).toFixed(2)} L`;
  return `₹${abs.toLocaleString("en-IN")}`;
}

export function TaxComparator() {
  const [gross, setGross] = useState(1_800_000);
  const [ded, setDed] = useState(250_000); // old-regime deductions beyond standard

  const { newTax, oldTax, delta, winner } = useMemo(() => {
    const newTaxable = Math.max(0, gross - 75_000);
    const oldTaxable = Math.max(0, gross - 50_000 - ded);
    const n = newRegimeTax(newTaxable);
    const o = oldRegimeTax(oldTaxable);
    return { newTax: n, oldTax: o, delta: Math.abs(n - o), winner: n <= o ? "new" : "old" };
  }, [gross, ded]);

  return (
    <div className="rounded-2xl border border-line bg-cream-2 p-5">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Old vs new regime · live · FY 2025-26 & 2026-27</div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <div className="text-xs text-ink-soft">Gross salary (annual)</div>
          <div className="mt-2 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft">₹</span>
            <input
              type="text" inputMode="numeric" aria-label="Gross salary a year, in rupees"
              value={gross ? gross.toLocaleString("en-IN") : ""}
              onChange={(e) => setGross(Math.min(100_000_000, Number(e.target.value.replace(/[^\d]/g, "")) || 0))}
              className="w-full rounded-lg border border-line bg-cream pl-7 pr-3 py-2 text-base tabular-nums focus:outline-none focus:border-sage/60"
            />
          </div>
        </div>
        <div>
          <div className="text-xs text-ink-soft">Old-regime deductions (80C + 80D + HRA + NPS…)</div>
          <div className="mt-2 relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-soft">₹</span>
            <input
              type="text" inputMode="numeric" aria-label="Old-regime deductions a year, in rupees"
              value={ded ? ded.toLocaleString("en-IN") : ""}
              onChange={(e) => setDed(Math.min(5_000_000, Number(e.target.value.replace(/[^\d]/g, "")) || 0))}
              className="w-full rounded-lg border border-line bg-cream pl-7 pr-3 py-2 text-base tabular-nums focus:outline-none focus:border-sage/60"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className={`rounded-xl bg-cream border p-4 ${winner === "new" ? "border-sage" : "border-line"}`}>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">New regime</div>
          <div className="mt-1 font-display text-2xl tabular-nums">{fmtINR(newTax)}</div>
           {winner === "new" && <div aria-label="Lower tax: New regime" className="mt-1 text-[10px] font-mono uppercase tracking-widest text-sage">Lower tax</div>}
        </div>
        <div className={`rounded-xl bg-cream border p-4 ${winner === "old" ? "border-sage" : "border-line"}`}>
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Old regime</div>
          <div className="mt-1 font-display text-2xl tabular-nums">{fmtINR(oldTax)}</div>
           {winner === "old" && <div aria-label="Lower tax: Old regime" className="mt-1 text-[10px] font-mono uppercase tracking-widest text-sage">Lower tax</div>}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-cream border border-line p-3 text-sm">
        Delta: <span className="font-mono tabular-nums text-terracotta">{fmtINR(delta)}</span> per year — the <span className="text-sage font-medium">{winner}</span> regime is cheaper at this income and deduction level.
      </div>
      <p className="mt-3 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
        Education only · not investment advice
      </p>
    </div>
  );
}
