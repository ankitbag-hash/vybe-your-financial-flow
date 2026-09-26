import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * The five-chapter story now lives on the planner. Redirect legacy /story URLs there.
 */
export const Route = createFileRoute("/story")({
  beforeLoad: () => {
    throw redirect({ to: "/plan", hash: "chapter-1", replace: true });
  },
  component: () => null,
});
