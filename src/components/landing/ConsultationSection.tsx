import { Surface } from "@/components/Surface";
import { PressableLink } from "@/components/motion/PressableButton";
import { Check } from "lucide-react";

const INCLUDES = [
  "A 15-minute private call.",
  "One honest look at your numbers.",
  "A next-step you can actually do this week.",
];

export function ConsultationSection() {
  return (
    <Surface surface="green-tint" innerClassName="max-w-5xl mx-auto">
      <div className="grid gap-5 md:grid-cols-2 md:items-center md:gap-8">
        <div>
          <p className="type-eyebrow text-accent-terracotta">₹199 · Founder consultation</p>
          <h2 className="mt-3 type-h2 text-balance text-ink-body">
            Sometimes the plan needs a second pair of eyes.
          </h2>
          <p className="mt-3 type-body text-ink-soft">
            A private, no-sales conversation with the person who built this.
          </p>
          <ul className="mt-5 space-y-2">
            {INCLUDES.map((i) => (
              <li key={i} className="flex items-start gap-2 type-body text-ink-body">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent-forest" strokeWidth={2} aria-hidden />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <PressableLink
              to="/consultation"
              className="btn-primary"
            >
              Book a ₹199 call →
            </PressableLink>
          </div>
        </div>

        {/* Editorial pull-quote, not body text. */}
        <blockquote className="border-t border-line pt-4 md:rounded-3xl md:border md:bg-surface-cream md:p-7 sm:p-8">
          <p className="hidden font-display text-[26px] leading-[1.15] text-accent-forest md:block sm:text-[32px]">
             Fifteen minutes, your plan on screen.
          </p>
          <p className="hidden mt-5 type-body text-ink-soft md:block">
             What your numbers are saying, the trade-offs worth understanding, and the questions to ask before you act.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-widest text-ink-soft md:mt-5 md:text-[11px]">
             Education only · no products sold · no fund or stock recommendations · no follow-up calls
          </p>
        </blockquote>
      </div>
    </Surface>
  );
}
