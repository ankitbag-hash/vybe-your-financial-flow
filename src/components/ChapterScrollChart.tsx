import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";

/**
 * Scroll-linked visual header for the Chapters section.
 * A calm growing-curve that fills as the viewer scrolls into the section,
 * with three quiet milestone dots — visually reinforcing that one small
 * decision today compounds into the numbers below.
 */
export function ChapterScrollChart() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const draw = useTransform(scrollYProgress, [0.05, 0.6], [0, 1]);
  const yShift = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const fill = useTransform(scrollYProgress, [0.05, 0.75], [0, 1]);

  // Compounding-shaped curve from 5% -> 95% of width, 90% -> 15% of height.
  const path =
    "M 20 190 C 120 188, 220 175, 320 150 S 520 60, 620 30";
  const area =
    "M 20 190 C 120 188, 220 175, 320 150 S 520 60, 620 30 L 620 210 L 20 210 Z";

  return (
    <div ref={ref} className="px-4 sm:px-6 pt-10 pb-2 max-w-6xl mx-auto">
      <motion.div
        style={reduce ? undefined : { y: yShift }}
        className="relative rounded-3xl border border-line bg-gradient-to-br from-cream-2 via-cream to-butter/30 p-5 sm:p-8 overflow-hidden"
      >
        <div className="grid sm:grid-cols-[1fr_auto] gap-4 items-end mb-4 sm:mb-6">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
              The story, drawn in one line
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl leading-tight">
              Small decisions today <span className="italic text-terracotta">bend the curve</span> tomorrow.
            </h2>
          </div>
          <div className="flex gap-3 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-sage" /> saved
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-terracotta" /> invested
            </span>
          </div>
        </div>

        <svg viewBox="0 0 640 220" className="w-full h-40 sm:h-52" aria-hidden>
          <defs>
            <linearGradient id="csc-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.52 0.08 155)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="oklch(0.52 0.08 155)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Grid */}
          {[40, 90, 140, 190].map((y) => (
            <line
              key={y}
              x1="20"
              x2="620"
              y1={y}
              y2={y}
              stroke="oklch(0.9 0.012 100)"
              strokeDasharray="2 6"
            />
          ))}

          {/* Filled area — fades in with scroll */}
          <motion.path
            d={area}
            fill="url(#csc-area)"
            style={reduce ? { opacity: 1 } : { opacity: fill }}
          />
          {/* Line — draws with scroll */}
          <motion.path
            d={path}
            fill="none"
            stroke="oklch(0.52 0.08 155)"
            strokeWidth={2.5}
            strokeLinecap="round"
            pathLength={1}
            style={reduce ? { pathLength: 1 } : { pathLength: draw }}
          />

          {/* Milestone dots */}
          {[
            { cx: 120, cy: 188, label: "age 25" },
            { cx: 320, cy: 150, label: "age 35" },
            { cx: 620, cy: 30, label: "age 55" },
          ].map((d) => (
            <g key={d.label}>
              <circle cx={d.cx} cy={d.cy} r={5} fill="oklch(0.66 0.14 40)" />
              <circle
                cx={d.cx}
                cy={d.cy}
                r={10}
                fill="none"
                stroke="oklch(0.66 0.14 40)"
                strokeOpacity="0.25"
              />
              <text
                x={d.cx}
                y={d.cy - 14}
                textAnchor="middle"
                fontSize="10"
                fill="oklch(0.4 0.015 155)"
                fontFamily="ui-monospace, monospace"
              >
                {d.label}
              </text>
            </g>
          ))}
        </svg>
      </motion.div>
    </div>
  );
}
