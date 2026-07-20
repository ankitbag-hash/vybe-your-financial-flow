import { Reveal } from "@/components/Reveal";
import { PressableLink } from "@/components/motion/PressableButton";

export function FinalCTA() {
  return (
    <Reveal as="section" className="px-4 sm:px-6 py-20 max-w-3xl mx-auto text-center">
      <h2 className="font-display text-4xl sm:text-5xl leading-tight text-balance">
        Your money story <span className="italic text-sage">starts tonight</span>.
      </h2>
      <p className="mt-4 text-ink-soft leading-relaxed">
        Fifteen minutes. One quiet plan. No sign-up needed to try.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <PressableLink
          to="/plan"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-sage text-cream font-semibold text-sm hover:bg-sage/90 transition-colors"
        >
          Build my full plan →
        </PressableLink>
        <PressableLink
          to="/calculators"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-line bg-cream text-ink font-medium text-sm hover:border-sage/40 transition-colors"
        >
          Explore calculators
        </PressableLink>
      </div>
      <p className="mt-8 text-[11px] font-mono uppercase tracking-widest text-ink-soft">
        Education only · not financial advice.
      </p>
    </Reveal>
  );
}
