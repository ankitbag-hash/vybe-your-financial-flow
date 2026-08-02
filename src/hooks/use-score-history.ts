import { useCallback, useEffect, useState } from "react";

/**
 * Score history + streak. localStorage-first so anonymous users get the full
 * experience; signed-in sync rides on the existing planner cloud sync.
 */

export interface ScorePoint {
  t: number; // epoch ms
  s: number; // 0-100
}

export interface ScoreHistory {
  points: ScorePoint[];
  /** Consecutive months with at least one real visit that had a score. */
  streak: number;
  lastMonth: string | null; // "2026-08"
}

const KEY = "vybe.scoreHistory.v1";
const EMPTY: ScoreHistory = { points: [], streak: 0, lastMonth: null };

function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function prevMonthKey(k: string) {
  const [y, m] = k.split("-").map(Number);
  const d = new Date(y!, (m! - 1) - 1, 1);
  return monthKey(d);
}

function read(): ScoreHistory {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...(JSON.parse(raw) as Partial<ScoreHistory>) };
  } catch {
    return EMPTY;
  }
}

function write(h: ScoreHistory) {
  try {
    localStorage.setItem(KEY, JSON.stringify(h));
  } catch {
    /* ignore */
  }
}

export function useScoreHistory() {
  const [history, setHistory] = useState<ScoreHistory>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHistory(read());
    setHydrated(true);
  }, []);

  /** Record a real, settled score. One entry per calendar month. */
  const record = useCallback((score: number) => {
    if (!Number.isFinite(score) || score <= 0) return;
    setHistory((h) => {
      const mk = monthKey();
      const already = h.lastMonth === mk;
      // Streak only grows on a genuinely new month that follows the last one.
      const streak = already
        ? h.streak
        : h.lastMonth === prevMonthKey(mk)
          ? h.streak + 1
          : 1;

      const points = already
        ? [...h.points.slice(0, -1), { t: Date.now(), s: score }]
        : [...h.points, { t: Date.now(), s: score }].slice(-24);

      const next: ScoreHistory = { points, streak, lastMonth: mk };
      write(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    write(EMPTY);
    setHistory(EMPTY);
  }, []);

  const previous = history.points.length > 1 ? history.points[history.points.length - 2]! : null;
  const latest = history.points.length ? history.points[history.points.length - 1]! : null;
  const delta = previous && latest ? latest.s - previous.s : null;

  const previousLabel = previous
    ? new Date(previous.t).toLocaleDateString("en-IN", { month: "long" })
    : null;

  return { history, hydrated, record, reset, delta, previousLabel, latest };
}
