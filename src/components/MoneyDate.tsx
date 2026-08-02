import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useMoneyDate } from "@/hooks/use-money-date";
import { useScoreHistory } from "@/hooks/use-score-history";
import { usePlanner, totalMonthlySip } from "@/planner/store";
import { computeVybeScore } from "@/planner/insights";
import { BigStepper } from "@/components/score/BigStepper";
import { track } from "@/lib/analytics";

function fmtDate(ts: number | null): string {
  if (!ts) return "not yet";
  return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function daysUntilFirst(): number {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return Math.max(0, Math.ceil((next.getTime() - now.getTime()) / 86_400_000));
}

/**
 * Money Date — a monthly ritual on the 1st. Three numbers, one screen, and
 * the delta. The delta is the reason people come back, not the score itself.
 */
export function MoneyDatePanel() {
  const { state, hydrated, setCadence, checkin } = useMoneyDate();
  const { history, record, delta, previousLabel, latest } = useScoreHistory();
  const planner = usePlanner();
  const [open, setOpen] = useState(false);
  const [emailOptIn, setEmailOptIn] = useState(false);

  const [income, setIncome] = useState(planner.monthlyIncome || 60000);
  const [saving, setSaving] = useState(totalMonthlySip(planner) || 8000);
  const [emi, setEmi] = useState(0);

  const score = useMemo(() => computeVybeScore(planner).overall, [planner]);
  const due = daysUntilFirst();

  if (!hydrated) return null;

  return (
    <div className="rounded-3xl bg-inkwell text-on-inkwell p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
            Money date
          </div>
          <h3 className="mt-2 font-display text-2xl">
            {state.cadence === "weekly" ? "Every week" : "The 1st of every month"} — three numbers, one minute.
          </h3>
          <p className="mt-2 text-sm text-on-inkwell-soft leading-relaxed max-w-md">
            Update what came in, what you put away, and what the loans took. Then watch the number move.
          </p>
        </div>
        {delta !== null && delta !== 0 && previousLabel ? (
          <div className="shrink-0 text-right">
            <div className={`num text-3xl ${delta > 0 ? "text-jade" : "text-amber"}`}>
              {delta > 0 ? "+" : ""}
              {delta}
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-on-inkwell-soft">
              since {previousLabel}
            </div>
          </div>
        ) : null}
      </div>

      {!open ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-full bg-jade text-inkwell text-sm font-semibold px-6 py-3.5"
          >
            Start this month's money date
          </motion.button>
          <button
            type="button"
            onClick={() => {
              checkin();
              if (latest) record(latest.s);
            }}
            className="rounded-full border border-inkwell-line text-on-inkwell text-sm px-5 py-3.5"
          >
            Nothing changed
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-5">
          <BigStepper
            label="What came in this month"
            value={income}
            onChange={setIncome}
            min={0}
            max={1000000}
            step={5000}
            prefix="₹"
            onInk
          />
          <BigStepper
            label="What you put away"
            value={saving}
            onChange={setSaving}
            min={0}
            max={500000}
            step={1000}
            prefix="₹"
            onInk
          />
          <BigStepper
            label="What the loans took"
            value={emi}
            onChange={setEmi}
            min={0}
            max={500000}
            step={1000}
            prefix="₹"
            onInk
          />
          <div className="flex flex-wrap gap-3">
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => {
                planner.patch({ monthlyIncome: income, monthlyExpense: Math.max(0, income - saving - emi) });
                record(score);
                checkin();
                setOpen(false);
                track("money_date_completed", { cadence: state.cadence });
              }}
              className="rounded-full bg-jade text-inkwell text-sm font-semibold px-6 py-3.5"
            >
              Save and see the change
            </motion.button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-inkwell-line text-on-inkwell text-sm px-5 py-3.5"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {(["weekly", "monthly"] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCadence(c)}
            className={`rounded-full px-4 py-2 text-xs font-medium border transition-colors ${
              state.cadence === c
                ? "bg-jade text-inkwell border-jade"
                : "border-inkwell-line text-on-inkwell-soft"
            }`}
          >
            {c === "weekly" ? "Weekly" : "Monthly"}
          </button>
        ))}
      </div>

      <div className="mt-5 text-[11px] font-mono uppercase tracking-widest text-on-inkwell-soft">
        Last reviewed · {fmtDate(state.lastCheckin)}
        {history.streak > 1 ? ` · ${history.streak}-month streak` : ""}
        {state.cadence === "monthly" ? ` · next in ${due} day${due === 1 ? "" : "s"}` : ""}
      </div>

      {/* Opt-in nudge. No figures ever leave the device. */}
      <label className="mt-5 flex items-start gap-3 rounded-2xl border border-inkwell-line bg-inkwell-2 p-4 cursor-pointer">
        <input
          type="checkbox"
          checked={emailOptIn}
          onChange={(e) => {
            setEmailOptIn(e.target.checked);
            track("money_date_email_optin", { on: e.target.checked ? "yes" : "no" });
          }}
          className="mt-1 h-5 w-5 accent-jade"
        />
        <span className="text-sm text-on-inkwell-soft leading-relaxed">
          Email me a one-line reminder on the 1st.{" "}
          <span className="text-on-inkwell">It contains no financial figures</span> — just a nudge and a link.
          One click to stop, any time.
        </span>
      </label>
    </div>
  );
}
