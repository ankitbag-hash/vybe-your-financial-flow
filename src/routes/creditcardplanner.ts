import { createFileRoute } from "@tanstack/react-router";
// Serves the owner-managed static planner byte-for-byte; it is never rendered by React.
import plannerHtml from "../../public/creditcardplanner/index.html?raw";

export const Route = createFileRoute("/creditcardplanner")({
  server: {
    handlers: {
      GET: () =>
        new Response(plannerHtml, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
