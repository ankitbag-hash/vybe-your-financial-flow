import { Reveal } from "@/components/Reveal";
import { PressableLink } from "@/components/motion/PressableButton";

/**
 * Three short vignettes. Fictional, clearly labelled, each ending in one
 * concrete number and a link to the tool that answers it.
 */

const STORIES: {
  who: string;
  where: string;
  quote: string;
  body: string;
  stat: string;
  statLabel: string;
  to: string;
  cta: string;
}[] = [
  {
    who: "Ananya, 27",
    where: "Product designer · Bengaluru",
    quote: "I earn well. I just never know where it went.",
    body:
      "Her salary lands on the 1st and is a rumour by the 20th. Nothing dramatic — a subscription here, four food deliveries there. She writes it down for one month. Not to feel guilty. Just to see it.",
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
      "It felt responsible at the time. Two years later the fund had recovered and he hadn't. He restarted the SIP at ₹18,000 and set one rule: never open the app on a red day.",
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
      "She stopped asking how much and started asking when. Two evenings with real figures turned a vague someday into a month on a calendar — close enough to plan a life around.",
    stat: "Age 53",
    statLabel: "the month work became optional",
    to: "/fire-calculator",
    cta: "Find your month",
  },
];

export function StoryStrip() {
  return (
    <Reveal as="section" className="px-4 sm:px-6 py-20 bg-cream-2/50">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Three ordinary evenings
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight text-balance">
            Everyone&apos;s money makes sense{" "}
            <span className="italic text-sage">to the person spending it</span>.
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            You aren&apos;t behind. You&apos;re somewhere in a story that started before
            you had a say in it. Here&apos;s where three of them turned.
          </p>
        </div>

        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {STORIES.map((s) => (
            <li
              key={s.who}
              className="flex flex-col rounded-3xl border border-line bg-cream p-6"
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
                {s.who} · {s.where}
              </div>
              <p className="mt-3 font-display text-xl italic leading-snug text-ink">
                “{s.quote}”
              </p>
              <p className="mt-3 text-sm text-ink-soft leading-relaxed flex-1">{s.body}</p>
              <div className="mt-5 border-t border-line pt-4">
                <div className="font-display text-3xl text-sage tabular-nums">{s.stat}</div>
                <div className="mt-1 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
                  {s.statLabel}
                </div>
              </div>
              <PressableLink
                to={s.to}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-sage transition-colors"
              >
                {s.cta} →
              </PressableLink>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
          Composite examples for illustration · not real customers
        </p>
      </div>
    </Reveal>
  );
}
