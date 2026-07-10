import { createFileRoute, redirect } from "@tanstack/react-router";

/**
 * The five-chapter story now lives on the homepage. Redirect any legacy
 * /story URL to the chapters section.
 */
export const Route = createFileRoute("/story")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "chapters", replace: true });
  },
  component: () => null,
});
