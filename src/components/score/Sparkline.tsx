import type { ScorePoint } from "@/hooks/use-score-history";

/**
 * The accumulated-history line. Small enough for a card, readable at 390px.
 */
export function Sparkline({
  points,
  width = 120,
  height = 32,
  stroke = "var(--jade)",
  showDots = false,
}: {
  points: ScorePoint[];
  width?: number;
  height?: number;
  stroke?: string;
  showDots?: boolean;
}) {
  if (points.length < 2) return null;
  const pad = 3;
  const min = Math.min(...points.map((p) => p.s)) - 4;
  const max = Math.max(...points.map((p) => p.s)) + 4;
  const xy = points.map((p, i) => {
    const x = pad + (i / (points.length - 1)) * (width - pad * 2);
    const y = height - pad - ((p.s - min) / Math.max(1, max - min)) * (height - pad * 2);
    return [x, y] as const;
  });
  const d = xy.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width, height }} aria-hidden>
      <path d={d} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {showDots
        ? xy.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.5" fill={stroke} />)
        : null}
    </svg>
  );
}
