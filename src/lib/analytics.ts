// Privacy-first analytics helpers. Wraps window.plausible if present.
// Never pass financial values as event props.

type PlausibleFn = (event: string, opts?: { props?: Record<string, string> }) => void;

export function track(event: string, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  // Broadcast to in-app listeners (activity ticker, tour, badges) regardless of plausible.
  try {
    window.dispatchEvent(new CustomEvent("vybe:event", { detail: { event, props } }));
  } catch {
    /* ignore */
  }
  const p = (window as unknown as { plausible?: PlausibleFn }).plausible;
  if (typeof p !== "function") return;
  try {
    p(event, props ? { props } : undefined);
  } catch {
    /* ignore */
  }
}

/** Fires the given event once per browser session. */
export function trackOncePerSession(key: string, event: string, props?: Record<string, string>) {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    /* ignore */
  }
  track(event, props);
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
