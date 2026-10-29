import { createFileRoute } from "@tanstack/react-router";

// Public AI assistant for the standalone credit card planner. Origin-checked, daily-capped, no message logging.
export const Route = createFileRoute("/api/public/assistant")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => (await import("@/server/assistant-handler")).handleAssistant(request),
      POST: async ({ request }) => (await import("@/server/assistant-handler")).handleAssistant(request),
    },
  },
});
