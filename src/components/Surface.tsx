import type { ReactNode } from "react";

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
  void reveal;

  return (
    <section
      id={id}
      className={`relative isolate ${SURFACE_CLASS[surface]} ${grain ? "grain" : ""} ${className}`}
    >
      <div
        className={`relative z-10 px-4 sm:px-6 py-12 sm:py-16 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
