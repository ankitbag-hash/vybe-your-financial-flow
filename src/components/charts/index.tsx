import type { ReactNode } from "react";

/**
 * Minimal SVG chart primitives. Plain props only — every number passed in
 * must come from an existing engine (planner store, insights, math, score
 * history or EXAMPLE_PROFILE). No business logic lives here.
 */

export function ScoreRing({ score, size = 132, label }: { score: number; size?: number; label?: string }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label ?? `Score ${score} of 100`} className="shrink-0">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line)" strokeWidth={6} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--accent-forest)" strokeWidth={6} strokeLinecap="round"
        strokeDasharray={`${c * pct} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} className="chart-draw" />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle" className="num" style={{ fontSize: size * 0.3, fill: "var(--ink)" }}>{score}</text>
    </svg>
  );
}

export function LineChart({ points, height = 120, label, format = String, target }: {
  points: { x: string; y: number }[]; height?: number; label: string; format?: (n: number) => string; target?: number;
}) {
  if (points.length < 2) return null;
  const w = 320, pad = 6;
  const ys = points.map((p) => p.y).concat(target ?? []);
  const min = Math.min(...ys, 0), max = Math.max(...ys) || 1;
  const sx = (i: number) => pad + (i / (points.length - 1)) * (w - pad * 2);
  const sy = (v: number) => Math.round((height - pad - ((v - min) / (max - min || 1)) * (height - pad * 2 - 14)) * 10) / 10;
  const d = points.map((p, i) => `${i ? "L" : "M"}${sx(i).toFixed(1)},${sy(p.y).toFixed(1)}`).join(" ");
  const last = points[points.length - 1];
  return (
    <figure className="min-w-0">
      <svg viewBox={`0 0 ${w} ${height}`} className="h-auto w-full" role="img" aria-label={`${label}: ${points.map((p) => `${p.x} ${format(p.y)}`).join(", ")}`}>
        <line x1={pad} x2={w - pad} y1={height - pad} y2={height - pad} stroke="var(--line)" />
        {target !== undefined ? <><line x1={pad} x2={w - pad} y1={sy(target)} y2={sy(target)} stroke="var(--ink-soft)" strokeDasharray="3 4" strokeWidth={1} /><text x={pad} y={sy(target) - 4} className="num" style={{ fontSize: 10, fill: "var(--ink-soft)" }}>Target {format(target)}</text></> : null}
        <path d={d} fill="none" stroke="var(--accent-forest)" strokeWidth={1.75} className="chart-draw" />
        <circle cx={sx(points.length - 1)} cy={sy(last.y)} r={3} fill="var(--accent-forest)" />
      </svg>
      <figcaption className="mt-1 flex justify-between text-[11px] text-ink-soft"><span>{points[0].x}</span><span>{last.x}</span></figcaption>
    </figure>
  );
}

const DONUT_COLORS = ["var(--accent-forest)", "var(--sage-glow)", "var(--ink-soft)", "var(--clay)", "var(--amber)", "var(--line)"];

export function AllocationDonut({ slices, size = 112, children }: { slices: { label: string; value: number }[]; size?: number; children?: ReactNode }) {
  const total = slices.reduce((a, s) => a + Math.max(0, s.value), 0);
  if (total <= 0) return null;
  const r = size / 2 - 10, c = 2 * Math.PI * r;
  let offset = 0;
  const shown = slices.filter((s) => s.value > 0);
  return (
    <div className="flex min-w-0 items-center gap-4">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={shown.map((s) => `${s.label} ${Math.round((s.value / total) * 100)}%`).join(", ")} className="shrink-0">
        {shown.map((s, i) => {
          const len = (s.value / total) * c;
          const el = <circle key={s.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={DONUT_COLORS[i % DONUT_COLORS.length]} strokeWidth={12}
            strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} transform={`rotate(-90 ${size / 2} ${size / 2})`} />;
          offset += len;
          return el;
        })}
      </svg>
      <ul className="min-w-0 space-y-1 text-[13px]">
        {shown.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: DONUT_COLORS[i % DONUT_COLORS.length] }} /><span className="truncate text-ink-body">{s.label}</span><span className="num ml-auto pl-2 text-ink-soft">{Math.round((s.value / total) * 100)}%</span></li>
        ))}
        {children}
      </ul>
    </div>
  );
}

export function HBar({ value, tone = "forest" }: { value: number; tone?: "forest" | "clay" | "neutral" }) {
  const color = tone === "forest" ? "var(--accent-forest)" : tone === "clay" ? "var(--accent-terracotta)" : "var(--ink-soft)";
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-line" aria-hidden>
      <div className="chart-grow h-full rounded-full" style={{ width: `${Math.max(2, Math.min(100, value))}%`, background: color }} />
    </div>
  );
}

/** Income → fixed → variable → investing → surplus/deficit as stacked flow bar. */
export function CashFlow({ income, fixed, variable, investing, fmt }: { income: number; fixed: number; variable: number; investing: number; fmt: (n: number) => string }) {
  const out = fixed + variable + investing;
  const surplus = income - out;
  const base = Math.max(income, out) || 1;
  const parts = [
    { k: "Fixed costs", v: fixed, c: "var(--ink-soft)" },
    { k: "Variable spending", v: variable, c: "var(--line-strong, #cfc8b8)" },
    { k: "Investing", v: investing, c: "var(--accent-forest)" },
    surplus >= 0 ? { k: "Surplus", v: surplus, c: "var(--sage-glow)" } : null,
  ].filter(Boolean) as { k: string; v: number; c: string }[];
  return (
    <div className="min-w-0">
      <div className="flex items-baseline justify-between text-[13px]"><span className="text-ink-soft">Income</span><span className="num amount text-ink">{fmt(income)}</span></div>
      <div className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-line" role="img" aria-label={parts.map((p) => `${p.k} ${fmt(p.v)}`).join(", ")}>
        {parts.map((p) => <div key={p.k} style={{ width: `${(p.v / base) * 100}%`, background: p.c }} />)}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px] sm:grid-cols-4">
        {parts.map((p) => <li key={p.k} className="flex min-w-0 items-center gap-1.5"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: p.c }} /><span className="truncate text-ink-soft">{p.k}</span><span className="num amount ml-auto text-ink">{fmt(p.v)}</span></li>)}
      </ul>
      {surplus < 0 ? <p className="mt-3 text-[14px] font-medium text-accent-terracotta">Deficit <span className="num amount">−{fmt(-surplus)}</span>/month — spending and SIPs exceed income.</p> : null}
    </div>
  );
}
