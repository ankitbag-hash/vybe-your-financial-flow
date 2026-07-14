import { useMoneyDate } from "@/hooks/use-money-date";

function fmtDate(ts: number | null): string {
  if (!ts) return "never";
  return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/** Compact retention block: cadence picker + one-tap check-in. Quiet mono-caps only. */
export function MoneyDatePanel() {
  const { state, hydrated, setCadence, checkin } = useMoneyDate();
  if (!hydrated) return null;

  return (
    <div className="rounded-2xl border border-line bg-cream-2 p-5">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Money date</div>
      <p className="mt-2 text-sm text-ink leading-relaxed">
        A quiet ritual — {state.cadence === "weekly" ? "each week" : "each month"}, take one minute to look at your money.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["weekly", "monthly"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCadence(c)}
            className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
              state.cadence === c
                ? "bg-sage text-cream border-sage"
                : "bg-cream text-ink border-line hover:border-sage/40"
            }`}
          >
            {c === "weekly" ? "Weekly" : "Monthly"}
          </button>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Last reviewed · {fmtDate(state.lastCheckin)}{state.streak > 0 ? ` · ${state.streak}-check streak` : ""}
        </div>
        <button
          type="button"
          onClick={checkin}
          className="rounded-full bg-sage text-cream text-xs font-semibold px-4 py-2 hover:bg-sage/90 transition-colors"
        >
          Nothing changed this month
        </button>
      </div>
    </div>
  );
}
