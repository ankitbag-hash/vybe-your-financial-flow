import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";

/**
 * "Behaviour beats brilliance" — one interactive comparison, three short cards.
 * The point: how you behave with a plan matters more than how clever the plan is.
 */

function fv(monthly: number, annualRate: number, years: number) {
  const r = annualRate / 12;
  const n = years * 12;
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

function cr(n: number) {
  const sign = n < 0 ? "-" : "";
  const abs = Math.abs(n);
  if (abs >= 1_00_00_000) return `${sign}₹${(abs / 1_00_00_000).toFixed(2)} Cr`;
  return `${sign}₹${(abs / 1_00_000).toFixed(1)} L`;
}

const CARDS = [
  {
    label: "Patience",
    title: "Nothing happens, then everything does.",
    body: "The first five years feel pointless. Most of the money arrives in the last ten. Boring is the strategy, not the side effect.",
  },
  {
    label: "Enough",
    title: "A number you can name is a number you can reach.",
    body: "Wanting more is easy. Deciding how much is enough is the harder, quieter skill — and the one that ends the chase.",
  },
  {
    label: "Room to be wrong",
    title: "Plan for the month that goes badly.",
    body: "Six months of expenses in a boring account isn't lost returns. It's the thing that lets you stay invested when life happens.",
  },
];

export function MoneyMindset() {
  const reduce = useReducedMotion();
  const [panic, setPanic] = useState(false);
  const monthly = 20000;

  const { steady, jumpy } = useMemo(() => {
    // Steady: 11% for 25y, never interrupted.
    // Jumpy: picks a 14% fund but stops and restarts through scary markets,
    // so only 20 of the 25 years actually have money going in.
    return {
      steady: fv(monthly, 0.11, 25),
      jumpy: fv(monthly, 0.14, 20),
    };
  }, []);

  const gap = steady - jumpy;

  return (
    <Reveal as="section" className="px-4 sm:px-6 py-20 max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          The part no calculator asks about
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight text-balance">
          Getting money is one skill.{" "}
          <span className="italic text-sage">Keeping it is another.</span>
        </h2>
        <p className="mt-4 text-ink-soft leading-relaxed">
          Two people, same salary, same ₹20,000 a month. One picks a dull fund and
          forgets about it. The other chases the hot fund and steps out every time the
          market gets loud. Watch what actually decides the ending.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-cream-2/70 p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
              ₹20,000 / month
            </div>
            <button
              onClick={() => setPanic((v) => !v)}
              className={`text-xs font-medium rounded-full px-3 py-1.5 border transition-colors ${
                panic
                  ? "bg-terracotta text-cream border-terracotta"
                  : "bg-cream text-ink border-line hover:border-sage/40"
              }`}
              aria-pressed={panic}
            >
              {panic ? "Showing the jumpy one" : "Show the jumpy one"}
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <Bar
              name="Dull fund, never touched"
              sub="11% a year · 25 years, uninterrupted"
              value={steady}
              max={Math.max(steady, jumpy)}
              tone="sage"
              reduce={!!reduce}
            />
            <Bar
              name="Better fund, worse nerves"
              sub="14% a year · sat out five scary years"
              value={jumpy}
              max={Math.max(steady, jumpy)}
              tone={panic ? "terracotta" : "muted"}
              reduce={!!reduce}
            />
          </div>

          <p className="mt-6 text-sm text-ink-soft leading-relaxed">
            The second person picked better and finished{" "}
            <span className="text-ink font-medium">{cr(gap)} behind</span>. The gap
            isn't returns. It's the five years they weren't in the room.
          </p>
          <p className="mt-3 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            Illustration only · not a projection of your returns
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-1">
          {CARDS.map((c) => (
            <li
              key={c.label}
              className="rounded-3xl border border-line bg-cream p-6 hover:border-sage/40 transition-colors"
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-sage">
                {c.label}
              </div>
              <h3 className="mt-2 font-display text-xl leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function Bar({
  name,
  sub,
  value,
  max,
  tone,
  reduce,
}: {
  name: string;
  sub: string;
  value: number;
  max: number;
  tone: "sage" | "terracotta" | "muted";
  reduce: boolean;
}) {
  const pct = Math.max(6, Math.min(100, (value / max) * 100));
  const bg =
    tone === "sage"
      ? "bg-sage"
      : tone === "terracotta"
        ? "bg-terracotta"
        : "bg-ink-soft/30";
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-display text-lg leading-snug">{name}</span>
        <span className="font-mono text-sm tabular-nums text-ink">{cr(value)}</span>
      </div>
      <div className="mt-2 h-3 rounded-full bg-cream border border-line overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${bg}`}
          initial={{ width: reduce ? `${pct}%` : 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
        />
      </div>
      <div className="mt-1 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
        {sub}
      </div>
    </div>
  );
}
