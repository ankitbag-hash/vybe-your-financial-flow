import { createFileRoute } from "@tanstack/react-router";
import { renderMoneyDateDigest } from "@/emails/money-date-digest";

/**
 * The monthly re-check nudge, sent on the 1st by a scheduled job.
 *
 * Opt-in only — we read `digest_optins` and never a wider user list. The email
 * carries no score, no rupee amount and no financial figure of any kind; that
 * promise is why people accept it, so it must stay true in the payload too.
 *
 * Authorised with a database-held secret in the Authorization header (see below).
 */
const SITE = "https://vybemoney.co.in";
const BATCH = 200;

export const Route = createFileRoute("/api/public/hooks/monthly-digest")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // 11 Dec (OQ7): the publishable key is public, so it cannot authorise a mail-out. The scheduled job sends
        // "Authorization: Bearer <secret>", where the secret was generated inside the database and lives only in its
        // vault; digest_hook_ok() compares it there, so no person ever sees or types it.
        const got = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
        let ok = false;
        if (got.length >= 32 && got.length <= 200) {
          try {
            const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
            const { data } = await (supabaseAdmin as any).rpc("digest_hook_ok", { p_token: got });
            ok = data === true;
          } catch { ok = false; }
        }
        if (!ok) {
          return new Response(JSON.stringify({ error: "Unauthorized" }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
          });
        }


        const sendKey = process.env['RESEND_API_KEY'];
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        // Idempotency: one mail-out per calendar month, even if the job fires twice or is retried.
        const month = new Date().toISOString().slice(0, 7);
        const { data: first } = await (supabaseAdmin as any).rpc("api_rate_hit", { p_key: "digest:" + month, p_window_s: 40 * 86400, p_max: 1 });
        if (first !== true) {
          return new Response(JSON.stringify({ ok: true, sent: 0, note: "Already sent this month." }), {
            headers: { "Content-Type": "application/json" },
          });
        }

        const { data, error } = await supabaseAdmin
          .from("digest_optins")
          .select("email, unsubscribe_token, user_id")
          .eq("active", true)
          .limit(BATCH);

        if (error) {
          console.error("digest fetch failed:", error.message);
          return new Response(JSON.stringify({ error: "Digest unavailable" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const recipients = data ?? [];

        // No provider configured yet: report honestly rather than pretending to send.
        if (!sendKey) {
          return new Response(
            JSON.stringify({
              ok: true,
              sent: 0,
              pending: recipients.length,
              note: "No email provider configured — nothing was sent.",
            }),
            { headers: { "Content-Type": "application/json" } },
          );
        }

        // OQ22 (12 Dec): add rule changes to cards each person holds in the card planner (last month and the next six weeks)
        const heldBy = new Map<string, string[]>();
        try {
          const ids = recipients.map((r: any) => r.user_id).filter(Boolean);
          if (ids.length) {
            const { data: plans } = await (supabaseAdmin as any).from("card_planner_state").select("user_id, held:data->held").in("user_id", ids);
            for (const p of plans || []) { const h = p?.held; if (Array.isArray(h)) heldBy.set(p.user_id, h.filter((x: unknown) => typeof x === "string").slice(0, 20)); }
          }
        } catch (e) { console.error("digest: card plans unavailable", e); }
        const now = Date.now(), from = new Date(now - 31 * 86400e3).toISOString().slice(0, 10), to = new Date(now + 45 * 86400e3).toISOString().slice(0, 10);
        const { cardChangesFor } = await import("@/server/card-planner/planner.server");

        let sent = 0;
        for (const r of recipients) {
          let cardChanges: { d: string; t: string }[] = [];
          const held = heldBy.get((r as any).user_id);
          if (held && held.length) { try { cardChanges = await cardChangesFor(held, from, to); } catch { cardChanges = []; } }
          const { subject, html, text } = renderMoneyDateDigest({
            ctaUrl: `${SITE}/vybe-score`,
            unsubscribeUrl: `${SITE}/unsubscribe?token=${r.unsubscribe_token}`,
            cardChanges,
          });
          try {
            const res = await fetch("https://api.resend.com/emails", {
              signal: AbortSignal.timeout(10_000),
              method: "POST",
              headers: {
                Authorization: `Bearer ${sendKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: "VybeMoney <hello@mail.vybemoney.co.in>",
                reply_to: "hello@vybemoney.co.in",
                to: [r.email],
                subject,
                html,
                text,
                headers: {
                  "List-Unsubscribe": `<${SITE}/unsubscribe?token=${r.unsubscribe_token}>`,
                  "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
                },
              }),
            });
            if (res.ok) sent++;
            else console.error(`digest send failed [${res.status}]: ${await res.text()}`);
          } catch (e) {
            console.error("digest send threw:", e);
          }
        }

        return new Response(JSON.stringify({ ok: true, sent, total: recipients.length }), {
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
