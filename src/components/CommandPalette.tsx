import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";

type Cmd = { label: string; hint: string; to: string; keywords?: string };

const COMMANDS: Cmd[] = [
  { label: "Home / Snapshot", hint: "Overall dashboard", to: "/", keywords: "home dashboard start" },
  { label: "Vybe Score", hint: "Your 0–100 financial health", to: "/vybe-score", keywords: "score health rating" },
  { label: "SIP Calculator", hint: "Systematic Investment Plan", to: "/sip-calculator", keywords: "sip mutual fund step-up" },
  { label: "FIRE Calculator", hint: "Financial independence year", to: "/fire-calculator", keywords: "fire retire early corpus 25x" },
  { label: "Retirement Calculator", hint: "Corpus at 60", to: "/retirement-calculator", keywords: "retirement pension" },
  { label: "Tax Planner", hint: "New vs old regime FY 2025-26", to: "/tax-planner", keywords: "tax income slab 80c 80d hra nps" },
  { label: "Budget Planner", hint: "Cashflow & expenses", to: "/budget-planner", keywords: "budget expense monthly" },
  { label: "Net Worth Calculator", hint: "Assets - liabilities", to: "/net-worth-calculator", keywords: "networth assets liabilities" },
  { label: "Investment Tracker", hint: "Portfolio & XIRR", to: "/investment-tracker", keywords: "portfolio xirr mutual funds equity" },
  { label: "Credit Cards", hint: "Best India cards 2026", to: "/credit-cards", keywords: "credit card infinia magnus rewards lounge" },
  { label: "Playbooks", hint: "Life-stage money guides", to: "/playbooks", keywords: "playbook student first job parent retire" },
  { label: "Decision Engine", hint: "Should I sell, buy, prepay?", to: "/decide", keywords: "decide decision should sell hold mf fd prepay buy rent loan lease" },
  { label: "What-if Simulator", hint: "Rule-based scenarios", to: "/what-if", keywords: "what if simulate sabbatical" },
  { label: "Vybe Coach (AI)", hint: "Ask a money question", to: "/coach", keywords: "ai coach chat ask" },
  { label: "Financial Life OS", hint: "Vault, nominees, dates", to: "/life-os", keywords: "vault nominee will locker documents insurance" },
  { label: "Consultation · ₹199", hint: "Book a 1:1", to: "/consultation", keywords: "consult book 1:1 razorpay" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isMod = e.metaKey || e.ctrlKey;
      if (isMod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) setQ("");
  }, [open]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return COMMANDS;
    return COMMANDS.filter((c) =>
      `${c.label} ${c.hint} ${c.keywords ?? ""}`.toLowerCase().includes(needle),
    );
  }, [q]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 bg-ink/40 backdrop-blur-sm animate-fade-in"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-cream border border-line shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search Vybe — tools, calculators, coach…"
          className="w-full px-4 py-3.5 bg-transparent border-b border-line text-sm focus:outline-none"
        />
        <div className="max-h-80 overflow-y-auto py-1">
          {results.length === 0 && (
            <div className="px-4 py-6 text-sm text-ink-soft text-center">No results</div>
          )}
          {results.map((c) => (
            <button
              key={c.to}
              onClick={() => {
                setOpen(false);
                navigate({ to: c.to });
              }}
              className="w-full text-left px-4 py-2.5 flex items-center justify-between hover:bg-cream-2 transition-colors"
            >
              <div>
                <div className="text-sm text-ink font-medium">{c.label}</div>
                <div className="text-xs text-ink-soft">{c.hint}</div>
              </div>
              <span className="text-[10px] font-mono text-ink-soft">{c.to}</span>
            </button>
          ))}
        </div>
        <div className="px-4 py-2 bg-cream-2 border-t border-line flex items-center justify-between text-[10px] text-ink-soft font-mono">
          <span>⌘K to toggle · ESC to close</span>
          <span>{results.length} results</span>
        </div>
      </div>
    </div>
  );
}
