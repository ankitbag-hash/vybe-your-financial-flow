import { fmtINR } from "@/planner/math";
import type { DashboardSummary } from "@/lib/dashboard-summary";

// Built-in PDF fonts have no ₹ glyph, so amounts print as "Rs.".
const inr = (n: number) => fmtINR(n).replace(/₹\s?/g, "Rs. ");
const FOREST: [number, number, number] = [47, 82, 62];
const CLAY: [number, number, number] = [176, 112, 86];
const INK: [number, number, number] = [34, 34, 34];
const SOFT: [number, number, number] = [110, 110, 105];
const RULE: [number, number, number] = [220, 214, 200];

export async function downloadDashboardPdf(d: DashboardSummary, name: string | null) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();
  const M = 48;
  let y = M;

  const ensure = (h: number) => {
    if (y + h > H - M) {
      doc.addPage();
      y = M;
    }
  };
  const text = (s: string, size = 10, color = INK, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(s, W - 2 * M) as string[];
    ensure(lines.length * size * 1.35);
    doc.text(lines, M, y + size);
    y += lines.length * size * 1.35;
  };
  const section = (title: string, note?: string) => {
    ensure(60);
    y += 14;
    doc.setDrawColor(...RULE);
    doc.line(M, y, W - M, y);
    y += 10;
    text(title, 13, INK, true);
    if (note) text(note, 9, SOFT);
    y += 6;
  };
  const line = (label: string, value: string) => {
    ensure(16);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(...SOFT);
    doc.text(label, M, y + 10);
    doc.setTextColor(...INK);
    doc.text(value, W - M, y + 10, { align: "right" });
    y += 16;
  };
  const lineChart = (pts: { label: string; v: number }[], fmt: (n: number) => string) => {
    const h = 120;
    ensure(h + 30);
    const x0 = M + 50, x1 = W - M, y0 = y + 6, y1 = y + h;
    const min = Math.min(...pts.map((p) => p.v)), max = Math.max(...pts.map((p) => p.v));
    const span = max - min || 1;
    const px = (i: number) => (pts.length === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (pts.length - 1));
    const py = (v: number) => y1 - ((v - min) / span) * (y1 - y0);
    doc.setDrawColor(...RULE);
    doc.line(x0, y1, x1, y1);
    doc.setFontSize(8);
    doc.setTextColor(...SOFT);
    doc.text(fmt(max), x0 - 6, y0 + 4, { align: "right" });
    doc.text(fmt(min), x0 - 6, y1, { align: "right" });
    doc.setDrawColor(...FOREST);
    doc.setLineWidth(1.5);
    pts.forEach((p, i) => {
      if (i) doc.line(px(i - 1), py(pts[i - 1].v), px(i), py(p.v));
    });
    doc.setFillColor(...FOREST);
    pts.forEach((p, i) => {
      doc.circle(px(i), py(p.v), 2, "F");
      doc.text(p.label, px(i), y1 + 12, { align: "center" });
    });
    doc.setLineWidth(0.5);
    y = y1 + 24;
  };
  const bars = (rows: { label: string; pct: number; value: string; caution?: boolean }[]) => {
    const labelW = 150, x0 = M + labelW, x1 = W - M - 90;
    for (const r of rows) {
      ensure(20);
      doc.setFontSize(9);
      doc.setTextColor(...INK);
      doc.text(r.label.slice(0, 28), M, y + 10);
      doc.setFillColor(...RULE);
      doc.rect(x0, y + 3, x1 - x0, 8, "F");
      doc.setFillColor(...(r.caution ? CLAY : FOREST));
      doc.rect(x0, y + 3, ((x1 - x0) * Math.max(0, Math.min(100, r.pct))) / 100, 8, "F");
      doc.text(r.value, W - M, y + 10, { align: "right" });
      y += 18;
    }
  };

  const today = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  text("VYBE MONEY · MONTHLY STATEMENT", 9, SOFT, true);
  text(name ? `${name}'s money dashboard` : "Your money dashboard", 22, INK, true);
  text(`Prepared ${today}. Figures come from your saved plan; projections are modelled, not promised.`, 9, SOFT);

  section("Full Vybe Score", "Seven published benchmarks, weighted 0-100.");
  text(`${d.score} · ${d.band}`, 26, FOREST, true);
  text(`Next move: ${d.nextMove}`, 11);

  section("Key metrics");
  line("Monthly take-home pay", inr(d.monthlyIncome));
  line("Monthly spending", inr(d.monthlyExpense));
  line("Monthly SIPs", inr(d.monthlySip));
  line("Total assets", inr(d.totalAssets));
  line("Liabilities", inr(d.liabilities));
  line("Net worth", inr(d.netWorth));
  line("Equity share (actual vs modelled target)", `${d.equityActual} vs ${d.equityTarget}`);

  section("What moves your score?", "Each driver scored 0-100 against its benchmark. Clay marks drivers below 50.");
  bars(d.drivers.map((x) => ({ label: x.label, pct: x.score, value: `${x.actual}`, caution: x.score < 50 })));

  section("How has your score moved?", "Saved score checks only.");
  if (d.scoreHistory.length > 1) lineChart(d.scoreHistory.map((p) => ({ label: p.date.slice(5), v: p.score })), (n) => String(Math.round(n)));
  else text("Your trend appears after next month's check.", 10, SOFT);

  section("Is your wealth growing?", "Saved monthly assets minus liabilities.");
  if (d.netWorthHistory.length > 1) lineChart(d.netWorthHistory.map((p) => ({ label: p.month.slice(2), v: p.netWorth })), inr);
  else text("Your trend appears after you save a second month.", 10, SOFT);

  section("Is your mix where you want it?", "Share of total assets by class.");
  const total = d.allocation.reduce((a, x) => a + x.value, 0) || 1;
  bars(d.allocation.filter((a) => a.value > 0).map((a) => ({ label: a.label, pct: (a.value / total) * 100, value: `${((a.value / total) * 100).toFixed(0)}%` })));

  section("Will it be enough?", `Projected assets at age ${d.retireAge} against the corpus your spending needs.`);
  bars(d.projection.map((p) => ({ label: `${p.rate}% a year`, pct: d.requiredCorpus ? (p.value / d.requiredCorpus) * 100 : 0, value: inr(p.value), caution: p.value < d.requiredCorpus })));
  line("Required corpus", inr(d.requiredCorpus));

  section("Projection assumptions");
  text(`• Current age ${d.age}; retirement at ${d.retireAge}; spending planned through age ${d.lifeExpectancy}.`);
  text(`• Today's assets ${inr(d.totalAssets)} plus ${inr(d.monthlySip)} a month in SIPs, stepped up ${d.sipStepup}% a year.`);
  text("• Growth shown at 8%, 10% and 12% a year — illustrative rates, not forecasts.");
  text(`• Required corpus uses today's monthly spending, ${d.inflation}% inflation and a ${d.postRetReturn}% post-retirement return.`);
  text("• Equity target is a modelled rule of thumb: max(30%, 100 - age).");

  y += 10;
  text("This report explains your own numbers. It is planning guidance, not SEBI-registered advice, and not a recommendation to buy, sell or hold any investment.", 8, SOFT);

  doc.save(`vybe-money-statement-${new Date().toISOString().slice(0, 7)}.pdf`);
}
