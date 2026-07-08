/**
 * CAS (Consolidated Account Statement) PDF parser.
 * Runs entirely in the browser using pdfjs-dist. Never uploads anywhere.
 * Handles CAMS + KFintech (Karvy) format for MF holdings.
 */
import type { MFHolding } from "./store";

export type ParsedHolding = {
  name: string;
  category: MFHolding["category"];
  value: number;
  isDirect: boolean;
  extraER: number;
  units?: number;
  folio?: string;
};

function guessCategory(name: string): MFHolding["category"] {
  const n = name.toLowerCase();
  if (/\belss|tax\s*saver\b/.test(n)) return "ELSS";
  if (/\bliquid|overnight|debt|bond|gilt|corporate\s*bond|banking\s*&\s*psu|money\s*market|ultra[-\s]*short|short[-\s]*term|income\s*fund/.test(n))
    return "Debt";
  if (/\bhybrid|balanced|advantage|multi[-\s]*asset|arbitrage|equity\s*savings/.test(n)) return "Hybrid";
  if (/\binternational|global|us\b|nasdaq|s&p\s*500|world|emerging|foreign|fof\b/.test(n)) return "Intl";
  if (/\bsmall\s*cap\b/.test(n)) return "Small Cap";
  if (/\bmid\s*cap\b/.test(n)) return "Mid Cap";
  if (/\blarge\s*cap|blue\s*chip|top\s*100|nifty\s*50|sensex|index/.test(n)) return "Large Cap";
  if (/\bflexi|multi\s*cap|focused|elss|contra|value|dividend\s*yield/.test(n)) return "Flexi";
  return "Flexi";
}

function isDirectPlan(name: string) {
  return /\bdirect\b/i.test(name);
}

/** Parse a number like "1,23,456.78" or "(1,234.00)". Returns 0 if invalid. */
function parseINR(raw: string): number {
  const cleaned = raw.replace(/[₹,\s]/g, "").replace(/[()]/g, "");
  const n = Number(cleaned);
  return isFinite(n) ? n : 0;
}

/**
 * Extract holdings from raw CAS text. Strategy:
 *  - Split on blank lines.
 *  - A fund block usually starts with "<AMC> - <Scheme Name> - <Plan>" followed by
 *    "Folio No: ..." and ends with "Closing Unit Balance ... Market Value on ... INR X"
 *  - We scan for lines matching the "Market Value" / "Valuation" / "Closing" summary
 *    and back-track to the nearest scheme-name line.
 */
export function extractHoldingsFromText(text: string): ParsedHolding[] {
  const lines = text.split(/\r?\n/).map((l) => l.trim());
  const out: ParsedHolding[] = [];

  // Detect scheme header lines (contain ISIN or the pattern "Fund - Direct/Regular Plan")
  const isSchemeLine = (l: string) =>
    /ISIN[:\s]/i.test(l) ||
    /\b(Direct|Regular)\s+(Plan|Growth|IDCW)\b/i.test(l) ||
    /\bFund\b.*\b(Growth|IDCW|Dividend)\b/i.test(l);

  const valueRegex =
    /(?:Market\s*Value|Valuation\s*on|Closing\s*Balance|Value\s*\(INR\))[^0-9()\-]*([()\-0-9,\.]+)/i;

  let currentScheme: string | null = null;
  let currentFolio: string | undefined;

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l) continue;

    const folio = /Folio\s*No[:\s]*([A-Z0-9\/\-]+)/i.exec(l);
    if (folio) currentFolio = folio[1];

    if (isSchemeLine(l) && l.length < 160) {
      // strip trailing tokens like "(Advisor: ARN-...)" and "ISIN: INF..."
      currentScheme = l.replace(/\s*ISIN[:\s].*$/i, "").replace(/\s*\(Advisor.*?\)/i, "").trim();
    }

    const m = valueRegex.exec(l);
    if (m && currentScheme) {
      const value = parseINR(m[1]);
      if (value > 0) {
        const direct = isDirectPlan(currentScheme);
        out.push({
          name: currentScheme.replace(/\s+-\s+(Direct|Regular)\s+Plan.*$/i, "").trim(),
          category: guessCategory(currentScheme),
          value,
          isDirect: direct,
          extraER: direct ? 0 : 1,
          folio: currentFolio,
        });
        currentScheme = null; // reset for next block
      }
    }
  }

  // De-dupe by name+folio, keep highest value
  const byKey = new Map<string, ParsedHolding>();
  for (const h of out) {
    const k = `${h.name}::${h.folio ?? ""}`;
    const prev = byKey.get(k);
    if (!prev || h.value > prev.value) byKey.set(k, h);
  }
  return Array.from(byKey.values());
}

/** Load pdfjs on demand, then extract all text from the given File. */
export async function extractTextFromPdf(file: File, password?: string): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  // Use a same-origin worker so no external CDN is required.
  // @ts-expect-error - pdfjs worker resolution via Vite ?url
  const workerUrl = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

  const buf = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: buf, password });
  const pdf = await loadingTask.promise;

  const parts: string[] = [];
  for (let p = 1; p <= pdf.numPages; p++) {
    const page = await pdf.getPage(p);
    const tc = await page.getTextContent();
    // Group items by their y-position so we reconstruct lines properly.
    const rows = new Map<number, string[]>();
    for (const it of tc.items as Array<{ str: string; transform: number[] }>) {
      const y = Math.round(it.transform[5]);
      if (!rows.has(y)) rows.set(y, []);
      rows.get(y)!.push(it.str);
    }
    const sorted = [...rows.entries()].sort((a, b) => b[0] - a[0]);
    parts.push(sorted.map(([, arr]) => arr.join(" ")).join("\n"));
  }
  return parts.join("\n");
}

export async function parseCasFile(file: File, password?: string): Promise<ParsedHolding[]> {
  const text = await extractTextFromPdf(file, password);
  return extractHoldingsFromText(text);
}

/** Parse a simple CSV: "Name,Category,Value,Plan(Direct|Regular)". */
export function parseHoldingsCsv(csv: string): ParsedHolding[] {
  const out: ParsedHolding[] = [];
  const lines = csv.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  for (const line of lines) {
    if (/^name/i.test(line)) continue;
    const cols = line.split(",").map((c) => c.trim());
    if (cols.length < 3) continue;
    const [name, cat, valRaw, plan] = cols;
    const value = parseINR(valRaw);
    if (!name || !value) continue;
    const direct = plan ? /direct/i.test(plan) : isDirectPlan(name);
    out.push({
      name,
      category: (cat as MFHolding["category"]) || guessCategory(name),
      value,
      isDirect: direct,
      extraER: direct ? 0 : 1,
    });
  }
  return out;
}
