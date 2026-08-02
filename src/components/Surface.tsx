import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";

export type SurfaceName =
  | "cream"
  | "sand"
  | "terracotta-tint"
  | "green-tint"
  | "ink"
  | "wash";

const SURFACE_CLASS: Record<SurfaceName, string> = {
  cream: "surface-cream",
  sand: "surface-sand",
  "terracotta-tint": "surface-terracotta-tint",
  "green-tint": "surface-green-tint",
  ink: "surface-ink",
  wash: "wash-warm",
};

/**
 * Every homepage section sits on a Surface. Adjacent sections never share
 * one, which is what gives the page its rhythm — and it means each section
 * has a coloured floor and ceiling instead of an ambiguous cream void.
 *
 * Padding is 48–64px on mobile by design; nothing here uses 100vh.
 */
export function Surface({
  surface,
  grain = false,
  id,
  className = "",
  innerClassName = "",
  reveal = true,
  children,
}: {
  surface: SurfaceName;
  grain?: boolean;
  id?: string;
  className?: string;
  innerClassName?: string;
  /** Hero must never fade in — LCP text is painted immediately. */
  reveal?: boolean;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const animate = reveal && !reduce;

  return (
    <section
      id={id}
      className={`relative isolate ${SURFACE_CLASS[surface]} ${grain ? "grain" : ""} ${className}`}
    >
      <motion.div
        ref={ref}
        className={`relative z-10 px-4 sm:px-6 py-12 sm:py-16 ${innerClassName}`}
        initial={animate ? { opacity: 0, y: 16 } : false}
        animate={animate ? (inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }) : undefined}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}
