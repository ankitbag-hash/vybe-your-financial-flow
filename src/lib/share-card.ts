// Client-side share-card generator. No numbers uploaded anywhere.
// Renders a clean editorial cream card (serif headline + key number + mono footer)
// to a downloadable PNG using the browser Canvas API.

export interface ShareCardInput {
  eyebrow: string;      // small mono-caps label, e.g. "SIP CALCULATOR"
  headline: string;     // short serif headline
  keyNumber: string;    // the big number, e.g. "₹5.3 Cr"
  subline?: string;     // one line under the number
  filename?: string;
}

const CREAM = "#F7F2E7";
const CREAM_2 = "#EFE6D2";
const INK = "#211D18";
const INK_SOFT = "#6B6459";
const CORAL = "#C77A5A";
const LINE = "#DBD1BC";

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  const words = text.split(/\s+/);
  let line = "";
  let cy = y;
  for (const w of words) {
    const test = line ? line + " " + w : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = w;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy + lineHeight;
}

export async function generateShareCard(input: ShareCardInput): Promise<Blob | null> {
  if (typeof document === "undefined") return null;
  const W = 1200, H = 630;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // ensure fonts are ready
  try { await (document as unknown as { fonts?: { ready?: Promise<unknown> } }).fonts?.ready; } catch { /* ignore */ }

  // background
  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, CREAM);
  grad.addColorStop(1, CREAM_2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // frame
  ctx.strokeStyle = LINE;
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, W - 80, H - 80);

  // brand
  ctx.fillStyle = "#4E7A5F"; // sage
  ctx.font = "600 42px 'Instrument Serif', Georgia, serif";
  ctx.fillText("vybe", 80, 110);
  ctx.fillStyle = CORAL;
  ctx.fillText(".", 80 + ctx.measureText("vybe").width, 110);

  // eyebrow
  ctx.fillStyle = INK_SOFT;
  ctx.font = "500 18px 'JetBrains Mono', ui-monospace, monospace";
  ctx.fillText(input.eyebrow.toUpperCase(), 80, 180);

  // headline
  ctx.fillStyle = INK;
  ctx.font = "400 56px 'Instrument Serif', Georgia, serif";
  const afterHead = wrap(ctx, input.headline, 80, 240, W - 160, 64);

  // key number
  ctx.fillStyle = CORAL;
  ctx.font = "italic 400 128px 'Instrument Serif', Georgia, serif";
  ctx.fillText(input.keyNumber, 80, Math.max(afterHead + 100, 400));

  // subline
  if (input.subline) {
    ctx.fillStyle = INK_SOFT;
    ctx.font = "400 22px 'Inter', sans-serif";
    ctx.fillText(input.subline, 80, H - 130);
  }

  // footer
  ctx.fillStyle = INK_SOFT;
  ctx.font = "500 16px 'JetBrains Mono', ui-monospace, monospace";
  ctx.fillText("EDUCATION ONLY · NOT INVESTMENT ADVICE", 80, H - 80);
  ctx.fillStyle = INK;
  ctx.font = "400 18px 'Inter', sans-serif";
  const url = "vybemoney.co.in";
  const uw = ctx.measureText(url).width;
  ctx.fillText(url, W - 80 - uw, H - 80);

  return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}

export async function downloadShareCard(input: ShareCardInput) {
  const blob = await generateShareCard(input);
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (input.filename ?? "vybe-share") + ".png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ------------------------------------------------------------------ */
/* Score card — 1080x1350, built to be forwarded on WhatsApp.          */
/* Never renders a salary or any rupee amount.                         */
/* ------------------------------------------------------------------ */

const INKWELL = "#0E1512";
const INKWELL_2 = "#16211C";
const ON_INK = "#F5F2E9";
const ON_INK_SOFT = "#93A79B";
const JADE = "#1FA97C";
const AMBER = "#E0A23C";
const CLAY = "#C2724A";

export interface ScoreCardInput {
  score: number;
  bandLabel: string;
  bandId: "fragile" | "building" | "ontrack" | "secure";
  percentileLine: string;
  strongest: string;
  weakest: string;
  filename?: string;
}

function bandColor(id: ScoreCardInput["bandId"]) {
  if (id === "fragile") return CLAY;
  if (id === "building") return AMBER;
  return JADE;
}

export async function generateScoreCard(input: ScoreCardInput): Promise<Blob | null> {
  if (typeof document === "undefined") return null;
  const W = 1080, H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  try { await (document as unknown as { fonts?: { ready?: Promise<unknown> } }).fonts?.ready; } catch { /* ignore */ }

  const accent = bandColor(input.bandId);

  // Background
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, INKWELL_2);
  g.addColorStop(1, INKWELL);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // Soft accent glow behind the number
  const glow = ctx.createRadialGradient(540, 600, 40, 540, 600, 460);
  glow.addColorStop(0, accent + "33");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 140, W, 920);

  // Wordmark
  ctx.textAlign = "left";
  ctx.fillStyle = ON_INK;
  ctx.font = "600 56px 'Instrument Serif', Georgia, serif";
  ctx.fillText("vybe", 80, 130);
  ctx.fillStyle = accent;
  ctx.fillText(".", 80 + ctx.measureText("vybe").width, 130);

  ctx.fillStyle = ON_INK_SOFT;
  ctx.font = "500 22px 'JetBrains Mono', ui-monospace, monospace";
  ctx.fillText("MY VYBE SCORE", 80, 200);

  // Arc
  const cx = 540, cy = 610, r = 250;
  ctx.lineCap = "round";
  ctx.lineWidth = 26;
  ctx.strokeStyle = "rgba(245,242,233,0.10)";
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 2.22);
  ctx.stroke();

  const sweep = Math.PI * 1.44 * (Math.max(0, Math.min(100, input.score)) / 100);
  ctx.strokeStyle = accent;
  ctx.beginPath();
  ctx.arc(cx, cy, r, Math.PI * 0.78, Math.PI * 0.78 + sweep);
  ctx.stroke();

  // The number
  ctx.textAlign = "center";
  ctx.fillStyle = ON_INK;
  ctx.font = "400 260px 'Instrument Serif', Georgia, serif";
  ctx.fillText(String(Math.round(input.score)), cx, cy + 80);

  ctx.fillStyle = accent;
  ctx.font = "500 30px 'JetBrains Mono', ui-monospace, monospace";
  ctx.fillText(input.bandLabel.toUpperCase(), cx, cy + 150);

  // Percentile line
  ctx.fillStyle = ON_INK;
  ctx.font = "italic 400 40px 'Instrument Serif', Georgia, serif";
  ctx.textAlign = "left";
  wrap(ctx, input.percentileLine, 80, 970, W - 160, 50);

  // Pillars
  const rowY = 1085;
  ctx.font = "500 20px 'JetBrains Mono', ui-monospace, monospace";
  ctx.fillStyle = ON_INK_SOFT;
  ctx.fillText("STRONGEST", 80, rowY);
  ctx.fillText("NEEDS WORK", 580, rowY);
  ctx.font = "400 32px 'Inter', sans-serif";
  ctx.fillStyle = JADE;
  ctx.fillText(input.strongest, 80, rowY + 46);
  ctx.fillStyle = AMBER;
  ctx.fillText(input.weakest, 580, rowY + 46);

  // Footer
  ctx.strokeStyle = "rgba(245,242,233,0.14)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(80, 1200);
  ctx.lineTo(W - 80, 1200);
  ctx.stroke();

  ctx.fillStyle = ON_INK;
  ctx.font = "400 30px 'Inter', sans-serif";
  ctx.fillText("vybemoney.co.in", 80, 1258);
  ctx.fillStyle = ON_INK_SOFT;
  ctx.font = "500 19px 'JetBrains Mono', ui-monospace, monospace";
  ctx.textAlign = "right";
  ctx.fillText("EDUCATION ONLY · NOT ADVICE", W - 80, 1256);

  return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}

export async function downloadScoreCard(input: ScoreCardInput) {
  const blob = await generateScoreCard(input);
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = (input.filename ?? "my-vybe-score") + ".png";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
