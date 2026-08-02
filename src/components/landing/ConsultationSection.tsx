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
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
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
              className="inline-flex items-center gap-2 rounded-full bg-accent-terracotta px-6 py-3 text-sm font-semibold text-surface-cream"
            >
              Book a ₹199 call →
            </PressableLink>
          </div>
        </div>

        {/* Editorial pull-quote, not body text. */}
        <blockquote className="rounded-3xl border border-line bg-surface-cream p-7 sm:p-8">
          <p className="font-display text-[26px] leading-[1.15] tracking-tight text-accent-forest sm:text-[32px]">
            Thirty minutes, one screen share, your actual numbers.
          </p>
          <p className="mt-5 type-body text-ink-soft">
            Your SIPs, funds and policies read out loud in plain language — the overlaps, the
            dead weight, and what to simply leave alone.
          </p>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            Education only · no products sold · no follow-up calls
          </p>
        </blockquote>
      </div>
    </Surface>
  );
}
