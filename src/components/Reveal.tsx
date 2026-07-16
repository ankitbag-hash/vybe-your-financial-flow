import { motion, useInView, useReducedMotion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "ul" | "li" | "article";
  className?: string;
  id?: string;
};

/** Calm fade-and-rise as content enters view. Animates once. */
export function Reveal({ children, delay = 0, as = "div", className, id }: RevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const MotionTag = motion[as] as typeof motion.div;
  if (reduce) {
    const Tag = as;
    return (
      <Tag ref={ref as never} id={id} className={className}>
        {children}
      </Tag>
    );
  }
  return (
    <MotionTag
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}

/** Stagger children by wrapping in Reveal with incrementing delays. */
export function RevealStagger({ children, step = 0.08, className }: { children: ReactNode[]; step?: number; className?: string }) {
  return (
    <div className={className}>
      {children.map((c, i) => (
        <Reveal key={i} delay={i * step}>
          {c}
        </Reveal>
      ))}
    </div>
  );
}

/** Counts up from 0 to `to` when scrolled into view, once. */
export function CountUp({ to, duration = 1, format }: { to: number; duration?: number; format?: (n: number) => string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const mv = useMotionValue(reduce ? to : 0);
  const rounded = useTransform(mv, (v) => (format ? format(v) : Math.round(v).toString()));

  useEffect(() => {
    if (reduce) {
      mv.set(to);
      return;
    }
    if (!inView) return;
    const controls = animate(mv, to, { duration, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [inView, to, duration, reduce, mv]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}
