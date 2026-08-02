import { Surface } from "@/components/Surface";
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
    <Surface surface="cream" innerClassName="max-w-3xl mx-auto">
      <div className="mb-8 text-center">
        <p className="type-eyebrow text-ink-soft">Common questions</p>
        <h2 className="mt-3 type-h2 text-ink-body">The short answers</h2>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {items.map((f) => (
          <li key={f.q}>
            <details className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <span className="type-h3 pr-4 text-[19px] text-ink-body">{f.q}</span>
                <span className="text-xl text-accent-forest transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 type-body text-ink-soft">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </Surface>
  );
}
