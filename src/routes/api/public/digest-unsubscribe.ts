import { createFileRoute } from "@tanstack/react-router";

/**
 * One-click unsubscribe. Public by design — a person clicking a link in an
 * email must not be asked to sign in first. The token is a single-use random
 * value we generated when they opted in, so possession of it is the only
 * authorisation needed, and it grants nothing beyond switching the email off.
 */
export const Route = createFileRoute("/api/public/digest-unsubscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let token = "";
        try {
          const raw = await request.text();
          const body = (raw.length <= 2_000 ? JSON.parse(raw) : {}) as { token?: unknown };
          token = typeof body.token === "string" ? body.token.trim() : "";
        } catch {
          /* fall through to the 400 below */
        }

        if (!token || token.length < 16 || token.length > 128) {
          return new Response(JSON.stringify({ error: "Invalid token" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { error } = await supabaseAdmin.rpc("digest_unsubscribe", { _token: token });

        if (error) {
          console.error("digest_unsubscribe failed:", error.message);
          return new Response(JSON.stringify({ error: "Could not unsubscribe" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(JSON.stringify({ ok: true }), {
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
