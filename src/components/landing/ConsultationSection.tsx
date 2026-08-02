import { Reveal } from "@/components/Reveal";
import { PressableLink } from "@/components/motion/PressableButton";

const INCLUDES = [
  "A 15-minute private call.",
  "One honest look at your numbers.",
  "A next-step you can actually do this week.",
];

export function ConsultationSection() {
  return (
    <Reveal as="section" className="px-4 sm:px-6 py-16 max-w-5xl mx-auto">
      <div className="rounded-3xl border border-line bg-gradient-to-br from-terracotta-soft/40 to-cream-2 p-8 sm:p-12 grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-widest text-terracotta">
            ₹199 · Founder consultation
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-tight">
            Sometimes the plan needs a <span className="italic text-terracotta">second pair of eyes</span>.
          </h2>
          <p className="mt-4 text-ink-soft leading-relaxed">
            A private, no-sales conversation with the person who built this. No jargon,
            no product pitches. Just clarity on the one thing you're stuck on.
          </p>
          <ul className="mt-5 space-y-2">
            {INCLUDES.map((i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-ink">
                <span className="text-sage mt-1">✓</span>
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <PressableLink
              to="/consultation"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-terracotta text-cream font-semibold text-sm hover:bg-terracotta/90 transition-colors"
            >
              Book a ₹199 call →
            </PressableLink>
          </div>
        </div>
        <div className="rounded-2xl bg-cream border border-line p-6 sm:p-7">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
            What the call covers
          </div>
          <p className="mt-3 font-display italic text-lg leading-snug text-ink">
            Thirty minutes, one screen share, your actual numbers.
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ink-soft leading-relaxed">
            <li>· Reading your existing SIPs, funds and policies out loud, in plain language.</li>
            <li>· Where the overlaps and the dead weight are.</li>
            <li>· What order to fix things in — and what to simply leave alone.</li>
            <li>· Your questions, for as long as the half hour lasts.</li>
          </ul>
          <p className="mt-4 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
            Education only · no products sold · no follow-up calls
          </p>
        </div>

      </div>
    </Reveal>
  );
}
