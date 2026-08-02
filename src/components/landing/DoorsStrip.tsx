import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useDoor, DOORS, type DoorId } from "@/hooks/use-door";
import { track } from "@/lib/analytics";

const ORDER: DoorId[] = ["starting", "household", "together"];

/**
 * Three doors. The site used to speak only to salaried tech professionals;
 * this lets everyone else recognise themselves in the first screen.
 */
export function DoorsStrip() {
  const { door, setDoor } = useDoor();

  return (
    <section className="py-14 sm:py-20 border-t border-line/60" id="doors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">Where you are</div>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">
          Pick the one that <span className="italic text-sage">sounds like you.</span>
        </h2>
        <p className="mt-2 text-ink-soft text-sm max-w-lg">
          It changes the words and the starting numbers — nothing else. You can switch any time.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-3">
          {ORDER.map((id) => {
            const d = DOORS[id];
            const active = door === id;
            return (
              <motion.button
                key={id}
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setDoor(active ? null : id);
                  if (!active) track("door_selected", { door: id });
                }}
                aria-pressed={active}
                className={`text-left rounded-3xl border p-6 min-h-[9.5rem] transition-colors ${
                  active
                    ? "border-jade bg-jade/8"
                    : "border-line bg-cream-2 hover:border-jade/40"
                }`}
              >
                <div className="font-display text-2xl leading-snug">{d.title}</div>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{d.sub}</p>
                {active ? (
                  <p className="mt-3 text-[11px] font-mono uppercase tracking-wide text-jade">Selected</p>
                ) : null}
              </motion.button>
            );
          })}
        </div>

        {door === "together" ? (
          <div className="mt-4 rounded-2xl border border-line bg-cream p-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-ink-soft max-w-md">
              Planning together works best when you both see the same number. Send your partner a link — it
              opens the same four questions, nothing to install.
            </p>
            <button
              type="button"
              onClick={async () => {
                const url = "https://vybemoney.co.in/?door=together";
                const text = `Let's do our money check together — takes a minute: ${url}`;
                try {
                  if (navigator.share) await navigator.share({ text });
                  else await navigator.clipboard.writeText(text);
                } catch {
                  /* ignore */
                }
                track("partner_invite_sent");
              }}
              className="rounded-full bg-sage text-cream text-sm font-semibold px-5 py-2.5 active:scale-[0.98] transition-transform"
            >
              Invite my partner
            </button>
          </div>
        ) : null}

        <div className="mt-6">
          <Link to="/plan" className="text-sm text-sage underline underline-offset-4">
            Skip ahead to the full planner →
          </Link>
        </div>
      </div>
    </section>
  );
}
