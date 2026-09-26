import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "@tanstack/react-router";

type BtnProps = ComponentPropsWithoutRef<"button"> & { children: ReactNode };

/** Button with a soft press (scale 0.98) and hover lift. Transform-only. */
export function PressableButton({ children, className, ...rest }: BtnProps) {
  return (
    <button className={`pressable ${className ?? ""}`} {...rest}>
      {children}
    </button>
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
  return (
    <Link to={to} hash={hash} className={`pressable ${className ?? ""}`} onClick={onClick}>
      {children}
    </Link>
  );
}
