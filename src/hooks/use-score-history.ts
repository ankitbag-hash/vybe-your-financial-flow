import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/**
 * Score history + monthly streak.
 *
 * localStorage-first so anonymous people get the whole experience, with a
 * best-effort mirror into Supabase for signed-in people so the history — the
 * thing that makes coming back worthwhile — survives a new device.
 *
 * The cadence is MONTHLY. Money does not move meaningfully day to day, so a
 * daily streak would be a fake number. One honest check per calendar month.
 */

export interface ScorePoint {
  t: number; // epoch ms
  s: number; // 0-100
  m?: string; // "2026-08"
}

export interface ScoreHistory {
  points: ScorePoint[];
  /** Consecutive calendar months with a re-check. */
  streak: number;
  lastMonth: string | null; // "2026-08"
}

const KEY = "vybe.scoreHistory.v1";
const EMPTY: ScoreHistory = { points: [], streak: 0, lastMonth: null };

export function monthKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function prevMonthKey(k: string) {
  const [y, m] = k.split("-").map(Number);
  const d = new Date(y!, m! - 2, 1);
  return monthKey(d);
}

export function monthLabel(k: string) {
  const [y, m] = k.split("-").map(Number);
  return new Date(y!, m! - 1, 1).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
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

/** Recompute the consecutive-month streak from the points themselves. */
function streakFrom(points: ScorePoint[]): number {
  const months = [...new Set(points.map((p) => p.m ?? monthKey(new Date(p.t))))].sort();
  if (!months.length) return 0;
  let streak = 1;
  for (let i = months.length - 1; i > 0; i--) {
    if (months[i - 1] === prevMonthKey(months[i]!)) streak++;
    else break;
  }
  return streak;
}

function merge(a: ScorePoint[], b: ScorePoint[]): ScorePoint[] {
  const byMonth = new Map<string, ScorePoint>();
  for (const p of [...a, ...b]) {
    const m = p.m ?? monthKey(new Date(p.t));
    const prev = byMonth.get(m);
    if (!prev || p.t >= prev.t) byMonth.set(m, { ...p, m });
  }
  return [...byMonth.values()].sort((x, y) => (x.m! < y.m! ? -1 : 1)).slice(-36);
}

export function useScoreHistory() {
  const [history, setHistory] = useState<ScoreHistory>(EMPTY);
  const [hydrated, setHydrated] = useState(false);
  const cloudRef = useRef(false);

  useEffect(() => {
    const local = read();
    setHistory(local);
    setHydrated(true);

    // Best-effort cloud pull + merge for signed-in people.
    let cancelled = false;
    (async () => {
      try {
        const { data: auth } = await supabase.auth.getUser();
        if (!auth.user || cancelled) return;
        cloudRef.current = true;
        const { data } = await supabase
          .from("score_history")
          .select("month, score, created_at")
          .order("month", { ascending: true });
        if (cancelled || !data) return;
        const remote: ScorePoint[] = data.map((r) => ({
          t: new Date(r.created_at as string).getTime(),
          s: Number(r.score),
          m: r.month as string,
        }));
        const points = merge(local.points, remote);
        const next: ScoreHistory = {
          points,
          streak: streakFrom(points),
          lastMonth: points.length ? points[points.length - 1]!.m! : null,
        };
        write(next);
        setHistory(next);
      } catch {
        /* history is a nicety — never block the page on it */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  /** Record a real, settled score. One entry per calendar month. */
  const record = useCallback((score: number) => {
    if (!Number.isFinite(score) || score <= 0) return;
    const mk = monthKey();
    setHistory((h) => {
      const points = merge(h.points, [{ t: Date.now(), s: score, m: mk }]);
      const next: ScoreHistory = { points, streak: streakFrom(points), lastMonth: mk };
      write(next);
      return next;
    });
    if (cloudRef.current) {
      (async () => {
        try {
          const { data: auth } = await supabase.auth.getUser();
          if (!auth.user) return;
          await supabase
            .from("score_history")
            .upsert({ user_id: auth.user.id, month: mk, score }, { onConflict: "user_id,month" });
        } catch {
          /* ignore */
        }
      })();
    }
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

  /** True once a new calendar month has begun since the last recorded check. */
  const dueForRecheck = hydrated && !!history.lastMonth && history.lastMonth !== monthKey();

  return { history, hydrated, record, reset, delta, previousLabel, latest, dueForRecheck };
}
