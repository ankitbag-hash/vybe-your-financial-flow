import { createFileRoute } from "@tanstack/react-router";
import { renderMoneyDateDigest } from "@/emails/money-date-digest";

/**
 * The monthly re-check nudge, sent on the 1st by a scheduled job.
 *
 * Opt-in only — we read `digest_optins` and never a wider user list. The email
 * carries no score, no rupee amount and no financial figure of any kind; that
 * promise is why people accept it, so it must stay true in the payload too.
 *
 * Authorised with the project's anon key in the `apikey` header, matching the
 * scheduled-job convention.
 */
const SITE = "https://vybemoney.co.in";
const BATCH = 200;

export const Route = createFileRoute("/api/public/hooks/monthly-digest")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const key = request.headers.get("apikey");
        const allowed = [
          process.env['SUPABASE_ANON_KEY'],
          process.env['SUPABASE_PUBLISHABLE_KEY'],
        ].filter(Boolean);
        if (!key || !allowed.includes(key)) {
          return new Response(JSON.stringify({ error: "Unauthorized" }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
          });
        }


        const sendKey = process.env['RESEND_API_KEY'];
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const { data, error } = await supabaseAdmin
          .from("digest_optins")
          .select("email, unsubscribe_token")
          .eq("active", true)
          .limit(BATCH);

        if (error) {
          console.error("digest fetch failed:", error.message);
          return new Response(JSON.stringify({ error: error.message }), {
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

        let sent = 0;
        for (const r of recipients) {
          const { subject, html, text } = renderMoneyDateDigest({
            ctaUrl: `${SITE}/vybe-score`,
            unsubscribeUrl: `${SITE}/unsubscribe?token=${r.unsubscribe_token}`,
          });
          try {
            const res = await fetch("https://api.resend.com/emails", {
              method: "POST",
              headers: {
                Authorization: `Bearer ${sendKey}`,
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                from: "Vybe Money <hello@vybemoney.co.in>",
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
