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

        // 11 Dec: digest_unsubscribe is open to the public key by design (the token is the only authorisation), so the
        // Netlify server, which has no service key, can use the same public values as the browser.
        const env = ((import.meta as any).env || {}) as Record<string, string | undefined>;
        const url = process.env.SUPABASE_URL || env.VITE_SUPABASE_URL || process.env.VITE_SUPABASE_URL;
        const pub = process.env.SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
        let db: any;
        if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) db = (await import("@/integrations/supabase/client.server")).supabaseAdmin;
        else if (url && pub) db = (await import("@supabase/supabase-js")).createClient(url, pub, { auth: { persistSession: false, autoRefreshToken: false } });
        else return new Response(JSON.stringify({ error: "Could not unsubscribe" }), { status: 503, headers: { "Content-Type": "application/json" } });
        const { error } = await db.rpc("digest_unsubscribe", { _token: token });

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
