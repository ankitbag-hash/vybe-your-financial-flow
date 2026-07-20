import { motion, useReducedMotion } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type BtnProps = ComponentPropsWithoutRef<"button"> & { children: ReactNode };

/** Button with a soft press (scale 0.98) and hover lift. Transform-only. */
export function PressableButton({ children, className, ...rest }: BtnProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return (
      <button className={className} {...rest}>
        {children}
      </button>
    );
  }
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className={className}
      {...(rest as ComponentPropsWithoutRef<typeof motion.button>)}
    >
      {children}
    </motion.button>
  );
}

/** Link with the same press micro-interaction. */
export function PressableLink({
  to,
  hash,
  className,
  children,
  onClick,
}: {
  to: string;
  hash?: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const reduce = useReducedMotion();
  const inner = (
    <Link to={to} hash={hash} className={className} onClick={onClick}>
      {children}
    </Link>
  );
  if (reduce) return inner;
  return (
    <motion.span
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -1 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="inline-block"
    >
      {inner}
    </motion.span>
  );
}
