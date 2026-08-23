import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useSpring } from "framer-motion";

/**
 * The signature scrollytelling section. A single green line grows across
 * the screen from age 25 to 55 while a counter ticks ₹15,000/mo → ₹5.3 Cr.
 * Three captions crossfade at scroll thresholds.
 *
 * Uses a tall wrapper + a `sticky` inner panel so the section stays pinned
 * as the user scrolls through it.
 */
export function FreedomScrollStory() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });

  // Curve of ₹15k/mo SIP at ~11% CAGR, 30 years, in crores.
  // FV at 30y ≈ ₹5.3 Cr. Sample at 12 points, 25 → 55.
  const points = [
    { age: 25, cr: 0 },
    { age: 27, cr: 0.05 },
    { age: 30, cr: 0.15 },
    { age: 33, cr: 0.3 },
    { age: 36, cr: 0.55 },
    { age: 39, cr: 0.9 },
    { age: 42, cr: 1.4 },
    { age: 45, cr: 2.1 },
    { age: 48, cr: 3.0 },
    { age: 51, cr: 4.0 },
    { age: 53, cr: 4.7 },
    { age: 55, cr: 5.3 },
  ];
  const W = 900, H = 300, padL = 40, padR = 20, padT = 30, padB = 40;
  const maxCr = 5.3;
  const x = (age: number) => padL + ((age - 25) / 30) * (W - padL - padR);
  const y = (cr: number) => H - padB - (cr / maxCr) * (H - padT - padB);
  const d =
    "M " +
    points.map((pt) => `${x(pt.age).toFixed(1)} ${y(pt.cr).toFixed(1)}`).join(" L ");

  const pathLength = useTransform(p, [0, 1], [reduce ? 1 : 0, 1]);

  // Counter interpolates crores based on scroll progress.
  const cr = useTransform(p, (v) => {
    const idx = Math.min(points.length - 1, Math.floor(v * (points.length - 1)));
    const nextIdx = Math.min(points.length - 1, idx + 1);
    const local = v * (points.length - 1) - idx;
    const val = points[idx].cr + (points[nextIdx].cr - points[idx].cr) * local;
    return val;
  });
  const crLabel = useTransform(cr, (v) =>
    v < 0.01 ? "₹15,000 /mo" : `₹${v.toFixed(2)} Cr`,
  );
  const age = useTransform(p, (v) => Math.round(25 + v * 30));
  const ageLabel = useTransform(age, (v) => `Age ${v}`);

  // Three captions crossfading in bands.
  const cap1 = useTransform(p, [0.0, 0.15, 0.35, 0.45], [1, 1, 0, 0]);
  const cap2 = useTransform(p, [0.35, 0.45, 0.65, 0.75], [0, 1, 1, 0]);
  const cap3 = useTransform(p, [0.65, 0.75, 1.0, 1.0], [0, 1, 1, 1]);

  return (
    <section
      ref={wrapRef}
      className="relative"
      style={{ height: "260vh" }}
      aria-label="₹15,000 a month becomes ₹5.3 crore in 30 years"
    >
      <div className="sticky top-0 h-[100svh] flex items-center overflow-hidden inkwell-stage">
        <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
          <div className="text-center">
            <div className="text-[11px] font-mono uppercase tracking-widest text-jade">
              A thirty-year story in one line
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl leading-tight text-balance text-on-inkwell">
              <motion.span>{crLabel}</motion.span>
              <span className="text-on-inkwell-soft"> · </span>
              <motion.span className="italic text-amber">{ageLabel}</motion.span>
            </h2>
          </div>

          <div className="mt-6">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-[220px] sm:h-[300px]">
              {/* Axis line */}
              <line
                x1={padL} y1={H - padB} x2={W - padR} y2={H - padB}
                stroke="var(--inkwell-line)" strokeWidth="1"
              />
              {/* Age ticks */}
              {[25, 35, 45, 55].map((a) => (
                <g key={a}>
                  <line
                    x1={x(a)} y1={H - padB} x2={x(a)} y2={H - padB + 5}
                    stroke="var(--on-inkwell-soft)" strokeWidth="1" opacity="0.5"
                  />
                  <text
                    x={x(a)} y={H - padB + 20}
                    textAnchor="middle"
                    fontSize="11"
                    fill="var(--on-inkwell-soft)"
                    className="font-mono"
                  >
                    {a}
                  </text>
                </g>
              ))}
              {/* Growing area under curve */}
              <motion.path
                d={`${d} L ${x(55).toFixed(1)} ${H - padB} L ${x(25).toFixed(1)} ${H - padB} Z`}
                fill="color-mix(in oklch, var(--jade) 18%, transparent)"
                style={{ opacity: p }}
              />
              {/* Growing line */}
              <motion.path
                d={d}
                fill="none"
                stroke="var(--jade)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ pathLength }}
              />
            </svg>
          </div>

          <div className="mt-6 h-[3.5rem] relative">
            <motion.p
              style={{ opacity: cap1 }}
              className="absolute inset-0 text-center font-display italic text-xl sm:text-2xl text-on-inkwell-soft"
            >
              Boring in month 6.
            </motion.p>
            <motion.p
              style={{ opacity: cap2 }}
              className="absolute inset-0 text-center font-display italic text-xl sm:text-2xl text-on-inkwell-soft"
            >
              Quiet by year 10.
            </motion.p>
            <motion.p
              style={{ opacity: cap3 }}
              className="absolute inset-0 text-center font-display italic text-xl sm:text-2xl text-amber"
            >
              Life-changing by year 25.
            </motion.p>
          </div>

          <div className="mt-2 text-center text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
            Example only · Nifty 50 20Y CAGR ~12%. Not a promise.
          </div>
        </div>
      </div>
    </section>
  );
}
