import { useState } from "react";
import { Surface } from "@/components/Surface";
import { PressableLink } from "@/components/motion/PressableButton";
import { ChevronDown } from "lucide-react";

/**
 * Persona cards. Collapsed: name, role, city, hero stat. The story only
 * appears on tap — the biggest text reduction on the page.
 */

const STORIES = [
  {
    who: "Ananya, 27",
    where: "Product designer · Bengaluru",
    quote: "I earn well. I just never know where it went.",
    body:
      "Her salary lands on the 1st and is a rumour by the 20th. A subscription here, four food deliveries there. She writes it down for one month — not to feel guilty, just to see it.",
    stat: "₹11,400",
    statLabel: "a month she couldn't account for",
    to: "/budget-planner",
    cta: "See where yours goes",
  },
  {
    who: "Rohit, 34",
    where: "Sales lead · Pune",
    quote: "The market dropped and I moved everything to FD.",
    body:
      "It felt responsible at the time. Two years later the fund had recovered and he hadn't. He restarted at ₹18,000 a month with one rule: never open the app on a red day.",
    stat: "3 years",
    statLabel: "he spent out of the market",
    to: "/sip-calculator",
    cta: "Run the steady version",
  },
  {
    who: "Meera, 41",
    where: "Doctor · Kochi",
    quote: "I thought freedom was a number. It was a date.",
    body:
      "She stopped asking how much and started asking when. Two evenings with real figures turned a vague someday into a month on a calendar.",
    stat: "Age 53",
    statLabel: "the month work became optional",
    to: "/fire-calculator",
    cta: "Find your month",
  },
] as const;

export function StoryStrip() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <Surface surface="terracotta-tint" innerClassName="max-w-6xl mx-auto">
      <div className="max-w-2xl">
        <p className="type-eyebrow text-ink-soft">Three ordinary evenings</p>
        <h2 className="mt-3 type-h2 text-balance text-ink-body">
          Everyone&apos;s money makes sense to the person spending it.
        </h2>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {STORIES.map((s) => {
          const isOpen = open === s.who;
          return (
            <li
              key={s.who}
              className="flex flex-col rounded-3xl border border-line bg-surface-cream p-6"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : s.who)}
                aria-expanded={isOpen}
                className="text-left"
              >
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">
                      {s.who}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-ink-soft">{s.where}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-accent-forest transition-transform ${isOpen ? "rotate-180" : ""}`}
                    strokeWidth={1.5}
                    aria-hidden
                  />
                </div>
                <div className="mt-4 figure-xl text-[2.5rem] text-accent-forest md:text-[3rem]">
                  {s.stat}
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                  {s.statLabel}
                </p>
              </button>

              {isOpen ? (
                <div className="mt-4 border-t border-line pt-4">
                  <p className="font-display text-lg italic leading-snug text-ink-body">
                    “{s.quote}”
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                </div>
              ) : null}

              <PressableLink
                to={s.to}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-forest hover:underline"
              >
                {s.cta} →
              </PressableLink>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        Composite examples for illustration · not real customers
      </p>
    </Surface>
  );
}
