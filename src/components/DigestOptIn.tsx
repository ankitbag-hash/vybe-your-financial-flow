import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { track } from "@/lib/analytics";

/**
 * Monthly reminder opt-in.
 *
 * Opt-in only, one email a month, one click to stop. The promise that makes it
 * acceptable: the email contains no financial figures whatsoever. It is a
 * nudge and a link, nothing more — your numbers stay on your device.
 */
export function DigestOptIn({ onInk = false }: { onInk?: boolean }) {
  const [state, setState] = useState<"loading" | "anon" | "off" | "on">("loading");
  const [email, setEmail] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data: auth } = await supabase.auth.getUser();
        if (cancelled) return;
        if (!auth.user) {
          setState("anon");
          return;
        }
        setEmail(auth.user.email ?? null);
        const { data } = await supabase
          .from("digest_optins")
          .select("active")
          .eq("user_id", auth.user.id)
          .maybeSingle();
        if (cancelled) return;
        setState(data?.active ? "on" : "off");
      } catch {
        if (!cancelled) setState("anon");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Optimistic: the tick changes at once, the save runs in the background, and a failed save puts the tick back
  // with a message instead of silently flipping.
  const toggle = async (next: boolean) => {
    const prev = state;
    setErr(null);
    setState(next ? "on" : "off");
    setSaving(true);
    try {
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user?.email) {
        setState("anon");
        return;
      }
      const { error } = await supabase
        .from("digest_optins")
        .upsert(
          { user_id: auth.user.id, email: auth.user.email, active: next },
          { onConflict: "user_id" },
        );
      if (error) throw error;
      track(next ? "digest_opt_in" : "digest_opt_out", {});
    } catch {
      setState(prev);
      setErr(next ? "Couldn't switch the reminder on. Check your connection and try again." : "Couldn't switch the reminder off. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  const muted = onInk ? "text-on-inkwell-soft" : "text-ink-soft";
  const body = onInk ? "text-on-inkwell" : "text-ink";

  if (state === "loading") return null;

  if (state === "anon") {
    return (
      <p className={`text-sm ${muted} leading-relaxed`}>
        Want a nudge on the 1st of each month? Sign in once and switch it on. One email a month,
        with nothing about your money in it — a reminder, a link back here and, if you use the card planner,
        any rule changes to cards you hold.
      </p>
    );
  }

  return (
    <div>
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={state === "on"}
          disabled={saving}
          onChange={(e) => toggle(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[var(--jade)]"
        />
        <span className={`text-sm leading-relaxed ${body}`}>
          Email me on the 1st of each month to re-check my score
          {email ? <span className={muted}> · {email}</span> : null}
          <span className={`block text-[12px] ${muted} mt-1`}>
            One email a month. It contains nothing about your money (no score, balances or spending) —
            a reminder, a link, and any rule changes to cards you hold in the card planner. One click to stop, no sign-in needed.
          </span>
        </span>
      </label>
      {err ? (
        <p role="alert" className="mt-2 text-[12px] text-clay">
          {err}
        </p>
      ) : null}
    </div>
  );
}
