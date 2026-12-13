import { createFileRoute } from "@tanstack/react-router";

// Public AI assistant for the standalone credit card planner. Origin-checked, daily-capped, no message logging.
export const Route = createFileRoute("/api/public/assistant")({
  server: {
    handlers: {
      OPTIONS: async ({ request }) => (await import("@/server/assistant-handler")).handleAssistant(request),
      // X10 (13 Dec): VM_OFF=rupi in the host's environment turns the AI off; the planner then answers on its own (it treats 503 like an error)
      POST: async ({ request }) => String(process.env.VM_OFF || "").split(",").map((x) => x.trim()).includes("rupi")
        ? new Response(JSON.stringify({ error: "The assistant is paused." }), { status: 503, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } })
        : (await import("@/server/assistant-handler")).handleAssistant(request),
    },
  },
});
