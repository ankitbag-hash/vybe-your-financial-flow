import { useCallback, useEffect, useState } from "react";

import { ApiError } from "@/lib/api.gen";

export type Answer<T> = { status: "idle" | "loading" | "failed" | "busy" } | { status: "ready"; out: T };

/** Asks the planner's server for an answer whenever `key` changes; `key` null means there is nothing to ask yet. */
export function useAnswer<T>(key: string | null, ask: () => Promise<T>): [Answer<T>, () => void] {
  const [answer, setAnswer] = useState<Answer<T>>({ status: "idle" });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (key === null) {
      setAnswer({ status: "idle" });
      return;
    }
    let stale = false;
    setAnswer({ status: "loading" });
    ask()
      .then((out) => {
        if (!stale) setAnswer({ status: "ready", out });
      })
      .catch((e: unknown) => {
        if (!stale) setAnswer({ status: e instanceof ApiError && e.status === 429 ? "busy" : "failed" });
      });
    return () => {
      stale = true;
    };
    // `ask` is rebuilt on every render; `key` names what it asks.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);
  return [answer, useCallback(() => setAttempt((n) => n + 1), [])];
}
