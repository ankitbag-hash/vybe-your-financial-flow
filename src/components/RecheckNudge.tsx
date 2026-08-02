import { Link } from "@tanstack/react-router";
import { useScoreHistory } from "@/hooks/use-score-history";

/**
 * The return loop, in one line.
 *
 * People re-check a credit score every month because a number that moves is
 * worth looking at. This appears only once a new calendar month has started
 * since the last check — never nagging, never twice in a month.
 */
export function RecheckNudge() {
  const { dueForRecheck, history } = useScoreHistory();
  if (!dueForRecheck) return null;

  return (
    <div className="bg-inkwell text-on-inkwell">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
        <span>
          Your Vybe Score is due for a re-check.
          {history.streak > 1 ? ` Keep your ${history.streak}-month streak going.` : ""}
        </span>
        <Link
          to="/vybe-score"
          className="font-semibold underline underline-offset-4 decoration-jade"
        >
          Three numbers, thirty seconds →
        </Link>
      </div>
    </div>
  );
}
