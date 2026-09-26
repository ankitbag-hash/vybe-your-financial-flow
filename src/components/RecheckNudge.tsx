import { Link } from "@tanstack/react-router";
import { useScoreHistory } from "@/hooks/use-score-history";
import { useAuthSession } from "@/hooks/use-auth-session";

/**
 * The return loop, in one line.
 *
 * People re-check a credit score every month because a number that moves is
 * worth looking at. This appears only once a new calendar month has started
 * since the last check — never nagging, never twice in a month.
 */
export function RecheckNudge() {
  const { hydrated, history, latest } = useScoreHistory();
  const { signedIn, ready } = useAuthSession();
  if (!hydrated || !ready || !latest) return null;
  const days = (Date.now() - latest.t) / 86_400_000;
  if (days < 25) return null;
  const previous = history.points.length > 1 ? history.points[history.points.length - 2] : null;
  const nextMonth = new Date();
  nextMonth.setMonth(nextMonth.getMonth() + 1, 1);
  const month = nextMonth.toLocaleDateString("en-IN", { month: "long" });

  return (
    <div className="bg-inkwell text-on-inkwell">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm">
        <span>
          {signedIn
            ? `Last check ${new Date(latest.t).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · ${previous ? `${previous.s} → ` : ""}${latest.s}`
            : `Your next quick estimate is ready in ${month}.`}
        </span>
        <Link
          to="/vybe-score"
          className="font-semibold underline underline-offset-4 decoration-jade"
        >
           Four questions, sixty seconds →
        </Link>
      </div>
    </div>
  );
}
