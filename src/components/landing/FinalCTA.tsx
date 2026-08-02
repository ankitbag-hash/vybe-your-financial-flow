import { Surface } from "@/components/Surface";
import { PressableLink } from "@/components/motion/PressableButton";

export function FinalCTA() {
  return (
    <Surface surface="wash" grain innerClassName="max-w-3xl mx-auto text-center">
      <h2 className="type-display text-balance text-ink-body">
        Your money story <span className="italic text-accent-forest">starts tonight</span>.
      </h2>
      <p className="mt-4 type-body-lg text-ink-soft">Fifteen minutes. One quiet plan.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <PressableLink
          to="/plan"
          className="inline-flex items-center gap-2 rounded-full bg-accent-forest px-7 py-3 text-sm font-semibold text-surface-cream"
        >
          Build my full plan →
        </PressableLink>
        <PressableLink
          to="/calculators"
          className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-cream px-7 py-3 text-sm font-medium text-ink-body"
        >
          Explore calculators
        </PressableLink>
      </div>
      <p className="mt-8 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
        Education only · not financial advice.
      </p>
    </Surface>
  );
}
