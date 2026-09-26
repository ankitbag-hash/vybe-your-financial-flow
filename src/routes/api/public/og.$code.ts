import { createFileRoute } from "@tanstack/react-router";
import { decodeScoreCode } from "@/lib/score-code";

/**
 * Dynamic 1200x630 Open Graph card for a shared score.
 *
 * Rendered server-side (WhatsApp's crawler runs no JavaScript). The code
 * carries only score, age bracket and percentile — never an amount.
 */
export const Route = createFileRoute("/api/public/og/$code")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const decoded = decodeScoreCode(params.code);

        const score = decoded?.score ?? 0;
        const band = decoded?.band;
        const pct = decoded?.percentile ?? 0;

        const accent =
          !band || band.id === "fragile" ? "#C2724A" : band.id === "building" ? "#E0A23C" : "#1FA97C";

        const line = pct > 0 ? `Modelled benchmark: around the ${pct}th percentile for this age.` : "Four questions. Sixty seconds.";

        const html = `
<div style="display:flex;flex-direction:column;width:1200px;height:630px;background:#0E1512;padding:60px;justify-content:space-between;font-family:sans-serif">
  <div style="display:flex;align-items:center;justify-content:space-between;width:1080px">
    <div style="display:flex;color:#F5F2E9;font-size:40px;font-weight:600">vybe<span style="color:${accent}">.</span></div>
    <div style="display:flex;color:#93A79B;font-size:22px;letter-spacing:4px">MY VYBE SCORE</div>
  </div>
  <div style="display:flex;align-items:center;width:1080px">
    <div style="display:flex;flex-direction:column;width:380px">
      <div style="display:flex;color:#F5F2E9;font-size:200px;font-weight:700;line-height:1">${score}</div>
      <div style="display:flex;color:${accent};font-size:30px;letter-spacing:3px">${(band?.label ?? "").toUpperCase()}</div>
    </div>
    <div style="display:flex;flex-direction:column;width:660px;padding-left:40px">
      <div style="display:flex;color:#F5F2E9;font-size:52px;line-height:1.15">Your financial health. One number.</div>
      <div style="display:flex;color:#93A79B;font-size:28px;padding-top:20px">${line}</div>
    </div>
  </div>
  <div style="display:flex;align-items:center;justify-content:space-between;width:1080px">
    <div style="display:flex;color:#F5F2E9;font-size:28px">vybemoney.co.in</div>
    <div style="display:flex;color:#93A79B;font-size:20px;letter-spacing:2px">FREE · NO SIGN-UP · NO SALES CALLS</div>
  </div>
</div>`;

        try {
          const { ImageResponse } = await import("workers-og");
          const res = new ImageResponse(html, { width: 1200, height: 630, format: "png" });
          const headers = new Headers(res.headers);
          headers.set("cache-control", "public, max-age=86400, s-maxage=604800, immutable");
          const buf = await res.arrayBuffer();
          headers.set("content-type", "image/png");
          return new Response(buf, { status: 200, headers });
        } catch (e) {
          // Never break a share link: fall back to the static preview image.
          console.error("og-card", e);
          return new Response(null, { status: 302, headers: { location: "/og.jpg" } });
        }

      },
    },
  },
});
