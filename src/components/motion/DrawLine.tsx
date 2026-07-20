import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Wraps children (typically an SVG <path>) and draws it in when scrolled
 * into view. Consumers should render a <motion.path pathLength /> inside.
 */
export function DrawInView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} className={className} data-inview={inView}>
      {children}
    </div>
  );
}

/** A motion path that draws itself from 0 to 1. */
export function DrawPath({
  d,
  stroke = "currentColor",
  strokeWidth = 2,
  duration = 1.4,
  active,
  className,
}: {
  d: string;
  stroke?: string;
  strokeWidth?: number;
  duration?: number;
  active: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      className={className}
      initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
      animate={{ pathLength: reduce || active ? 1 : 0 }}
      transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
