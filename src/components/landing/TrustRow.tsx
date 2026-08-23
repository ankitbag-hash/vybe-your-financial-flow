import { Surface } from "@/components/Surface";
import { ShieldCheck, PhoneOff, Timer, Landmark } from "lucide-react";

const PROMISES = [
  { icon: Timer, text: "Your number in 60 seconds" },
  { icon: ShieldCheck, text: "No sign-up, no bank login" },
  { icon: PhoneOff, text: "Nobody here will ever call you" },
  { icon: Landmark, text: "Rates from RBI, EPFO and SEBI sources" },
];

/**
 * Trust and badges, merged — they were saying the same thing twice.
 */
export function TrustRow() {
  return (
    <Surface surface="cream" innerClassName="max-w-6xl mx-auto">
      <div className="mb-5 flex items-center gap-3">
        <span className="type-eyebrow text-accent-forest">Quiet promises</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex min-h-24 items-start gap-3 bg-surface-cream px-5 py-5"
          >
            <Icon className="h-5 w-5 shrink-0 text-accent-forest" strokeWidth={1.5} aria-hidden />
            <p className="min-w-0 type-body text-ink-body">{text}</p>
          </li>
        ))}
      </ul>
    </Surface>
  );
}
