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
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {PROMISES.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-3 rounded-2xl border border-line bg-surface-sand/60 px-5 py-4"
          >
            <Icon className="h-5 w-5 shrink-0 text-accent-forest" strokeWidth={1.5} aria-hidden />
            <p className="min-w-0 type-body text-ink-body">{text}</p>
          </li>
        ))}
      </ul>
    </Surface>
  );
}
