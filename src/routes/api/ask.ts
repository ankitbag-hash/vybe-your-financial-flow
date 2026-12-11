import { createFileRoute } from "@tanstack/react-router";
import { handleAsk } from "@/lib/ask/ask.server";
import { preflight, withCors } from "@/server/ai-cors";

export const Route = createFileRoute("/api/ask")({
  server: {
    handlers: {
      POST: ({ request }) => withCors(request, handleAsk(request)),
      OPTIONS: ({ request }) => preflight(request),
    },
  },
});
