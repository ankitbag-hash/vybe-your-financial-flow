// Email digest template — NOT WIRED to a live email provider.
// [OWNER TASK: email API key later.]
//
// Renders a plain HTML string suitable for transactional email systems
// (Resend, Postmark, SES). No user financial numbers are included; the
// digest links back to the app where numbers are read on-device.

export interface MoneyDateDigestInput {
  displayName?: string;
  lastReviewedISO?: string;
  streak?: number;
  ctaUrl?: string;
  /** One-click, no-sign-in unsubscribe link. Required on every real send. */
  unsubscribeUrl?: string;
  /** OQ22: rule changes to cards this person holds in the card planner (bank wording, dated). */
  cardChanges?: { d: string; t: string }[];
}

export function renderMoneyDateDigest(input: MoneyDateDigestInput = {}): {
  subject: string;
  html: string;
  text: string;
} {
  const name = input.displayName ? input.displayName : "friend";
  const last = input.lastReviewedISO
    ? new Date(input.lastReviewedISO).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
    : "a little while ago";
  const streakLine = input.streak && input.streak > 0
    ? `You are on a ${input.streak}-check streak. Quiet consistency wins.`
    : "This is a gentle nudge — no streak yet, no pressure.";
  const cta = input.ctaUrl ?? "https://vybemoney.co.in";
  const esc = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string);
  const day = (iso: string) => new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  const ch = (input.cardChanges || []).slice(0, 8);
  const unsub = input.unsubscribeUrl;

  const subject = "Your Vybe money date — here's where you stood last time";
  const text = [
    `Hi ${name},`,
    ``,
    `It's time for your money date.`,
    `You last reviewed on ${last}.`,
    streakLine,
    ``,
    `Open your plan: ${cta}`,
    ...(ch.length ? [``, `Changes to cards you hold:`, ...ch.map((c) => `- ${day(c.d)}: ${c.t}`), `Check the card planner for what they mean for you: https://vybemoney.co.in/creditcardplanner/`] : []),
    ``,
    `— Vybe Money`,
    `This email contains nothing about your money: no score, balances or spending.`,
    unsub ? `Stop these emails (one click, no sign-in): ${unsub}` : ``,
  ].join("\n");

  const html = `
<!doctype html>
<html><head><meta charset="utf-8"/><title>${subject}</title></head>
<body style="margin:0;background:#F7F2E7;font-family:Georgia,serif;color:#211D18;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F2E7;padding:40px 16px;">
    <tr><td align="center">
      <table role="presentation" width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FDFCF7;border:1px solid #DBD1BC;border-radius:16px;padding:32px;">
        <tr><td style="font-family:'Instrument Serif',Georgia,serif;font-size:28px;color:#4E7A5F;">vybe<span style="color:#C77A5A;">.</span></td></tr>
        <tr><td style="padding-top:20px;font-family:'Instrument Serif',Georgia,serif;font-size:32px;line-height:1.2;">Hi ${name} — your money date.</td></tr>
        <tr><td style="padding-top:16px;font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#3A342C;">
          You last reviewed on <strong>${last}</strong>. ${streakLine}
        </td></tr>
        <tr><td style="padding-top:24px;">
          <a href="${cta}" style="display:inline-block;background:#4E7A5F;color:#F7F2E7;text-decoration:none;padding:12px 20px;border-radius:999px;font-family:Inter,Arial,sans-serif;font-size:14px;font-weight:600;">Open my plan →</a>
        </td></tr>
        ${ch.length ? `<tr><td style="padding-top:24px;font-family:Inter,Arial,sans-serif;font-size:15px;line-height:1.6;color:#3A342C;"><strong>Changes to cards you hold</strong><ul style="padding-left:18px;margin:8px 0 0;">${ch.map((c) => `<li style="margin:6px 0;"><strong>${day(c.d)}:</strong> ${esc(c.t)}</li>`).join("")}</ul><a href="https://vybemoney.co.in/creditcardplanner/" style="color:#4E7A5F;">See what they mean for you in the card planner</a></td></tr>` : ""}
        <tr><td style="padding-top:24px;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#6B6459;">
          Education only · not investment advice
        </td></tr>
      </table>
      <div style="margin-top:16px;font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;color:#6B6459;">
        This email contains nothing about your money: no score, balances or spending.
      </div>
      ${unsub ? `<div style="margin-top:8px;font-family:Inter,Arial,sans-serif;font-size:12px;color:#6B6459;"><a href="${unsub}" style="color:#6B6459;">Unsubscribe in one click</a> — no sign-in needed.</div>` : ""}
    </td></tr>
  </table>
</body></html>`;

  return { subject, html, text };
}
