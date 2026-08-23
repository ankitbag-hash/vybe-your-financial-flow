import { useMemo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Surface } from "@/components/Surface";
import { CountUp } from "@/components/Reveal";
import { TrendingUp, TrendingDown } from "lucide-react";

/**
 * "Behaviour beats brilliance" — one comparison, one pull-quote.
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
  { label: "Patience", title: "Nothing happens, then everything does." },
  { label: "Enough", title: "A number you can name is a number you can reach." },
  { label: "Room to be wrong", title: "Plan for the month that goes badly." },
];

export function MoneyMindset() {
  const reduce = useReducedMotion();
  const monthly = 20000;

  // Steady: 11% for 25y, never interrupted.
  // Jumpy: a 14% fund, but only 20 of the 25 years had money going in.
  const { steady, jumpy } = useMemo(
    () => ({ steady: fv(monthly, 0.11, 25), jumpy: fv(monthly, 0.14, 20) }),
    [],
  );
  const gap = steady - jumpy;

  return (
    <Surface surface="cream" innerClassName="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="type-eyebrow text-ink-soft">The part no calculator asks about</p>
        {/* All-roman heading — no italic device here. */}
        <h2 className="mt-3 type-h2 text-balance text-ink-body">
          Getting money is one skill. Keeping it is another.
        </h2>
        <p className="mt-3 type-body-lg text-ink-soft">
          Same salary, same ₹20,000 a month, two different temperaments.
        </p>
      </div>

      <div className="mt-9 grid gap-5 md:grid-cols-12 md:items-start">
        <div className="rounded-3xl border border-line bg-surface-sand/70 p-6 md:col-span-7 md:row-span-2">
          <p className="type-eyebrow text-ink-soft">₹20,000 / month · 25 years</p>

          <div className="mt-6 space-y-6">
            <Bar
              name="Dull fund, never touched"
              sub="11% a year · uninterrupted"
              value={steady}
              max={Math.max(steady, jumpy)}
              tone="forest"
              reduce={!!reduce}
            />
            <Bar
              name="Better fund, worse nerves"
              sub="14% a year · sat out five scary years"
              value={jumpy}
              max={Math.max(steady, jumpy)}
              tone="terracotta"
              reduce={!!reduce}
            />
          </div>

          <div className="mt-7 border-t border-line pt-5">
            <div className="figure-xl text-accent-terracotta">
              <CountUp to={gap / 1_00_000} format={(v) => `₹${v.toFixed(1)} L`} />
            </div>
            <p className="mt-2 type-body text-ink-body">behind — despite the better fund.</p>
          </div>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
            Illustration only · not a projection of your returns
          </p>
        </div>

        <div className="flex flex-col gap-4 md:col-span-5 md:pt-20">
          {/* Oversized editorial pull-quote — the whole point of the section. */}
          <blockquote className="relative overflow-hidden rounded-3xl border border-accent-forest/20 bg-surface-green-tint p-7">
            <span aria-hidden className="absolute -right-2 -top-10 font-display text-[10rem] leading-none text-accent-forest/8">“</span>
            <p className="font-display text-[26px] leading-[1.15] tracking-tight text-accent-forest sm:text-[34px]">
              The gap isn&apos;t returns. It&apos;s the five years they weren&apos;t in the room.
            </p>
          </blockquote>
          <ul className="grid gap-3">
            {CARDS.map((c) => (
              <li key={c.label} className="rounded-2xl border border-line bg-surface-cream p-5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-accent-forest">
                  {c.label}
                </p>
                <h3 className="mt-1.5 type-h3 leading-snug text-ink-body">{c.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Surface>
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
  tone: "forest" | "terracotta";
  reduce: boolean;
}) {
  const pct = Math.max(6, Math.min(100, (value / max) * 100));
  const forest = tone === "forest";
  // Colour is never the only signal — each row carries an icon and a label.
  const Icon = forest ? TrendingUp : TrendingDown;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex min-w-0 items-center gap-2 type-h3 text-[19px] leading-snug text-ink-body">
          <Icon
            className={`h-4 w-4 shrink-0 ${forest ? "text-accent-forest" : "text-accent-terracotta"}`}
            strokeWidth={1.75}
            aria-hidden
          />
          <span className="truncate">{name}</span>
        </span>
        <span className="tnum shrink-0 font-mono text-sm text-ink-body">{cr(value)}</span>
      </div>
      <div className="mt-2 h-3 overflow-hidden rounded-full border border-line bg-surface-cream">
        <motion.div
          className={`h-full origin-left rounded-full ${forest ? "bg-accent-forest" : "bg-accent-terracotta"}`}
          style={{ width: `${pct}%` }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
        />
      </div>
      <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft">{sub}</p>
    </div>
  );
}
