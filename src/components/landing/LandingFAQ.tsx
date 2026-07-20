import { Reveal } from "@/components/Reveal";
import { FAQS } from "@/lib/marketing-content";

const HOME_FAQ_KEYS = new Set([
  "What is Vybe Money?",
  "Does Vybe Money store my data?",
  "Is this financial advice?",
  "Is VybeMoney the same as 'Vibe Money'?",
]);

export function LandingFAQ() {
  const items = FAQS.filter((f) => HOME_FAQ_KEYS.has(f.q));
  return (
    <Reveal as="section" className="px-4 sm:px-6 py-16 max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">
          Common questions
        </div>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl">The short answers</h2>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <li key={f.q}>
            <details className="group py-4">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <span className="font-display text-lg text-ink pr-4">{f.q}</span>
                <span className="text-sage text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink-soft leading-relaxed text-sm">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
