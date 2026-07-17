import { motion, useInView, useReducedMotion } from "framer-motion";
import { useMemo, useRef } from "react";

type Props = {
  monthly: number;
  years: number;
  ratePct?: number;
  className?: string;
};

/** Calm SVG asset-accumulation curve with a subtle draw-on animation. */
export function AssetCurve({ monthly, years, ratePct = 8, className }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  const { path, area, maxLabel, midLabel } = useMemo(() => {
    const r = ratePct / 100 / 12;
    const total = Math.max(1, years);
    const points: { x: number; y: number; v: number }[] = [];
    const w = 600;
    const h = 180;
    const pad = { l: 8, r: 8, t: 12, b: 22 };
    const steps = Math.max(24, total * 2);
    let max = 0;
    for (let i = 0; i <= steps; i++) {
      const y = (i / steps) * total;
      const n = y * 12;
      const fv = r === 0 ? monthly * n : monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
      points.push({ x: y, y: fv, v: fv });
      if (fv > max) max = fv;
    }
    if (max <= 0) max = 1;
    const px = (x: number) => pad.l + (x / total) * (w - pad.l - pad.r);
    const py = (y: number) => pad.t + (1 - y / max) * (h - pad.t - pad.b);
    const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${px(p.x).toFixed(1)},${py(p.y).toFixed(1)}`).join(" ");
    const areaD = `${d} L${px(total).toFixed(1)},${(h - pad.b).toFixed(1)} L${px(0).toFixed(1)},${(h - pad.b).toFixed(1)} Z`;
    const fmt = (n: number) =>
      n >= 1_00_00_000 ? `₹${(n / 1_00_00_000).toFixed(1)}Cr`
      : n >= 1_00_000 ? `₹${(n / 1_00_000).toFixed(1)}L`
      : `₹${Math.round(n).toLocaleString("en-IN")}`;
    return { path: d, area: areaD, maxLabel: fmt(max), midLabel: `${Math.round(total / 2)}y` };
  }, [monthly, years, ratePct]);

  return (
    <svg
      ref={ref}
      viewBox="0 0 600 180"
      preserveAspectRatio="none"
      role="img"
      aria-label="Projected asset accumulation curve"
      className={className}
    >
      <defs>
        <linearGradient id="asset-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#asset-fill)"
        initial={{ opacity: 0 }}
        animate={inView || reduce ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ color: "hsl(var(--terracotta, 12 55% 55%))" }}
      />
      <motion.path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-terracotta"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={inView ? { pathLength: 1 } : { pathLength: reduce ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      />
      <text x="8" y="14" className="fill-current text-ink-soft" style={{ font: "10px ui-monospace, monospace" }}>
        {maxLabel}
      </text>
      <text x="300" y="175" textAnchor="middle" className="fill-current text-ink-soft" style={{ font: "10px ui-monospace, monospace" }}>
        {midLabel}
      </text>
      <text x="592" y="175" textAnchor="end" className="fill-current text-ink-soft" style={{ font: "10px ui-monospace, monospace" }}>
        {years}y
      </text>
    </svg>
  );
}
