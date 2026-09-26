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
  insight: string;
  filename?: string;
}

function bandColor(id: ScoreCardInput["bandId"]) {
  if (id === "fragile") return CLAY;
  if (id === "building") return AMBER;
  return JADE;
}

export async function generateScoreCard(input: ScoreCardInput): Promise<Blob | null> {
  if (typeof document === "undefined") return null;
  const W = 1200, H = 630;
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
  const glow = ctx.createRadialGradient(360, 330, 30, 360, 330, 330);
  glow.addColorStop(0, accent + "33");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Wordmark
  ctx.textAlign = "left";
  ctx.fillStyle = ON_INK;
  ctx.font = "600 44px 'Fraunces', Georgia, serif";
  ctx.fillText("vybe", 64, 86);
  ctx.fillStyle = accent;
  ctx.fillText(".", 64 + ctx.measureText("vybe").width, 86);

  ctx.fillStyle = ON_INK_SOFT;
  ctx.font = "500 17px 'Inter', sans-serif";
  ctx.fillText("MY VYBE SCORE", 64, 132);

  // Arc
  const cx = 320, cy = 340, r = 170;
  ctx.lineCap = "round";
  ctx.lineWidth = 18;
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
  ctx.font = "400 176px 'Inter', sans-serif";
  ctx.fillText(String(Math.round(input.score)), cx, cy + 58);

  ctx.fillStyle = accent;
  ctx.font = "600 20px 'Inter', sans-serif";
  ctx.fillText(input.bandLabel.toUpperCase(), cx, cy + 108);

  // One useful insight — no income, savings, EMI or holdings.
  ctx.fillStyle = ON_INK;
  ctx.font = "400 42px 'Fraunces', Georgia, serif";
  ctx.textAlign = "left";
  ctx.fillText("ONE THING I CAN IMPROVE", 580, 222);
  ctx.font = "400 38px 'Fraunces', Georgia, serif";
  wrap(ctx, input.insight, 580, 285, 540, 48);

  ctx.font = "500 16px 'Inter', sans-serif";
  ctx.fillStyle = ON_INK_SOFT;
  ctx.fillText("FREE · 60 SECONDS · NO SIGN-UP", 580, 500);

  // Footer
  ctx.strokeStyle = "rgba(245,242,233,0.14)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 550);
  ctx.lineTo(W - 64, 550);
  ctx.stroke();

  ctx.fillStyle = ON_INK;
  ctx.font = "500 22px 'Inter', sans-serif";
  ctx.fillText("vybemoney.co.in", 64, 596);
  ctx.fillStyle = ON_INK_SOFT;
  ctx.font = "500 15px 'Inter', sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("EDUCATION ONLY · NOT ADVICE", W - 64, 596);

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
