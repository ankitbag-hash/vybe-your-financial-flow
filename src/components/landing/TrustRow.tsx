import { Surface } from "@/components/Surface";
import { ShieldCheck, PhoneOff, Timer, Landmark, Laptop, Cloud } from "lucide-react";
import { Link } from "@tanstack/react-router";

const PROMISES = [
  { icon: Timer, text: "Your number in 60 seconds" },
  { icon: ShieldCheck, text: "No sign-up, no bank login" },
  { icon: PhoneOff, text: "Nobody here will ever call you" },
  { icon: Landmark, text: "Rates from RBI, EPFO and SEBI sources" },
  { icon: Laptop, text: "Signed-out numbers stay on this device" },
  { icon: Cloud, text: "Account sync is optional and encrypted" },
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
       <ul className="trust-list divide-y divide-line border-y border-line sm:grid sm:grid-cols-2 sm:gap-px sm:divide-y-0 sm:overflow-hidden sm:rounded-2xl sm:border sm:bg-line lg:grid-cols-3">
        {PROMISES.map(({ icon: Icon, text }) => (
          <li
            key={text}
             className="flex items-center gap-3 bg-surface-cream py-2.5 sm:px-5 sm:py-4"
          >
            <Icon className="h-5 w-5 shrink-0 text-accent-forest" strokeWidth={1.5} aria-hidden />
             <p className="min-w-0 text-sm text-ink-body sm:type-body">{text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-soft"><Link to="/how-your-data-is-stored" className="underline underline-offset-4">How your data is stored</Link><a href="https://www.rbi.org.in/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Sources: RBI · EPFO · Income Tax Department · SEBI</a></div>
    </Surface>
  );
}
