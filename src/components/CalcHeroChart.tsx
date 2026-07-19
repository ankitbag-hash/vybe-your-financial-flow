import { motion, useReducedMotion } from "framer-motion";

/**
 * Small ambient animated hero visual for individual calculator pages.
 * Renders a self-drawing sparkline with a pulsing endpoint — evokes
 * "your numbers, moving" without needing real inputs on the marketing hero.
 */
export function CalcHeroChart({
  accent = "sage",
}: {
  accent?: "sage" | "terracotta" | "butter";
}) {
  const reduce = useReducedMotion();
  const stroke =
    accent === "terracotta"
      ? "oklch(0.66 0.14 40)"
      : accent === "butter"
      ? "oklch(0.75 0.13 92)"
      : "oklch(0.52 0.08 155)";
  const fillId = `hero-fill-${accent}`;

  return (
    <div className="relative rounded-3xl border border-line bg-gradient-to-br from-cream-2 via-cream to-butter/20 overflow-hidden">
      {/* Grid speckle */}
      <div
        className="absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.9 0.012 100) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      />
      <svg
        viewBox="0 0 600 180"
        className="relative w-full h-32 sm:h-40"
        aria-hidden
      >
        <defs>
          <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity="0.35" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 20 150 C 120 145, 200 130, 280 105 S 460 40, 580 22 L 580 170 L 20 170 Z"
          fill={`url(#${fillId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 1.6, delay: 0.4 }}
        />
        <motion.path
          d="M 20 150 C 120 145, 200 130, 280 105 S 460 40, 580 22"
          fill="none"
          stroke={stroke}
          strokeWidth={2.5}
          strokeLinecap="round"
          pathLength={1}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={reduce ? { duration: 0 } : { duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.circle
          cx={580}
          cy={22}
          r={6}
          fill={stroke}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={reduce ? { duration: 0 } : { delay: 1.7 }}
        />
        <motion.circle
          cx={580}
          cy={22}
          r={14}
          fill="none"
          stroke={stroke}
          strokeOpacity={0.35}
          initial={{ opacity: 0 }}
          animate={reduce ? { opacity: 0.5 } : { opacity: [0.6, 0, 0.6], scale: [1, 1.6, 1] }}
          transition={reduce ? { duration: 0 } : { duration: 2.6, delay: 1.9, repeat: Infinity }}
        />
      </svg>
      <div className="relative px-5 sm:px-7 pb-5 pt-1 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-soft">
        <span>your number, animated</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse-soft"
            style={{ background: stroke }}
          />
          live
        </span>
      </div>
    </div>
  );
}
