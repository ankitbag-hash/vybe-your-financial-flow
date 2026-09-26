import { useEffect, useMemo, useState, type ReactElement, type ReactNode } from "react";
import {
  usePlanner,
  totalAssets,
  totalMonthlySip,
  netWorth,
  monthlySavings,
  blendedReturn,
  uidNew,
  type AssetClass,
} from "./store";
import {
  sipFV,
  requiredSip,
  corpusNeeded,
  corpusAtAge,
  achievableAge,
  computeTax,
  capGains,
  emi,
  prepayImpact,
  hraExempt,
  fdMaturity,
  gratuity,
  insuranceCover,
  swrIncome,
  xirr,
  fmtINR,
  fmtFull,
  num,
} from "./math";
import {
  computeVybeScore,
  ratingBg,
  ratingLabel,
  ratingTone,
  type Rating,
} from "./insights";
import { parseCasFile, parseHoldingsCsv, type ParsedHolding } from "./casImport";

/* ═══════════════════════════════ SHARED UI ═══════════════════════════════ */

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl bg-card ring-1 ring-line/70 p-5 md:p-6 shadow-[0_1px_3px_rgba(20,32,26,0.04),0_10px_30px_-20px_rgba(20,32,26,0.15)] ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <h4 title={title} className="text-[11px] font-semibold uppercase tracking-[0.14em] text-sage mb-4">
      {children}
    </h4>
  );

}

export function Stat({
  label,
  value,
  sub,
  tone = "sage",
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  tone?: "sage" | "terracotta" | "sky" | "butter" | "ink";
}) {
  const borders: Record<string, string> = {
    sage: "border-l-sage",
    terracotta: "border-l-terracotta",
    sky: "border-l-sky",
    butter: "border-l-butter",
    ink: "border-l-ink",
  };
  return (
    <div className={`rounded-xl bg-card ring-1 ring-line/70 border-l-4 ${borders[tone]} p-4`}>
      <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
        {label}
      </div>
      <div className="font-display text-2xl md:text-[26px] leading-tight text-ink tabular-nums mt-1">
        {value}
      </div>
      {sub && <div className="text-[11px] text-ink-soft mt-1">{sub}</div>}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <div className="text-[11px] font-medium text-ink-soft mb-1.5 flex items-center justify-between">
        <span>{label}</span>
        {hint && <span className="text-[10px] text-ink-soft/70">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

export function NumInput({
  value,
  onChange,
  step = 1000,
  min,
  prefix,
  suffix,
  className = "",
}: {
  value: number;
  onChange: (n: number) => void;
  step?: number;
  min?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const safe = Number.isFinite(value) ? value : 0;
  const [raw, setRaw] = useState<string>(safe ? safe.toLocaleString("en-IN") : "");
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) setRaw(safe ? safe.toLocaleString("en-IN") : "");
  }, [safe, focused]);

  const parse = (s: string) => {
    const clean = s.replace(/[,\s₹]/g, "");
    if (clean === "" || clean === "-") return 0;
    const n = Number(clean);
    return isFinite(n) ? n : 0;
  };

  const caption =
    safe >= 1e7
      ? `= ₹${(safe / 1e7).toFixed(2)} Cr`
      : safe >= 1e5
        ? `= ₹${(safe / 1e5).toFixed(2)} Lakh`
        : "";

  const bump = (delta: number) => {
    const next = Math.max(min ?? -Infinity, safe + delta);
    onChange(next);
  };

  return (
    <div className={className}>
      <div className="flex items-center rounded-lg bg-cream ring-1 ring-line/70 focus-within:ring-sage transition">
        {prefix && <span className="pl-3 text-ink-soft text-sm">{prefix}</span>}
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={focused ? raw : safe.toLocaleString("en-IN")}
          onFocus={(e) => {
            setFocused(true);
            setRaw(safe ? String(safe) : "");
            requestAnimationFrame(() => e.target.select());
          }}
          onBlur={() => {
            setFocused(false);
            setRaw(safe ? safe.toLocaleString("en-IN") : "");
          }}
          onChange={(e) => {
            setRaw(e.target.value);
            onChange(parse(e.target.value));
          }}
          className="w-full bg-transparent px-3 py-2.5 text-sm tabular-nums outline-none"
          aria-label={prefix ? `${prefix} amount` : "amount"}
        />
        {suffix && <span className="pr-3 text-ink-soft text-sm">{suffix}</span>}
        <div className="flex flex-col border-l border-line/60">
          <button
            type="button"
            tabIndex={-1}
            onClick={() => bump(step)}
            aria-label="increase"
            className="px-2 text-ink-soft hover:text-sage text-[9px] leading-none py-0.5"
          >
            ▲
          </button>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => bump(-step)}
            aria-label="decrease"
            className="px-2 text-ink-soft hover:text-sage text-[9px] leading-none py-0.5"
          >
            ▼
          </button>
        </div>
      </div>
      {caption && (
        <div className="mt-1 text-[10px] font-mono text-ink-soft/80 tabular-nums">{caption}</div>
      )}
    </div>
  );
}

export function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (s: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg bg-cream ring-1 ring-line/70 focus:ring-sage transition px-3 py-2.5 text-sm outline-none"
    />
  );
}

export function Slider({
  min,
  max,
  step,
  value,
  onChange,
  label,
  suffix = "",
  tone = "sage",
}: {
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (n: number) => void;
  label: string;
  suffix?: string;
  tone?: "sage" | "terracotta";
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const [txt, setTxt] = useState(String(value));
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (!focused) setTxt(String(value));
  }, [value, focused]);
  const toneColor = tone === "sage" ? "text-sage" : "text-terracotta";
  return (
    <div>
      <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
        <span className="text-ink-soft font-medium">{label}</span>
        <div className="flex items-center gap-1">
          <input
            type="text"
            inputMode="decimal"
            value={focused ? txt : String(value)}
            onFocus={(e) => {
              setFocused(true);
              setTxt(String(value));
              requestAnimationFrame(() => e.target.select());
            }}
            onBlur={() => {
              setFocused(false);
              const n = clamp(num(txt));
              onChange(n);
              setTxt(String(n));
            }}
            onChange={(e) => {
              setTxt(e.target.value);
              const n = Number(e.target.value.replace(/[,\s]/g, ""));
              if (isFinite(n)) onChange(clamp(n));
            }}
            aria-label={label}
            className={`w-16 text-right rounded bg-cream ring-1 ring-line/70 focus:ring-sage px-1.5 py-0.5 font-mono tabular-nums text-xs font-semibold ${toneColor} outline-none`}
          />
          <span className={`font-mono tabular-nums text-xs ${toneColor}`}>{suffix}</span>
        </div>
      </div>
      <input
        type="range"
        className={`vybe ${tone === "terracotta" ? "terracotta" : ""}`}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(clamp(num(e.target.value)))}
      />
    </div>
  );
}

export function Chip({
  children,
  active = false,
  onClick,
  tone = "sage",
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  tone?: "sage" | "terracotta" | "ink";
}) {
  const activeMap: Record<string, string> = {
    sage: "bg-sage text-cream",
    terracotta: "bg-terracotta text-cream",
    ink: "bg-ink text-cream",
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
        active ? activeMap[tone] : "bg-cream ring-1 ring-line/70 text-ink-soft hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function Bar({ pct, tone = "sage" }: { pct: number; tone?: string }) {
  const toneClass: Record<string, string> = {
    sage: "bg-sage",
    terracotta: "bg-terracotta",
    sky: "bg-sky",
    butter: "bg-butter",
  };
  return (
    <div className="h-1.5 rounded-full bg-cream-2 overflow-hidden">
      <div
        className={`h-full rounded-full ${toneClass[tone] || "bg-sage"} transition-all duration-500`}
        style={{ width: `${Math.max(0, Math.min(100, pct))}%` }}
      />
    </div>
  );
}

/* ═══════════════════════════════ CHARTS ═══════════════════════════════ */

export function Donut({
  data,
  size = 180,
  thickness = 26,
}: {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
}) {
  const total = data.reduce((s, d) => s + Math.max(0, d.value), 0);
  const r = size / 2 - thickness / 2;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="flex flex-col md:flex-row items-center gap-6">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--cream-2)" strokeWidth={thickness} />
        {total > 0 &&
          data.map((d, i) => {
            const pct = Math.max(0, d.value) / total;
            const dash = c * pct;
            const off = c * (1 - acc);
            acc += pct;
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={d.color}
                strokeWidth={thickness}
                strokeDasharray={`${dash} ${c - dash}`}
                strokeDashoffset={off}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                strokeLinecap="butt"
              />
            );
          })}
        <text x="50%" y="47%" textAnchor="middle" className="font-display" fontSize="14" fill="var(--ink-soft)">
          Total
        </text>
        <text
          x="50%"
          y="60%"
          textAnchor="middle"
          className="font-display tabular-nums"
          fontSize="20"
          fill="var(--ink)"
          fontWeight="500"
        >
          {fmtINR(total)}
        </text>
      </svg>
      <ul className="flex-1 space-y-2 w-full">
        {data.map((d, i) => {
          const pct = total > 0 ? (Math.max(0, d.value) / total) * 100 : 0;
          return (
            <li key={i} className="flex items-center gap-3 text-sm">
              <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: d.color }} />
              <span className="flex-1 min-w-0 truncate">{d.label}</span>
              <span className="tabular-nums text-ink-soft">{pct.toFixed(1)}%</span>
              <span className="tabular-nums font-mono w-20 text-right">{fmtINR(d.value)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function LineChart({
  points,
  height = 180,
  tone = "sage",
  yFormat = fmtINR,
}: {
  points: number[];
  height?: number;
  tone?: "sage" | "terracotta";
  yFormat?: (n: number) => string;
}) {
  const w = 600;
  const h = height;
  const pad = 26;
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const range = max - min || 1;
  const stroke = tone === "sage" ? "var(--sage)" : "var(--terracotta)";
  const fill = tone === "sage" ? "var(--sage-glow)" : "var(--terracotta)";
  const path = points
    .map((p, i) => {
      const x = pad + (i * (w - pad * 2)) / (points.length - 1 || 1);
      const y = h - pad - ((p - min) * (h - pad * 2)) / range;
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");
  const area = `${path} L${w - pad},${h - pad} L${pad},${h - pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <defs>
        <linearGradient id="glg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={fill} stopOpacity="0.35" />
          <stop offset="100%" stopColor={fill} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <line
          key={t}
          x1={pad}
          x2={w - pad}
          y1={pad + t * (h - pad * 2)}
          y2={pad + t * (h - pad * 2)}
          stroke="var(--line)"
          strokeDasharray="2 4"
        />
      ))}
      <path d={area} fill="url(#glg)" />
      <path d={path} fill="none" stroke={stroke} strokeWidth={2} />
      <text x={pad} y={16} fontSize="10" fill="var(--ink-soft)">
        {yFormat(max)}
      </text>
      <text x={pad} y={h - 6} fontSize="10" fill="var(--ink-soft)">
        {yFormat(min)}
      </text>
    </svg>
  );
}

export function Sankey({ income, expense, savings }: { income: number; expense: number; savings: number }) {
  const w = 620;
  const h = 200;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
      <defs>
        <linearGradient id="sk-exp" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--sage)" />
          <stop offset="100%" stopColor="var(--terracotta)" />
        </linearGradient>
        <linearGradient id="sk-sav" x1="0" x2="1">
          <stop offset="0%" stopColor="var(--sage)" />
          <stop offset="100%" stopColor="var(--sage-glow)" />
        </linearGradient>
      </defs>
      {/* income column */}
      <rect x={30} y={40} width={22} height={120} rx={4} fill="var(--sage)" />
      <text x={41} y={30} textAnchor="middle" fontSize="11" fill="var(--ink-soft)">
        Income
      </text>
      <text x={41} y={178} textAnchor="middle" fontSize="12" fill="var(--ink)" className="font-mono">
        {fmtINR(income)}
      </text>
      {/* out cols */}
      <rect x={w - 52} y={40} width={22} height={Math.max(6, (expense / Math.max(income, 1)) * 120)} rx={4} fill="var(--terracotta)" />
      <text x={w - 41} y={30} textAnchor="middle" fontSize="11" fill="var(--ink-soft)">
        Expense
      </text>
      <text x={w - 41} y={178} textAnchor="middle" fontSize="12" fill="var(--ink)" className="font-mono">
        {fmtINR(expense)}
      </text>
      <rect
        x={w - 52}
        y={40 + Math.max(6, (expense / Math.max(income, 1)) * 120) + 10}
        width={22}
        height={Math.max(6, (savings / Math.max(income, 1)) * 120)}
        rx={4}
        fill="var(--sage-glow)"
      />
      {/* flows */}
      <path
        d={`M52,${100} C${w / 2},${100} ${w / 2},${40 + (expense / Math.max(income, 1)) * 60} ${w - 52},${40 + (expense / Math.max(income, 1)) * 60}`}
        stroke="url(#sk-exp)"
        strokeWidth={Math.max(6, (expense / Math.max(income, 1)) * 60)}
        fill="none"
        opacity={0.4}
      />
      <path
        d={`M52,${100} C${w / 2},${100} ${w / 2},${170 - (savings / Math.max(income, 1)) * 30} ${w - 52},${170 - (savings / Math.max(income, 1)) * 30}`}
        stroke="url(#sk-sav)"
        strokeWidth={Math.max(6, (savings / Math.max(income, 1)) * 60)}
        fill="none"
        opacity={0.5}
      />
    </svg>
  );
}

/* ═══════════════════════════════ MODULE HEADER ═══════════════════════════════ */

function ModuleHead({ emoji, title, desc }: { emoji: string; title: string; desc: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" data-emoji={emoji} />
      <div className="min-w-0">
        <h3 className="font-display text-2xl md:text-3xl leading-none text-ink">{title}</h3>
        <p className="text-xs text-ink-soft mt-1">{desc}</p>
      </div>
    </div>
  );
}

function ModuleWrap({ children }: { children: ReactNode }) {
  return <section className="pt-2 pb-8 border-b border-line/60 last:border-b-0">{children}</section>;
}

/* ═══════════════════════════════ HOME · DASHBOARD ═══════════════════════════════ */

function DashboardModule() {
  const s = usePlanner();
  const nw = netWorth(s);
  const sav = monthlySavings(s);
  const savingsRate = s.monthlyIncome > 0 ? (sav / s.monthlyIncome) * 100 : 0;
  const emergencyMonths = sav > 0 ? s.assets.find((a) => a.id === "cash")!.value / s.monthlyExpense : 0;

  // health score
  const score = useMemo(() => {
    let x = 0;
    x += Math.min(30, savingsRate);
    x += Math.min(20, emergencyMonths * 3);
    x += Math.min(20, (totalMonthlySip(s) / Math.max(1, s.monthlyIncome)) * 100);
    x += s.assets.filter((a) => a.value > 0).length * 3;
    x += s.taxRegime === "new" ? 5 : 3;
    if (s.liabilities === 0) x += 10;
    return Math.min(100, Math.round(x));
  }, [s, savingsRate, emergencyMonths]);

  return (
    <ModuleWrap>
      <ModuleHead emoji="🏠" title="Dashboard" desc="Everything at a glance" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Net worth" value={fmtINR(nw)} sub={`Assets ${fmtINR(totalAssets(s))} · Debts ${fmtINR(s.liabilities)}`} />
        <Stat label="Saving / mo" value={fmtINR(sav)} sub={`${savingsRate.toFixed(0)}% of income`} tone="sky" />
        <Stat label="Health score" value={`${score}`} sub="Out of 100" tone="butter" />
        <Stat label="SIP running" value={fmtINR(totalMonthlySip(s))} sub={`${s.assets.filter((a) => a.monthlySip > 0).length} funds`} tone="terracotta" />
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <Card>
          <CardTitle>Money mood</CardTitle>
          <div className="flex items-center gap-3">
            {(["calm", "stressed", "hyped"] as const).map((m) => (
              <button
                key={m}
                onClick={() => s.set("mood", m)}
                aria-label={`Set money mood to ${m}`}
                aria-pressed={s.mood === m}
                className={`text-3xl px-3.5 py-2 rounded-2xl transition-transform hover:scale-110 ${
                  s.mood === m ? "bg-sage/15 ring-2 ring-sage" : "bg-cream-2"
                }`}
              >
                {m === "calm" ? "🌊" : m === "stressed" ? "😮‍💨" : "🚀"}
              </button>

            ))}
            <div className="ml-auto text-right">
              <div className="text-[10px] uppercase tracking-widest text-ink-soft">Streak</div>
              <div className="font-mono text-lg text-sage">🔥 {s.streak} days</div>
            </div>
          </div>
        </Card>
        <Card>
          <CardTitle>Runway</CardTitle>
          <div className="flex items-baseline gap-2">
            <div className="font-display text-4xl text-terracotta tabular-nums">
              {emergencyMonths.toFixed(1)}
            </div>
            <div className="text-sm text-ink-soft">months of expenses in cash</div>
          </div>
          <div className="mt-3">
            <Bar pct={(emergencyMonths / 6) * 100} tone="terracotta" />
            <div className="text-[10px] text-ink-soft mt-1">Target: 6 months</div>
          </div>
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ HOME · OVERVIEW ═══════════════════════════════ */

function OverviewModule() {
  const s = usePlanner();
  const bReturn = blendedReturn(s);
  const corpusReq = corpusNeeded(s.monthlyExpense, s.age, s.retireAge, s.lifeExpectancy, s.inflation, s.postRetReturn);
  const projected = corpusAtAge(totalAssets(s), totalMonthlySip(s), s.sipStepup, bReturn, s.retireAge - s.age);
  const tax = computeTax({
    gross: s.monthlyIncome * 12,
    other: s.otherIncome,
    d80c: s.d80c,
    d80d: s.d80d,
    dccd1b: s.dccd1b,
    dccd2: s.dccd2,
    hraRent: s.hraRent,
    hraBasic: s.hraBasic,
    metro: s.metro,
    fy: s.taxFY,
  });


  return (
    <ModuleWrap>
      <ModuleHead emoji="📋" title="Overview" desc="Every number that matters on one page" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label="Assets" value={fmtINR(totalAssets(s))} />
        <Stat label="Liabilities" value={fmtINR(s.liabilities)} tone="terracotta" />
        <Stat label="Net worth" value={fmtINR(netWorth(s))} tone="sky" />
        <Stat label="Monthly SIP" value={fmtINR(totalMonthlySip(s))} tone="butter" />
        <Stat label="Blended return" value={`${bReturn.toFixed(1)}%`} sub="Across all asset classes" />
        <Stat label="Retirement target" value={fmtINR(corpusReq)} sub="Total amount you'll need" tone="terracotta" />
        <Stat label="Projected at retirement" value={fmtINR(projected)} tone="sky" />
        <Stat label="Tax (new)" value={fmtINR(tax.newR.total)} sub={`Effective ${tax.newR.eff.toFixed(1)}%`} />
        <Stat label="Tax (old)" value={fmtINR(tax.oldR.total)} sub={`Effective ${tax.oldR.eff.toFixed(1)}%`} />
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ PLAN · RETIREMENT ═══════════════════════════════ */

function RetirementModule() {
  const s = usePlanner();
  const bReturn = blendedReturn(s);
  const yearsToRet = Math.max(0, s.retireAge - s.age);
  const projected = corpusAtAge(totalAssets(s), totalMonthlySip(s), s.sipStepup, bReturn, yearsToRet);
  const required = corpusNeeded(s.monthlyExpense, s.age, s.retireAge, s.lifeExpectancy, s.inflation, s.postRetReturn);
  const gap = required - projected;

  const annExp = s.monthlyExpense * 12;
  const fireLean = annExp * 20;
  const fireStd = annExp * 25;
  const fireChubby = annExp * 33;
  const fireFat = annExp * 50;
  const fiAge = achievableAge(fireStd, s.age, totalAssets(s), totalMonthlySip(s), s.sipStepup, bReturn) ?? null;
  const yearsToFI = fiAge != null ? fiAge - s.age : null;

  const trajectory = useMemo(() => {
    const out: number[] = [];
    for (let y = 0; y <= 40; y++) {
      out.push(corpusAtAge(totalAssets(s), totalMonthlySip(s), s.sipStepup, bReturn, y));
    }
    return out;
  }, [s, bReturn]);

  return (
    <ModuleWrap>
      <ModuleHead emoji="🌴" title="Retirement" desc="Will your money outlast you?" />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>Your profile</CardTitle>
          <div className="space-y-4">
            <Slider label="Current age" value={s.age} min={18} max={70} step={1} suffix=" yrs" onChange={(v) => s.set("age", v)} />
            <Slider label="Retire at" value={s.retireAge} min={s.age + 1} max={75} step={1} suffix=" yrs" onChange={(v) => s.set("retireAge", v)} />
            <Slider label="Live until" value={s.lifeExpectancy} min={s.retireAge + 5} max={100} step={1} suffix=" yrs" onChange={(v) => s.set("lifeExpectancy", v)} />
            <Slider label="Monthly expense today" value={s.monthlyExpense} min={5000} max={500000} step={1000} suffix="" onChange={(v) => s.set("monthlyExpense", v)} />
            <Slider label="Inflation" value={s.inflation} min={2} max={12} step={0.5} suffix="%" onChange={(v) => s.set("inflation", v)} />
            <Slider label="Post-retire return" value={s.postRetReturn} min={4} max={12} step={0.5} suffix="%" onChange={(v) => s.set("postRetReturn", v)} tone="terracotta" />
          </div>
        </Card>

        <Card>
          <CardTitle>The verdict</CardTitle>
          <div className="grid gap-3 grid-cols-2">
            <Stat label="Need" value={fmtINR(required)} tone="terracotta" />
            <Stat label="Projected" value={fmtINR(projected)} tone="sage" />
            <Stat label={gap > 0 ? "Shortfall" : "Surplus"} value={fmtINR(Math.abs(gap))} tone={gap > 0 ? "terracotta" : "sage"} />
            <Stat label="Years to FI (25×)" value={yearsToFI != null ? `${yearsToFI}` : "—"} sub={fiAge != null ? `at age ${fiAge}` : "Increase SIP"} tone="sky" />
          </div>

          <div className="mt-4 space-y-2 text-xs">
            <div className="text-ink-soft font-medium mb-1" title="FIRE = Financial Independence, Retire Early. The multiplier shows how many years of expenses your saved amount can cover.">Financial Freedom targets (× yearly expense)</div>

            {[
              ["Lean · 20×", fireLean, "sage"],
              ["Standard · 25×", fireStd, "sky"],
              ["Chubby · 33×", fireChubby, "butter"],
              ["Fat · 50×", fireFat, "terracotta"],
            ].map(([lbl, v, tone]) => (
              <div key={lbl as string} className="flex items-center gap-3">
                <span className="w-28 text-ink-soft">{lbl as string}</span>
                <Bar pct={(projected / (v as number)) * 100} tone={tone as string} />
                <span className="font-mono w-24 text-right tabular-nums">{fmtINR(v as number)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardTitle>Corpus trajectory over 40 years</CardTitle>
        <LineChart points={trajectory} />
        <p className="text-[11px] text-ink-soft mt-2">
          Starts at {fmtINR(totalAssets(s))} today, adds {fmtINR(totalMonthlySip(s))}/mo SIP stepping up{" "}
          {s.sipStepup}%, at blended {bReturn.toFixed(1)}% return.
        </p>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ PLAN · GOALS ═══════════════════════════════ */

function GoalsModule() {
  const s = usePlanner();
  const [name, setName] = useState("");
  const [target, setTarget] = useState(500000);
  const [years, setYears] = useState(3);

  const goalsCalc = s.goals.map((g) => {
    const target = g.targetToday * Math.pow(1 + g.inflation / 100, g.years);
    const needSip = requiredSip(target - g.currentSaved * Math.pow(1 + blendedReturn(s) / 100, g.years), blendedReturn(s), g.years, s.sipStepup);
    return { ...g, futureTarget: target, needSip: Math.max(0, needSip) };
  });

  return (
    <ModuleWrap>
      <ModuleHead emoji="🎯" title="Goals" desc="Fund every dream. Auto-inflated. Auto-SIP." />
      <div className="space-y-3">
        {goalsCalc.map((g) => (
          <Card key={g.id}>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto] items-start">
              <div className="min-w-0">
                <div className="font-display text-xl text-ink truncate">{g.name}</div>
                <div className="text-xs text-ink-soft mt-1">
                  In {g.years} yrs · target {fmtINR(g.futureTarget)} (inflation {g.inflation}%)
                </div>
                <div className="mt-3">
                  <Bar pct={(g.currentSaved / g.futureTarget) * 100} />
                  <div className="flex justify-between text-[11px] text-ink-soft mt-1">
                    <span>Saved {fmtINR(g.currentSaved)}</span>
                    <span>{((g.currentSaved / g.futureTarget) * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-ink-soft">Need SIP</div>
                  <div className="font-mono text-lg text-sage tabular-nums">{fmtINR(g.needSip)}/mo</div>
                </div>
                <button
                  onClick={() => s.removeGoal(g.id)}
                  className="text-[11px] text-terracotta hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </Card>
        ))}

        <Card>
          <CardTitle>Add a new goal</CardTitle>
          <div className="grid gap-3 sm:grid-cols-4">
            <Field label="Name">
              <TextInput value={name} onChange={setName} placeholder="Bali trip" />
            </Field>
            <Field label="Target (today's ₹)">
              <NumInput value={target} onChange={setTarget} step={10000} />
            </Field>
            <Field label="Years">
              <NumInput value={years} onChange={setYears} step={1} />
            </Field>
            <div className="flex items-end">
              <button
                className="w-full bg-sage text-cream text-sm font-semibold py-2.5 rounded-lg hover:bg-ink"
                onClick={() => {
                  if (!name || target <= 0 || years <= 0) return;
                  s.addGoal({ id: uidNew(), name, targetToday: target, years, inflation: 6, currentSaved: 0 });
                  setName("");
                }}
              >
                Add goal
              </button>
            </div>
          </div>
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ PLAN · TAXES ═══════════════════════════════ */

function TaxModule() {
  const s = usePlanner();
  const t = computeTax({
    gross: s.monthlyIncome * 12,
    other: s.otherIncome,
    d80c: s.d80c,
    d80d: s.d80d,
    dccd1b: s.dccd1b,
    dccd2: s.dccd2,
    hraRent: s.hraRent,
    hraBasic: s.hraBasic,
    metro: s.metro,
    fy: s.taxFY,
  });
  const better = t.newR.total <= t.oldR.total ? "new" : "old";

  return (
    <ModuleWrap>
      <ModuleHead emoji="📋" title="Taxes" desc={`Old vs new regime · FY ${s.taxFY} · surcharge, cess, 87A rebate & HRA baked in`} />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono uppercase tracking-widest text-ink-soft">Financial year</span>
        <Chip active={s.taxFY === "2025-26"} onClick={() => s.set("taxFY", "2025-26")}>
          FY 2025-26
        </Chip>
        <Chip active={s.taxFY === "2026-27"} onClick={() => s.set("taxFY", "2026-27")}>
          FY 2026-27
        </Chip>
        <span className="text-[11px] text-ink-soft">
          {s.taxFY === "2026-27"
            ? "Budget 2025 kept the new-regime slabs unchanged for FY 26-27."
            : "Current filing year."}
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardTitle>Income & deductions</CardTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Monthly income">
              <NumInput value={s.monthlyIncome} onChange={(v) => s.set("monthlyIncome", v)} step={5000} prefix="₹" />
            </Field>
            <Field label="Other income (annual)">
              <NumInput value={s.otherIncome} onChange={(v) => s.set("otherIncome", v)} step={10000} prefix="₹" />
            </Field>
            <Field label="80C (max 1.5L)" hint="Old only">
              <NumInput value={s.d80c} onChange={(v) => s.set("d80c", v)} step={10000} prefix="₹" />
            </Field>
            <Field label="80D health (max 75k)" hint="Old only">
              <NumInput value={s.d80d} onChange={(v) => s.set("d80d", v)} step={5000} prefix="₹" />
            </Field>
            <Field label="80CCD(1B) NPS extra (max 50k)" hint="Old only">
              <NumInput value={s.dccd1b} onChange={(v) => s.set("dccd1b", v)} step={5000} prefix="₹" />
            </Field>
            <Field label="80CCD(2) employer NPS" hint="Both regimes">
              <NumInput value={s.dccd2} onChange={(v) => s.set("dccd2", v)} step={5000} prefix="₹" />
            </Field>
            <Field label="Monthly rent paid" hint="Old only · HRA">
              <NumInput value={s.hraRent} onChange={(v) => s.set("hraRent", v)} step={1000} prefix="₹" />
            </Field>
            <Field label="Monthly basic salary" hint="Old only · HRA">
              <NumInput value={s.hraBasic} onChange={(v) => s.set("hraBasic", v)} step={2000} prefix="₹" />
            </Field>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Chip active={s.metro} onClick={() => s.set("metro", true)}>Metro (50%)</Chip>
            <Chip active={!s.metro} onClick={() => s.set("metro", false)}>Non-metro (40%)</Chip>
            {t.oldR.hraExempt ? (
              <span className="text-[11px] text-ink-soft">
                HRA exemption: <span className="tabular-nums font-semibold">{fmtINR(t.oldR.hraExempt)}</span>/yr
              </span>
            ) : null}
          </div>
          <div className="mt-4 flex gap-2">
            <Chip active={s.taxRegime === "new"} onClick={() => s.set("taxRegime", "new")}>
              New regime
            </Chip>
            <Chip active={s.taxRegime === "old"} onClick={() => s.set("taxRegime", "old")}>
              Old regime
            </Chip>
          </div>
        </Card>


        <Card>
          <CardTitle>Verdict</CardTitle>
          <div className="grid gap-3 grid-cols-2 mb-4">
            <div className={`rounded-xl p-4 ${better === "new" ? "bg-sage text-cream" : "bg-cream-2"}`}>
              <div className="text-[10px] uppercase tracking-widest opacity-80">New regime</div>
              <div className="font-display text-2xl tabular-nums mt-1">{fmtINR(t.newR.total)}</div>
              <div className="text-[11px] opacity-80 mt-1">Effective {t.newR.eff.toFixed(1)}%</div>
            </div>
            <div className={`rounded-xl p-4 ${better === "old" ? "bg-sage text-cream" : "bg-cream-2"}`}>
              <div className="text-[10px] uppercase tracking-widest opacity-80">Old regime</div>
              <div className="font-display text-2xl tabular-nums mt-1">{fmtINR(t.oldR.total)}</div>
              <div className="text-[11px] opacity-80 mt-1">Effective {t.oldR.eff.toFixed(1)}%</div>
            </div>
          </div>
          <div className="rounded-xl bg-butter/40 p-3 text-sm">
            <span className="font-semibold">You save {fmtINR(Math.abs(t.newR.total - t.oldR.total))}</span> per year with{" "}
            <span className="font-semibold">{better === "new" ? "New" : "Old"}</span> regime.
          </div>
          <table className="w-full text-xs mt-4">
            <thead>
              <tr className="text-ink-soft text-left">
                <th className="py-1"></th>
                <th className="py-1 text-right">New</th>
                <th className="py-1 text-right">Old</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {(["taxable", "base", "rebate", "sur", "cess"] as const).map((k) => (
                <tr key={k} className="border-t border-line">
                  <td className="py-1.5 text-ink-soft capitalize">{k === "sur" ? "Surcharge" : k}</td>
                  <td className="py-1.5 text-right">{fmtFull(t.newR[k])}</td>
                  <td className="py-1.5 text-right">{fmtFull(t.oldR[k])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ PLAN · CALCULATORS ═══════════════════════════════ */

function CalcSip() {
  const s = usePlanner();
  const [pmt, setPmt] = useState(15000);
  const [r, setR] = useState(12);
  const [y, setY] = useState(20);
  const [step, setStep] = useState(s.sipStepup);
  const fv = sipFV(pmt, r, y, step);
  const invested = pmt * 12 * y * (step === 0 ? 1 : (Math.pow(1 + step / 100, y) - 1) / ((step / 100) * y || 1));
  return (
    <Card>
      <CardTitle>SIP future value</CardTitle>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Monthly ₹"><NumInput value={pmt} onChange={setPmt} step={1000} prefix="₹" /></Field>
        <Field label="Return %"><NumInput value={r} onChange={setR} step={0.5} suffix="%" /></Field>
        <Field label="Years"><NumInput value={y} onChange={setY} step={1} /></Field>
        <Field label="Step-up %"><NumInput value={step} onChange={setStep} step={0.5} suffix="%" /></Field>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Future value" value={fmtINR(fv)} />
        <Stat label="Wealth gained" value={fmtINR(fv - invested)} tone="sage" />
      </div>
    </Card>
  );
}

function CalcGoalSip() {
  const [target, setTarget] = useState(1000000);
  const [r, setR] = useState(12);
  const [y, setY] = useState(5);
  const sip = requiredSip(target, r, y, 0);
  return (
    <Card>
      <CardTitle>How much SIP for a goal</CardTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Target ₹"><NumInput value={target} onChange={setTarget} step={50000} prefix="₹" /></Field>
        <Field label="Return %"><NumInput value={r} onChange={setR} step={0.5} suffix="%" /></Field>
        <Field label="Years"><NumInput value={y} onChange={setY} step={1} /></Field>
      </div>
      <div className="mt-4"><Stat label="Need SIP" value={`${fmtINR(sip)}/mo`} tone="terracotta" /></div>
    </Card>
  );
}

function CalcLump() {
  const [P, setP] = useState(500000);
  const [r, setR] = useState(10);
  const [y, setY] = useState(15);
  const fv = P * Math.pow(1 + r / 100, y);
  return (
    <Card>
      <CardTitle>Lumpsum growth</CardTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Amount"><NumInput value={P} onChange={setP} step={10000} prefix="₹" /></Field>
        <Field label="Return %"><NumInput value={r} onChange={setR} step={0.5} suffix="%" /></Field>
        <Field label="Years"><NumInput value={y} onChange={setY} step={1} /></Field>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Future value" value={fmtINR(fv)} />
        <Stat label="Gain" value={fmtINR(fv - P)} tone="sage" />
      </div>
    </Card>
  );
}

function CalcEmi() {
  const [P, setP] = useState(5000000);
  const [r, setR] = useState(8.5);
  const [y, setY] = useState(20);
  const m = emi(P, r, y);
  const total = m * y * 12;
  return (
    <Card>
      <CardTitle>Home / car loan EMI</CardTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Loan"><NumInput value={P} onChange={setP} step={100000} prefix="₹" /></Field>
        <Field label="Rate %"><NumInput value={r} onChange={setR} step={0.1} suffix="%" /></Field>
        <Field label="Years"><NumInput value={y} onChange={setY} step={1} /></Field>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat label="EMI" value={`${fmtINR(m)}/mo`} tone="terracotta" />
        <Stat label="Total paid" value={fmtINR(total)} />
        <Stat label="Interest" value={fmtINR(total - P)} tone="sage" />
      </div>
    </Card>
  );
}

function CalcPrepay() {
  const [P, setP] = useState(4500000);
  const [r, setR] = useState(8.5);
  const [pay, setPay] = useState(45000);
  const [L, setL] = useState(200000);
  const imp = prepayImpact(P, r, pay, L);
  return (
    <Card>
      <CardTitle>Prepayment impact</CardTitle>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Balance"><NumInput value={P} onChange={setP} step={100000} prefix="₹" /></Field>
        <Field label="Rate %"><NumInput value={r} onChange={setR} step={0.1} suffix="%" /></Field>
        <Field label="EMI"><NumInput value={pay} onChange={setPay} step={1000} prefix="₹" /></Field>
        <Field label="Prepay ₹"><NumInput value={L} onChange={setL} step={10000} prefix="₹" /></Field>
      </div>
      {imp ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <Stat label="Months saved" value={`${imp.monthsSaved}`} sub={`${(imp.monthsSaved / 12).toFixed(1)} years`} tone="sage" />
          <Stat label="Interest saved" value={fmtINR(imp.interestSaved)} tone="butter" />
        </div>
      ) : (
        <p className="mt-4 text-sm text-terracotta">EMI too low to close this loan.</p>
      )}
    </Card>
  );
}

function CalcHra() {
  const [basic, setBasic] = useState(600000);
  const [hra, setHra] = useState(300000);
  const [rent, setRent] = useState(240000);
  const s = usePlanner();
  const out = hraExempt(basic, hra, rent, s.metro);
  return (
    <Card>
      <CardTitle>HRA exemption</CardTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Basic+DA (annual)"><NumInput value={basic} onChange={setBasic} step={10000} prefix="₹" /></Field>
        <Field label="HRA received"><NumInput value={hra} onChange={setHra} step={10000} prefix="₹" /></Field>
        <Field label="Rent paid"><NumInput value={rent} onChange={setRent} step={10000} prefix="₹" /></Field>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <Chip active={s.metro} onClick={() => s.set("metro", true)}>Metro</Chip>
        <Chip active={!s.metro} onClick={() => s.set("metro", false)}>Non-metro</Chip>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Exempt" value={fmtINR(out.exempt)} tone="sage" />
        <Stat label="Taxable" value={fmtINR(out.taxable)} tone="terracotta" />
      </div>
    </Card>
  );
}

function CalcFd() {
  const [P, setP] = useState(200000);
  const [r, setR] = useState(7);
  const [y, setY] = useState(3);
  const [c, setC] = useState(4);
  const m = fdMaturity(P, r, y, c);
  return (
    <Card>
      <CardTitle>FD maturity</CardTitle>
      <div className="grid gap-3 sm:grid-cols-4">
        <Field label="Deposit"><NumInput value={P} onChange={setP} step={10000} prefix="₹" /></Field>
        <Field label="Rate %"><NumInput value={r} onChange={setR} step={0.1} suffix="%" /></Field>
        <Field label="Years"><NumInput value={y} onChange={setY} step={0.5} /></Field>
        <Field label="Comp / yr"><NumInput value={c} onChange={setC} step={1} /></Field>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Maturity" value={fmtINR(m)} />
        <Stat label="Interest" value={fmtINR(m - P)} tone="sage" />
      </div>
    </Card>
  );
}

function CalcSwr() {
  const [C, setC] = useState(15000000);
  const [rate, setRate] = useState(3.5);
  const monthly = swrIncome(C, rate);
  return (
    <Card>
      <CardTitle>Safe withdrawal (SWR)</CardTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Corpus"><NumInput value={C} onChange={setC} step={100000} prefix="₹" /></Field>
        <Field label="Withdrawal %"><NumInput value={rate} onChange={setRate} step={0.25} suffix="%" /></Field>
      </div>
      <div className="mt-4"><Stat label="Monthly income" value={`${fmtINR(monthly)}/mo`} tone="sky" /></div>
    </Card>
  );
}

function CalcInsurance() {
  const s = usePlanner();
  const cover = insuranceCover(s.monthlyIncome * 12, s.liabilities, 15);
  return (
    <Card>
      <CardTitle>Term life cover</CardTitle>
      <p className="text-xs text-ink-soft mb-3">15× annual income + all liabilities.</p>
      <Stat label="Ideal cover" value={fmtINR(cover)} tone="terracotta" />
    </Card>
  );
}

function CalcGratuity() {
  const [basic, setBasic] = useState(60000);
  const [yrs, setYrs] = useState(8);
  const g = gratuity(basic, yrs);
  return (
    <Card>
      <CardTitle>Gratuity</CardTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Monthly basic+DA"><NumInput value={basic} onChange={setBasic} step={5000} prefix="₹" /></Field>
        <Field label="Years of service"><NumInput value={yrs} onChange={setYrs} step={1} /></Field>
      </div>
      <div className="mt-4"><Stat label="Payout" value={fmtINR(g)} sub={yrs < 5 ? "Minimum 5 years required" : ""} /></div>
    </Card>
  );
}

function CalcCapGains() {
  const [lEq, setLEq] = useState(200000);
  const [sEq, setSEq] = useState(50000);
  const [lO, setLO] = useState(0);
  const r = capGains({ ltcgEq: lEq, stcgEq: sEq, ltcgOther: lO });
  return (
    <Card>
      <CardTitle>Capital gains tax</CardTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="LTCG equity"><NumInput value={lEq} onChange={setLEq} step={10000} prefix="₹" /></Field>
        <Field label="STCG equity"><NumInput value={sEq} onChange={setSEq} step={10000} prefix="₹" /></Field>
        <Field label="LTCG other"><NumInput value={lO} onChange={setLO} step={10000} prefix="₹" /></Field>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Stat label="Total tax" value={fmtINR(r.total)} tone="terracotta" />
        <Stat label="Exempt (equity 1.25L)" value={fmtINR(r.exempt)} tone="sage" />
      </div>
    </Card>
  );
}

function CalcRentBuy() {
  const [rent, setRent] = useState(45000);
  const [price, setPrice] = useState(12000000);
  const [down, setDown] = useState(20);
  const [r, setR] = useState(8.5);
  const [y, setY] = useState(20);
  const loan = price * (1 - down / 100);
  const m = emi(loan, r, y);
  const propTax = (price * 0.005) / 12;
  const buyMonthly = m + propTax;
  return (
    <Card>
      <CardTitle>Rent vs Buy</CardTitle>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Rent /mo"><NumInput value={rent} onChange={setRent} step={1000} prefix="₹" /></Field>
        <Field label="Home price"><NumInput value={price} onChange={setPrice} step={100000} prefix="₹" /></Field>
        <Field label="Down %"><NumInput value={down} onChange={setDown} step={5} suffix="%" /></Field>
        <Field label="Rate %"><NumInput value={r} onChange={setR} step={0.1} suffix="%" /></Field>
        <Field label="Loan yrs"><NumInput value={y} onChange={setY} step={1} /></Field>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat label="EMI+maint" value={`${fmtINR(buyMonthly)}/mo`} tone="terracotta" />
        <Stat label="Rent" value={`${fmtINR(rent)}/mo`} tone="sky" />
        <Stat label="Down needed" value={fmtINR(price * down / 100)} />
      </div>
    </Card>
  );
}

function CalculatorsModule() {
  return (
    <ModuleWrap>
      <ModuleHead emoji="🧮" title="Quick calculators" desc="The essentials. All pull from your profile." />
      <div className="grid gap-4 lg:grid-cols-2">
        <CalcSip />
        <CalcLump />
        <CalcEmi />
        <CalcHra />
        <CalcSwr />
      </div>
    </ModuleWrap>
  );
}


/* ═══════════════════════════════ TRACK · MONEY FLOW ═══════════════════════════════ */

function CashflowModule() {
  const s = usePlanner();
  const sav = monthlySavings(s);
  const sipPct = s.monthlyIncome > 0 ? (totalMonthlySip(s) / s.monthlyIncome) * 100 : 0;
  return (
    <ModuleWrap>
      <ModuleHead emoji="💸" title="Money flow" desc="Where every rupee goes each month" />
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardTitle>The knobs</CardTitle>
          <div className="space-y-4">
            <Slider label="Income" value={s.monthlyIncome} min={10000} max={2000000} step={5000} suffix="" onChange={(v) => s.set("monthlyIncome", v)} />
            <Slider label="Expense" value={s.monthlyExpense} min={5000} max={1000000} step={2000} tone="terracotta" onChange={(v) => s.set("monthlyExpense", v)} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Stat label="Savings /mo" value={fmtINR(sav)} tone="sage" sub={`${((sav / Math.max(1, s.monthlyIncome)) * 100).toFixed(0)}%`} />
            <Stat label="SIP running" value={fmtINR(totalMonthlySip(s))} sub={`${sipPct.toFixed(0)}% of income`} tone="sky" />
          </div>
        </Card>
        <Card>
          <CardTitle>Sankey flow</CardTitle>
          <Sankey income={s.monthlyIncome} expense={s.monthlyExpense} savings={sav} />
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ TRACK · SPENDING ═══════════════════════════════ */

const DEFAULT_CATS = [
  { label: "Rent / EMI", pct: 30, color: "#C77A5A" },
  { label: "Food & groceries", pct: 18, color: "#4E7A5F" },
  { label: "Transport", pct: 8, color: "#7FB0BE" },
  { label: "Utilities", pct: 6, color: "#8FBFA0" },
  { label: "Subscriptions", pct: 4, color: "#B58BD9" },
  { label: "Dining & fun", pct: 12, color: "#D89A5C" },
  { label: "Shopping", pct: 10, color: "#E0A868" },
  { label: "Other", pct: 12, color: "#6C7B72" },
];

function SpendingModule() {
  const s = usePlanner();
  const [cats, setCats] = useState(DEFAULT_CATS);
  const donut = cats.map((c) => ({ label: c.label, value: (c.pct / 100) * s.monthlyExpense, color: c.color }));
  return (
    <ModuleWrap>
      <ModuleHead emoji="🧾" title="Spending" desc="Categorise where money leaves" />
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardTitle>Categories (% of expense)</CardTitle>
          <div className="space-y-3">
            {cats.map((c, i) => (
              <div key={c.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: c.color }} />{c.label}</span>
                  <span className="tabular-nums font-mono">{c.pct}% · {fmtINR((c.pct / 100) * s.monthlyExpense)}</span>
                </div>
                <input
                  type="range"
                  className="vybe"
                  min={0}
                  max={60}
                  value={c.pct}
                  onChange={(e) => {
                    const nw = [...cats];
                    nw[i] = { ...c, pct: num(e.target.value) };
                    setCats(nw);
                  }}
                />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardTitle>Where it goes</CardTitle>
          <Donut data={donut} />
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ TRACK · PORTFOLIO ═══════════════════════════════ */

function PortfolioModule() {
  const s = usePlanner();
  const donut = s.assets
    .filter((a) => a.value > 0)
    .map((a) => ({ label: a.label, value: a.value, color: a.color }));
  const total = totalAssets(s);
  const blended = blendedReturn(s);

  return (
    <ModuleWrap>
      <ModuleHead emoji="📊" title="Portfolio" desc="Every asset class, one live surface. Feeds every planner." />
      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr] mb-4">
        <Card>
          <CardTitle>Allocation</CardTitle>
          <Donut data={donut} />
        </Card>
        <Card>
          <CardTitle>Summary</CardTitle>
          <div className="grid gap-3 grid-cols-2">
            <Stat label="Total assets" value={fmtINR(total)} />
            <Stat label="Monthly SIP" value={fmtINR(totalMonthlySip(s))} tone="sky" />
            <Stat label="Blended return" value={`${blended.toFixed(1)}%`} tone="butter" />
            <Stat label="Liabilities" value={fmtINR(s.liabilities)} tone="terracotta" />
          </div>
          <div className="mt-4">
            <Field label="Total liabilities">
              <NumInput value={s.liabilities} onChange={(v) => s.set("liabilities", v)} step={10000} prefix="₹" />
            </Field>
          </div>
        </Card>
      </div>

      <Card>
        <CardTitle>Every asset class — edit anything</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="text-ink-soft text-[11px] uppercase tracking-widest text-left">
                <th className="py-2">Asset</th>
                <th className="py-2 text-right">Current ₹</th>
                <th className="py-2 text-right">Monthly SIP ₹</th>
                <th className="py-2 text-right">Expected %</th>
                <th className="py-2 text-right">Weight</th>
              </tr>
            </thead>
            <tbody>
              {s.assets.map((a) => (
                <AssetRow key={a.id} a={a} total={total} />
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-ink-soft mt-3">
          These numbers power Retirement, Goals, Projections, Health check — everywhere.
        </p>
      </Card>
    </ModuleWrap>
  );
}

function AssetRow({ a, total }: { a: AssetClass; total: number }) {
  const s = usePlanner();
  const wt = total > 0 ? (a.value / total) * 100 : 0;
  return (
    <tr className="border-t border-line/70 align-middle">
      <td className="py-2.5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: a.color }} />
          <span className="text-lg">{a.emoji}</span>
          <span className="truncate">{a.label}</span>
        </div>
      </td>
      <td className="py-2.5">
        <NumInput value={a.value} onChange={(v) => s.updateAsset(a.id, { value: v })} step={10000} className="max-w-[140px] ml-auto" />
      </td>
      <td className="py-2.5">
        <NumInput value={a.monthlySip} onChange={(v) => s.updateAsset(a.id, { monthlySip: v })} step={1000} className="max-w-[130px] ml-auto" />
      </td>
      <td className="py-2.5">
        <NumInput value={a.expectedReturn} onChange={(v) => s.updateAsset(a.id, { expectedReturn: v })} step={0.5} suffix="%" className="max-w-[100px] ml-auto" />
      </td>
      <td className="py-2.5 text-right tabular-nums font-mono">{wt.toFixed(1)}%</td>
    </tr>
  );
}

/* ═══════════════════════════════ TRACK · STOCKS ═══════════════════════════════ */

function StocksModule() {
  const s = usePlanner();
  const [t, setT] = useState("");
  const [qty, setQty] = useState(0);
  const [avg, setAvg] = useState(0);
  const [ltp, setLtp] = useState(0);
  const invested = s.stocks.reduce((sum, x) => sum + x.qty * x.avgCost, 0);
  const value = s.stocks.reduce((sum, x) => sum + x.qty * x.ltp, 0);
  const pnl = value - invested;
  return (
    <ModuleWrap>
      <ModuleHead emoji="📈" title="Stocks" desc="Your equity picks — profit, loss, weight" />
      <div className="grid gap-3 sm:grid-cols-3 mb-4">
        <Stat label="Invested" value={fmtINR(invested)} />
        <Stat label="Current value" value={fmtINR(value)} tone="sky" />
        <Stat label={pnl >= 0 ? "Unrealised gain" : "Unrealised loss"} value={fmtINR(pnl)} tone={pnl >= 0 ? "sage" : "terracotta"} />
      </div>
      <Card>
        <CardTitle>Holdings</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="text-ink-soft text-[11px] uppercase tracking-widest text-left">
                <th className="py-2">Ticker</th>
                <th className="py-2 text-right">Qty</th>
                <th className="py-2 text-right">Avg cost</th>
                <th className="py-2 text-right">LTP</th>
                <th className="py-2 text-right">P&L</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {s.stocks.map((x) => {
                const p = x.qty * (x.ltp - x.avgCost);
                return (
                  <tr key={x.id} className="border-t border-line/70">
                    <td className="py-2 font-mono">{x.ticker}</td>
                    <td className="py-2 text-right tabular-nums">{x.qty}</td>
                    <td className="py-2 text-right tabular-nums">₹{x.avgCost}</td>
                    <td className="py-2 text-right tabular-nums">₹{x.ltp}</td>
                    <td className={`py-2 text-right tabular-nums ${p >= 0 ? "text-sage" : "text-terracotta"}`}>{fmtINR(p)}</td>
                    <td className="py-2 text-right">
                      <button onClick={() => s.removeStock(x.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="grid gap-3 sm:grid-cols-5 mt-4">
          <Field label="Ticker"><TextInput value={t} onChange={setT} placeholder="INFY" /></Field>
          <Field label="Qty"><NumInput value={qty} onChange={setQty} step={1} /></Field>
          <Field label="Avg cost"><NumInput value={avg} onChange={setAvg} step={10} prefix="₹" /></Field>
          <Field label="LTP"><NumInput value={ltp} onChange={setLtp} step={10} prefix="₹" /></Field>
          <div className="flex items-end">
            <button
              className="w-full bg-sage text-cream text-sm font-semibold py-2.5 rounded-lg"
              onClick={() => {
                if (!t) return;
                s.addStock({ id: uidNew(), ticker: t.toUpperCase(), qty, avgCost: avg, ltp });
                setT(""); setQty(0); setAvg(0); setLtp(0);
              }}
            >Add</button>
          </div>
        </div>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ TRACK · BANKING ═══════════════════════════════ */

function BankingModule() {
  const s = usePlanner();
  const [n, setN] = useState("");
  const [type, setType] = useState<"Savings" | "FD" | "RD">("Savings");
  const [bal, setBal] = useState(0);
  const [r, setR] = useState(4);
  const totalBal = s.banks.reduce((sum, b) => sum + b.balance, 0);
  return (
    <ModuleWrap>
      <ModuleHead emoji="🏦" title="Banking" desc="Accounts & deposits in one place" />
      <div className="mb-4">
        <Stat label="Total balance" value={fmtINR(totalBal)} />
      </div>
      <Card>
        <CardTitle>Accounts</CardTitle>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-ink-soft text-[11px] uppercase tracking-widest text-left">
              <th className="py-2">Name</th>
              <th className="py-2">Type</th>
              <th className="py-2 text-right">Balance</th>
              <th className="py-2 text-right">Rate %</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {s.banks.map((b) => (
              <tr key={b.id} className="border-t border-line/70">
                <td className="py-2">{b.name}</td>
                <td className="py-2"><span className="text-[10px] uppercase tracking-widest bg-cream-2 px-2 py-0.5 rounded-full">{b.type}</span></td>
                <td className="py-2 text-right tabular-nums">{fmtINR(b.balance)}</td>
                <td className="py-2 text-right tabular-nums">{b.rate}%</td>
                <td className="py-2 text-right">
                  <button onClick={() => s.removeBank(b.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid gap-3 sm:grid-cols-5 mt-4">
          <Field label="Name"><TextInput value={n} onChange={setN} placeholder="Axis Salary" /></Field>
          <Field label="Type">
            <select value={type} onChange={(e) => setType(e.target.value as "Savings" | "FD" | "RD")} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm">
              <option>Savings</option><option>FD</option><option>RD</option>
            </select>
          </Field>
          <Field label="Balance"><NumInput value={bal} onChange={setBal} step={10000} prefix="₹" /></Field>
          <Field label="Rate %"><NumInput value={r} onChange={setR} step={0.1} suffix="%" /></Field>
          <div className="flex items-end">
            <button className="w-full bg-sage text-cream text-sm font-semibold py-2.5 rounded-lg" onClick={() => {
              if (!n) return;
              s.addBank({ id: uidNew(), name: n, type, balance: bal, rate: r });
              setN(""); setBal(0);
            }}>Add</button>
          </div>
        </div>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ TRACK · CARDS ═══════════════════════════════ */

function CardsModule() {
  const s = usePlanner();
  const [n, setN] = useState("");
  const [nw, setNw] = useState("Visa");
  const [sp, setSp] = useState(0);
  const [wt, setWt] = useState(0);
  const [pts, setPts] = useState(0);
  const [ppp, setPpp] = useState(25);
  return (
    <ModuleWrap>
      <ModuleHead emoji="💳" title="Cards" desc="Rewards, waiver progress, bill days" />
      <div className="grid gap-3 md:grid-cols-2">
        {s.cards.map((c) => {
          const pct = c.waiverTarget > 0 ? Math.min(100, (c.spendYTD / c.waiverTarget) * 100) : 0;
          const rewardsValue = (c.points * c.paisePerPoint) / 100;
          return (
            <Card key={c.id}>
              <div className="flex items-start gap-3">
                <div className="w-14 h-9 rounded-md bg-gradient-to-br from-ink to-sage shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-display text-xl truncate">{c.name}</div>
                  <div className="text-[11px] text-ink-soft">{c.network} · Bill on {c.billDay}</div>
                </div>
                <button onClick={() => s.removeCard(c.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-ink-soft">Fee waiver progress</span>
                  <span className="font-mono">{fmtINR(c.spendYTD)} / {fmtINR(c.waiverTarget)}</span>
                </div>
                <Bar pct={pct} tone={pct >= 100 ? "sage" : "butter"} />
                <div className="text-[10px] text-ink-soft mt-1">{pct.toFixed(0)}%</div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <Stat label="Points" value={c.points.toLocaleString("en-IN")} tone="sky" />
                <Stat label="Value" value={fmtINR(rewardsValue)} tone="butter" sub={`${c.paisePerPoint} paise/pt`} />
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="mt-4">
        <CardTitle>Add a card</CardTitle>
        <div className="grid gap-3 sm:grid-cols-6">
          <Field label="Name"><TextInput value={n} onChange={setN} placeholder="Amex Gold" /></Field>
          <Field label="Network">
            <select value={nw} onChange={(e) => setNw(e.target.value)} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm">
              <option>Visa</option><option>MasterCard</option><option>Amex</option><option>RuPay</option>
            </select>
          </Field>
          <Field label="Spend YTD"><NumInput value={sp} onChange={setSp} step={10000} prefix="₹" /></Field>
          <Field label="Waiver target"><NumInput value={wt} onChange={setWt} step={50000} prefix="₹" /></Field>
          <Field label="Points"><NumInput value={pts} onChange={setPts} step={100} /></Field>
          <div className="flex items-end gap-2">
            <NumInput value={ppp} onChange={setPpp} step={5} suffix="p" />
            <button className="bg-sage text-cream text-sm font-semibold px-4 py-2.5 rounded-lg" onClick={() => {
              if (!n) return;
              s.addCard({ id: uidNew(), name: n, network: nw, spendYTD: sp, waiverTarget: wt, points: pts, paisePerPoint: ppp, billDay: 5 });
              setN(""); setSp(0); setWt(0); setPts(0);
            }}>Add</button>
          </div>
        </div>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ DISCOVER · HEALTH CHECK ═══════════════════════════════ */

function HealthModule() {
  const s = usePlanner();
  const sav = monthlySavings(s);
  const savRate = s.monthlyIncome > 0 ? (sav / s.monthlyIncome) * 100 : 0;
  const cash = s.assets.find((a) => a.id === "cash")!.value;
  const runway = s.monthlyExpense > 0 ? cash / s.monthlyExpense : 0;
  const debtToNW = netWorth(s) > 0 ? (s.liabilities / netWorth(s)) * 100 : 0;

  const checks = [
    { label: "Savings rate", value: `${savRate.toFixed(0)}%`, target: "≥ 30%", ok: savRate >= 30, hint: "Save at least 30% of income" },
    { label: "Emergency fund", value: `${runway.toFixed(1)} mo`, target: "≥ 6 mo", ok: runway >= 6, hint: "Cash to cover 6 months of expenses" },
    { label: "Debt / Net worth", value: `${debtToNW.toFixed(0)}%`, target: "≤ 30%", ok: debtToNW <= 30, hint: "Keep leverage low" },
    { label: "Asset classes used", value: `${s.assets.filter((a) => a.value > 0).length}`, target: "≥ 4", ok: s.assets.filter((a) => a.value > 0).length >= 4, hint: "Diversify across asset classes" },
    { label: "SIP set up", value: fmtINR(totalMonthlySip(s)), target: `≥ ${fmtINR(s.monthlyIncome * 0.2)}`, ok: totalMonthlySip(s) >= s.monthlyIncome * 0.2, hint: "SIP at least 20% of income" },
    { label: "Life cover", value: "Auto", target: "15× income", ok: true, hint: "Buy pure term insurance" },
  ];
  const okCount = checks.filter((c) => c.ok).length;
  return (
    <ModuleWrap>
      <ModuleHead emoji="❤️" title="Health check" desc="Six vitals of a healthy money life" />
      <div className="mb-4">
        <Card>
          <div className="flex items-center gap-4">
            <div className="text-5xl font-display text-sage tabular-nums">{Math.round((okCount / checks.length) * 100)}</div>
            <div className="flex-1">
              <div className="text-sm">{okCount} of {checks.length} vitals in the green</div>
              <Bar pct={(okCount / checks.length) * 100} tone="sage" />
            </div>
          </div>
        </Card>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {checks.map((c) => (
          <Card key={c.label} className={c.ok ? "" : "ring-terracotta/40"}>
            <div className="flex items-start gap-3">
              <div className={`text-2xl ${c.ok ? "text-sage" : "text-terracotta"}`}>{c.ok ? "✓" : "!"}</div>
              <div className="flex-1 min-w-0">
                <div className="font-medium">{c.label}</div>
                <div className="text-[11px] text-ink-soft">{c.hint}</div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-mono text-lg tabular-nums">{c.value}</div>
                <div className="text-[10px] text-ink-soft">target {c.target}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ DISCOVER · MF INSIGHTS ═══════════════════════════════ */

function CasImportCard() {
  const s = usePlanner();
  const [tab, setTab] = useState<"cas" | "mfc" | "csv">("cas");
  const [password, setPassword] = useState("");
  const [csv, setCsv] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<ParsedHolding[]>([]);
  const [replace, setReplace] = useState(false);

  async function onFile(file: File) {
    setError(null);
    setBusy(true);
    try {
      const rows = await parseCasFile(file, password || undefined);
      if (rows.length === 0) setError("Couldn't find any fund rows. Make sure this is a CAMS/KFintech CAS PDF and the password is correct.");
      setPreview(rows);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (/password/i.test(msg)) setError("PDF is password-protected. Enter your PAN (uppercase) or CAS password above and try again.");
      else setError("Could not parse this PDF. It may be scanned or in an unusual format.");
    } finally {
      setBusy(false);
    }
  }

  function importCsv() {
    setError(null);
    const rows = parseHoldingsCsv(csv);
    if (rows.length === 0) setError("CSV must have rows like: Name, Category, Value, Direct/Regular");
    setPreview(rows);
  }

  function commit() {
    if (replace) {
      s.mfHoldings.forEach((m) => s.removeMF(m.id));
    }
    preview.forEach((h) => {
      s.addMF({ id: uidNew(), name: h.name, category: h.category, value: h.value, isDirect: h.isDirect, extraER: h.extraER });
    });
    setPreview([]);
    setCsv("");
    setPassword("");
  }

  const total = preview.reduce((a, x) => a + x.value, 0);

  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <CardTitle>Import holdings</CardTitle>
          <p className="text-[11px] text-ink-soft mt-0.5">CAS PDF · MF Central · CSV — parsed in your browser. Nothing uploaded.</p>
        </div>
        <div className="flex gap-1 text-[11px]">
          {(["cas", "mfc", "csv"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-2.5 py-1.5 rounded-lg font-medium ${tab === t ? "bg-sage text-cream" : "bg-cream ring-1 ring-line/70 text-ink-soft"}`}
            >
              {t === "cas" ? "CAS PDF" : t === "mfc" ? "MF Central" : "CSV"}
            </button>
          ))}
        </div>
      </div>

      {tab === "cas" && (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_1fr]">
            <Field label="PDF password (PAN in UPPERCASE)">
              <TextInput value={password} onChange={setPassword} placeholder="ABCDE1234F" />
            </Field>
            <Field label="CAS PDF">
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
                className="w-full text-xs file:mr-2 file:rounded-lg file:border-0 file:bg-sage file:text-cream file:font-semibold file:px-3 file:py-2 file:text-xs"
              />
            </Field>
          </div>
          <p className="text-[11px] text-ink-soft">
            Get a free CAS from <a className="underline" href="https://www.camsonline.com/Investors/Statements/Consolidated-Account-Statement" target="_blank" rel="noreferrer">CAMS</a> or <a className="underline" href="https://mailback.kfintech.com/" target="_blank" rel="noreferrer">KFintech</a>. Choose <em>Detailed</em> statement in PDF format.
          </p>
        </div>
      )}

      {tab === "mfc" && (
        <div className="grid gap-3 sm:grid-cols-[auto_1fr] items-center">
          <img
            alt="MF Central"
            className="rounded-lg ring-1 ring-line/70 bg-cream p-2"
            width={128}
            height={128}
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent("https://www.mfcentral.com/investors/signin")}`}
          />
          <div className="text-sm space-y-2 text-ink-soft">
            <p><strong className="text-ink">MF Central</strong> is the joint portal by CAMS + KFintech. Scan the QR on your phone, sign in with your PAN, and download the <em>CAS</em>.</p>
            <p>Then come back here and drop the PDF in the <button onClick={() => setTab("cas")} className="underline text-sage font-medium">CAS PDF</button> tab. All parsing happens in-browser.</p>
          </div>
        </div>
      )}

      {tab === "csv" && (
        <div className="space-y-2">
          <textarea
            value={csv}
            onChange={(e) => setCsv(e.target.value)}
            rows={6}
            placeholder={"Name, Category, Value, Plan\nParag Parikh Flexi Cap, Flexi, 220000, Direct\nSBI Small Cap, Small Cap, 90000, Regular"}
            className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2 text-xs font-mono"
          />
          <button onClick={importCsv} className="bg-ink text-cream text-xs font-semibold px-3 py-2 rounded-lg">Parse CSV</button>
        </div>
      )}

      {busy && <p className="text-xs text-ink-soft mt-3">Parsing PDF locally…</p>}
      {error && <p className="text-xs text-terracotta mt-3">{error}</p>}

      {preview.length > 0 && (
        <div className="mt-4 rounded-lg ring-1 ring-line/70 bg-cream/60 p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-semibold text-ink">Preview · {preview.length} funds · {fmtINR(total)}</div>
            <label className="text-[11px] flex items-center gap-1.5 text-ink-soft">
              <input type="checkbox" checked={replace} onChange={(e) => setReplace(e.target.checked)} />
              Replace existing
            </label>
          </div>
          <div className="max-h-48 overflow-auto text-xs space-y-1">
            {preview.map((h, i) => (
              <div key={i} className="grid grid-cols-[1fr_auto_auto] gap-2 py-1 border-t border-line/50">
                <span className="truncate">{h.name}</span>
                <span className="text-ink-soft">{h.category}{h.isDirect ? " · D" : " · R"}</span>
                <span className="tabular-nums text-right">{fmtINR(h.value)}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={commit} className="bg-sage text-cream text-xs font-semibold px-3 py-2 rounded-lg">Add to portfolio</button>
            <button onClick={() => setPreview([])} className="bg-cream ring-1 ring-line/70 text-xs font-medium px-3 py-2 rounded-lg">Cancel</button>
          </div>
        </div>
      )}
    </Card>
  );
}

function MfInsightsModule() {
  const s = usePlanner();
  const [nm, setNm] = useState("");
  const [cat, setCat] = useState<"Large Cap" | "Mid Cap" | "Small Cap" | "Flexi" | "Debt" | "Hybrid" | "Intl" | "ELSS">("Flexi");
  const [val, setVal] = useState(0);
  const [dir, setDir] = useState(true);
  const [er, setEr] = useState(0);

  const byCat: Record<string, number> = {};
  s.mfHoldings.forEach((m) => { byCat[m.category] = (byCat[m.category] || 0) + m.value; });
  const total = s.mfHoldings.reduce((sum, m) => sum + m.value, 0);
  const catData = Object.entries(byCat).map(([label, value], i) => ({
    label, value, color: ["#4E7A5F", "#C77A5A", "#7FB0BE", "#D89A5C", "#B58BD9", "#8FBFA0", "#E0A868", "#6C7B72"][i % 8],
  }));

  const regulars = s.mfHoldings.filter((m) => !m.isDirect);
  const regularDrag10yr = regulars.reduce((sum, m) => {
    const gross = 12;
    return sum + (m.value * Math.pow(1 + gross / 100, 10) - m.value * Math.pow(1 + (gross - m.extraER) / 100, 10));
  }, 0);

  return (
    <ModuleWrap>
      <ModuleHead emoji="💡" title="MF Insights" desc="Category concentration + direct-vs-regular drag" />
      <div className="grid gap-4 lg:grid-cols-2 mb-4">
        <Card>
          <CardTitle>By category</CardTitle>
          <Donut data={catData} />
        </Card>
        <Card>
          <CardTitle>Regular plan drag (10 yr)</CardTitle>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Regular corpus" value={fmtINR(regulars.reduce((s, m) => s + m.value, 0))} />
            <Stat label="Cost of regular" value={fmtINR(regularDrag10yr)} tone="terracotta" sub="Switch to Direct" />
          </div>
        </Card>
      </div>
      <div className="mb-4"><CasImportCard /></div>
      <Card>
        <CardTitle>Holdings</CardTitle>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-ink-soft text-[11px] uppercase tracking-widest text-left">
              <th className="py-2">Fund</th>
              <th className="py-2">Category</th>
              <th className="py-2 text-right">Value</th>
              <th className="py-2 text-right">Weight</th>
              <th className="py-2">Plan</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {s.mfHoldings.map((m) => (
              <tr key={m.id} className="border-t border-line/70">
                <td className="py-2">{m.name}</td>
                <td className="py-2 text-[11px]">{m.category}</td>
                <td className="py-2 text-right tabular-nums">{fmtINR(m.value)}</td>
                <td className="py-2 text-right tabular-nums">{total > 0 ? ((m.value / total) * 100).toFixed(1) : "0"}%</td>
                <td className="py-2 text-[11px]">{m.isDirect ? <span className="text-sage">Direct</span> : <span className="text-terracotta">Regular +{m.extraER}%</span>}</td>
                <td className="py-2 text-right"><button onClick={() => s.removeMF(m.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="grid gap-3 sm:grid-cols-6 mt-4">
          <Field label="Fund name"><TextInput value={nm} onChange={setNm} /></Field>
          <Field label="Category">
            <select value={cat} onChange={(e) => setCat(e.target.value as typeof cat)} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm">
              {["Large Cap", "Mid Cap", "Small Cap", "Flexi", "Debt", "Hybrid", "Intl", "ELSS"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Value"><NumInput value={val} onChange={setVal} step={10000} prefix="₹" /></Field>
          <Field label="Plan">
            <select value={dir ? "D" : "R"} onChange={(e) => setDir(e.target.value === "D")} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm">
              <option value="D">Direct</option><option value="R">Regular</option>
            </select>
          </Field>
          <Field label="Extra ER %"><NumInput value={er} onChange={setEr} step={0.1} suffix="%" /></Field>
          <div className="flex items-end">
            <button className="w-full bg-sage text-cream text-sm font-semibold py-2.5 rounded-lg" onClick={() => {
              if (!nm) return;
              s.addMF({ id: uidNew(), name: nm, category: cat, value: val, isDirect: dir, extraER: dir ? 0 : er });
              setNm(""); setVal(0);
            }}>Add</button>
          </div>
        </div>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ DISCOVER · PROJECTIONS ═══════════════════════════════ */

function ProjectionsModule() {
  const s = usePlanner();
  const [horizon, setHorizon] = useState(30);
  const [delta, setDelta] = useState(0);
  const bReturn = blendedReturn(s);
  const points = useMemo(() => {
    const out: number[] = [];
    for (let y = 0; y <= horizon; y++) {
      out.push(corpusAtAge(totalAssets(s), totalMonthlySip(s), s.sipStepup, bReturn + delta, y) - s.liabilities);
    }
    return out;
  }, [s, bReturn, horizon, delta]);
  const endVal = points[points.length - 1];
  return (
    <ModuleWrap>
      <ModuleHead emoji="🔮" title="Projections" desc="Long-range net-worth arc, with stress dial" />
      <div className="grid gap-4 lg:grid-cols-[1fr_2fr]">
        <Card>
          <CardTitle>Knobs</CardTitle>
          <div className="space-y-4">
            <Slider label="Horizon" value={horizon} min={5} max={50} step={1} suffix=" yrs" onChange={setHorizon} />
            <Slider label="Return stress" value={delta} min={-8} max={4} step={0.5} suffix="%" tone="terracotta" onChange={setDelta} />
          </div>
          <div className="mt-4 grid gap-3">
            <Stat label="Blended base return" value={`${bReturn.toFixed(1)}%`} />
            <Stat label={`Net worth in ${horizon} yrs`} value={fmtINR(endVal)} tone={delta >= 0 ? "sage" : "terracotta"} />
          </div>
        </Card>
        <Card>
          <LineChart points={points} tone={delta >= 0 ? "sage" : "terracotta"} />
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ DISCOVER · XIRR ═══════════════════════════════ */

function XirrModule() {
  const s = usePlanner();
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [amt, setAmt] = useState(0);
  const r = xirr(s.xirrFlows);
  return (
    <ModuleWrap>
      <ModuleHead emoji="🎯" title="True returns (XIRR)" desc="Cash-in as negative, cash-out (or current value) as positive" />
      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <Card>
          <CardTitle>Cashflows</CardTitle>
          <div className="space-y-2 max-h-56 overflow-auto">
            {s.xirrFlows.map((f) => (
              <div key={f.id} className="flex items-center gap-3 text-sm">
                <span className="font-mono text-xs w-24">{f.date}</span>
                <span className={`font-mono tabular-nums flex-1 ${f.amount < 0 ? "text-terracotta" : "text-sage"}`}>{fmtFull(f.amount)}</span>
                <button onClick={() => s.removeXirrFlow(f.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button>
              </div>
            ))}
          </div>
          <div className="grid gap-2 grid-cols-3 mt-3">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2 text-sm" />
            <NumInput value={amt} onChange={setAmt} step={10000} prefix="₹" />
            <button className="bg-sage text-cream text-sm font-semibold rounded-lg" onClick={() => {
              if (!date || amt === 0) return;
              s.addXirrFlow({ id: uidNew(), date, amount: amt });
              setAmt(0);
            }}>Add flow</button>
          </div>
          <p className="text-[11px] text-ink-soft mt-2">Tip: investments negative, redemptions or current value positive.</p>
        </Card>
        <Card>
          <CardTitle>Annualised return</CardTitle>
          {r != null ? (
            <div className="text-center py-6">
              <div className="font-display text-6xl tabular-nums text-sage">{r.toFixed(2)}%</div>
              <div className="text-xs text-ink-soft mt-2">across {s.xirrFlows.length} cashflows</div>
            </div>
          ) : (
            <p className="text-sm text-terracotta">Need at least one negative + one positive flow to compute XIRR.</p>
          )}
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ DISCOVER · WRAPPED ═══════════════════════════════ */

function WrappedModule() {
  const s = usePlanner();
  const sav = monthlySavings(s);
  const yearSav = sav * 12;
  const bReturn = blendedReturn(s);
  const fv30 = corpusAtAge(0, sav, s.sipStepup, bReturn, 30);
  return (
    <ModuleWrap>
      <ModuleHead emoji="✨" title="Wrapped" desc="Your month, remixed" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">This month you saved</div>
          <div className="font-display text-4xl mt-2 text-sage tabular-nums">{fmtINR(sav)}</div>
          <div className="text-xs text-ink-soft mt-1">{s.monthlyIncome > 0 ? `${((sav / s.monthlyIncome) * 100).toFixed(0)}% rate` : ""}</div>
        </Card>
        <Card>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">This year you'll save</div>
          <div className="font-display text-4xl mt-2 text-terracotta tabular-nums">{fmtINR(yearSav)}</div>
          <div className="text-xs text-ink-soft mt-1">at current pace</div>
        </Card>
        <Card>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Streak</div>
          <div className="font-display text-4xl mt-2 tabular-nums">🔥 {s.streak}</div>
          <div className="text-xs text-ink-soft mt-1">days on track</div>
        </Card>
        <Card>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">In 30 years, this becomes</div>
          <div className="font-display text-3xl mt-2 text-sage tabular-nums">{fmtINR(fv30)}</div>
          <div className="text-xs text-ink-soft mt-1">at {bReturn.toFixed(1)}% blended</div>
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ MORE · DOCUMENTS ═══════════════════════════════ */

function DocumentsModule() {
  const s = usePlanner();
  const [n, setN] = useState("");
  const [k, setK] = useState("ID");
  const [e, setE] = useState("");
  const [nt, setNt] = useState("");
  const today = new Date().toISOString().slice(0, 10);
  const alerts = s.documents.filter((d) => d.expiry && d.expiry < new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10));
  return (
    <ModuleWrap>
      <ModuleHead emoji="📁" title="Documents" desc="Important papers + expiry alerts" />
      {alerts.length > 0 && (
        <div className="mb-3 rounded-xl bg-terracotta/10 border-l-4 border-terracotta p-3 text-sm">
          <span className="font-semibold">⚠ {alerts.length}</span> document(s) expiring in 90 days
        </div>
      )}
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-ink-soft text-[11px] uppercase tracking-widest text-left">
              <th className="py-2">Name</th>
              <th className="py-2">Kind</th>
              <th className="py-2">Expiry</th>
              <th className="py-2">Notes</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {s.documents.map((d) => {
              const soon = d.expiry && d.expiry < new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10);
              return (
                <tr key={d.id} className="border-t border-line/70">
                  <td className="py-2">{d.name}</td>
                  <td className="py-2 text-[11px]">{d.kind}</td>
                  <td className={`py-2 font-mono text-xs ${soon ? "text-terracotta" : ""}`}>{d.expiry || "—"}</td>
                  <td className="py-2 text-[11px] text-ink-soft">{d.notes}</td>
                  <td className="py-2 text-right"><button onClick={() => s.removeDoc(d.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="grid gap-3 sm:grid-cols-5 mt-4">
          <Field label="Name"><TextInput value={n} onChange={setN} /></Field>
          <Field label="Kind">
            <select value={k} onChange={(ev) => setK(ev.target.value)} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm">
              <option>ID</option><option>Insurance</option><option>Investment</option><option>Property</option><option>Other</option>
            </select>
          </Field>
          <Field label="Expiry"><input type="date" min={today} value={e} onChange={(ev) => setE(ev.target.value)} className="w-full rounded-lg bg-cream ring-1 ring-line/70 px-3 py-2.5 text-sm" /></Field>
          <Field label="Notes"><TextInput value={nt} onChange={setNt} /></Field>
          <div className="flex items-end">
            <button className="w-full bg-sage text-cream text-sm font-semibold py-2.5 rounded-lg" onClick={() => {
              if (!n) return;
              s.addDoc({ id: uidNew(), name: n, kind: k, expiry: e, notes: nt });
              setN(""); setE(""); setNt("");
            }}>Add</button>
          </div>
        </div>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ MORE · LIFE EVENTS ═══════════════════════════════ */

function LifeModule() {
  const s = usePlanner();
  const [w, setW] = useState("");
  const [l, setL] = useState("");
  const [c, setC] = useState(0);
  return (
    <ModuleWrap>
      <ModuleHead emoji="🌟" title="Life events" desc="Big-ticket moments planned and priced" />
      <Card>
        <ul className="space-y-3">
          {s.lifeEvents.map((e) => (
            <li key={e.id} className="flex items-center gap-3">
              <div className="w-14 text-center font-mono text-xs text-ink-soft">{e.when}</div>
              <div className="flex-1 font-display text-lg">{e.label}</div>
              <div className="font-mono tabular-nums text-terracotta">{fmtINR(e.cost)}</div>
              <button onClick={() => s.removeLifeEvent(e.id)} aria-label="Remove" className="text-terracotta text-xs">✕</button>
            </li>
          ))}
        </ul>
        <div className="grid gap-3 sm:grid-cols-4 mt-4">
          <Field label="When (YYYY-MM)"><TextInput value={w} onChange={setW} placeholder="2029-06" /></Field>
          <Field label="Event"><TextInput value={l} onChange={setL} placeholder="First home" /></Field>
          <Field label="Cost today"><NumInput value={c} onChange={setC} step={100000} prefix="₹" /></Field>
          <div className="flex items-end">
            <button className="w-full bg-sage text-cream text-sm font-semibold py-2.5 rounded-lg" onClick={() => {
              if (!l) return;
              s.addLifeEvent({ id: uidNew(), when: w, label: l, cost: c });
              setW(""); setL(""); setC(0);
            }}>Add</button>
          </div>
        </div>
      </Card>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ MORE · SETTINGS ═══════════════════════════════ */

function SettingsModule() {
  const s = usePlanner();
  const [msg, setMsg] = useState("");
  const download = () => {
    const blob = new Blob([s.exportJson()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `vybe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setMsg("Backup downloaded ✓");
    setTimeout(() => setMsg(""), 2000);
  };
  const upload = (f: File) => {
    const r = new FileReader();
    r.onload = () => {
      const ok = s.importJson(String(r.result));
      setMsg(ok ? "Restored ✓" : "Could not read file");
      setTimeout(() => setMsg(""), 2500);
    };
    r.readAsText(f);
  };
  return (
    <ModuleWrap>
      <ModuleHead emoji="⚙️" title="Settings" desc="Backup, restore, reset. Everything on-device." />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardTitle>Profile</CardTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Your name"><TextInput value={s.name} onChange={(v) => s.set("name", v)} /></Field>
            <Field label="Age"><NumInput value={s.age} onChange={(v) => s.set("age", v)} step={1} /></Field>
            <Field label="SIP step-up %"><NumInput value={s.sipStepup} onChange={(v) => s.set("sipStepup", v)} step={0.5} suffix="%" /></Field>
            <Field label="Inflation %"><NumInput value={s.inflation} onChange={(v) => s.set("inflation", v)} step={0.5} suffix="%" /></Field>
          </div>
        </Card>
        <Card>
          <CardTitle>Backup & restore</CardTitle>
          <div className="flex flex-wrap gap-2">
            <button onClick={download} className="bg-sage text-cream text-sm font-semibold px-4 py-2.5 rounded-lg">Download JSON</button>
            <label className="bg-cream-2 text-ink text-sm font-medium px-4 py-2.5 rounded-lg cursor-pointer ring-1 ring-line">
              Restore from file
              <input type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            </label>
            <button onClick={() => { if (confirm("Reset everything?")) s.resetAll(); }} className="text-terracotta text-sm font-medium px-4 py-2.5 rounded-lg ring-1 ring-terracotta/40">Reset all</button>
          </div>
          {msg && <div className="text-sm text-sage mt-3">{msg}</div>}
          <p className="text-[11px] text-ink-soft mt-3">Data lives only in your browser (<code>localStorage</code>). Nothing is uploaded anywhere.</p>
        </Card>
      </div>
    </ModuleWrap>
  );
}

/* ═══════════════════════════════ TAB SHELL ═══════════════════════════════ */

/* ═══════════════════════════════ INSIGHTS · VYBE SCORE ═══════════════════════════════ */

function ScoreDial({ score, size = 168 }: { score: number; size?: number }) {
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score));
  const dash = (pct / 100) * c;
  const color = pct >= 70 ? "#4E7A5F" : pct >= 50 ? "#D89A5C" : "#C77A5A";
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E6EAE4" strokeWidth={12} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${c - dash}`}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
        style={{ transition: "stroke-dasharray 600ms ease" }}
      />
      <text
        x="50%"
        y="46%"
        textAnchor="middle"
        className="font-display fill-ink"
        style={{ fontSize: size * 0.28, fontWeight: 700 }}
      >
        {Math.round(pct)}
      </text>
      <text
        x="50%"
        y="66%"
        textAnchor="middle"
        className="fill-ink-soft"
        style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}
      >
        Vybe Score
      </text>
    </svg>
  );
}

function RatingPill({ rating }: { rating: Rating }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest ring-1 ${ratingBg(
        rating,
      )}`}
    >
      {ratingLabel(rating)}
    </span>
  );
}

function BenchmarkChip({ label, actual, benchmark, rating }: { label?: string; actual: string; benchmark: string; rating: Rating }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] ring-1 ${ratingBg(rating)}`}>
      {label && <span className="opacity-70">{label}</span>}
      <span className="font-mono tabular-nums">{actual}</span>
      <span className="opacity-60">vs {benchmark}</span>
    </div>
  );
}

function InsightsModule() {
  const s = usePlanner();
  const score = computeVybeScore(s);
  return (
    <ModuleWrap>
      <ModuleHead emoji="✨" title="Vybe Score & insights" desc="One number that reflects your money health, plus what's driving it." />
      <Card className="mb-4">
        <div className="grid gap-6 md:grid-cols-[auto_1fr] items-center">
          <div className="flex justify-center md:justify-start">
            <ScoreDial score={score.overall} />
          </div>
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-display text-2xl md:text-3xl">Your money is {ratingLabel(score.rating).toLowerCase()}</h3>
              <RatingPill rating={score.rating} />
            </div>
            <p className="text-sm text-ink-soft mt-2">
              Score blends 7 health checks — savings, SIP rate, emergency fund, debt, retirement, allocation, and life cover.
              Every input on other tabs feeds this number live.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <Stat label="Net worth" value={fmtINR(score.netWorth)} tone="sage" />
              <Stat label="Savings /mo" value={fmtINR(monthlySavings(s))} tone="sky" />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <CardTitle>What's driving your score</CardTitle>
        <div className="grid gap-3 md:grid-cols-2">
          {score.subs.map((sub) => (
            <div key={sub.key} className="rounded-xl ring-1 ring-line/70 p-4 bg-cream-2/40">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{sub.emoji}</span>
                  <span className="font-semibold text-sm">{sub.label}</span>
                </div>
                <RatingPill rating={sub.rating} />
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className={`font-display text-xl tabular-nums ${ratingTone(sub.rating)}`}>{sub.actual}</span>
                <span className="text-[11px] text-ink-soft">target {sub.benchmark}</span>
              </div>
              <Bar pct={sub.score} tone={sub.rating === "excellent" || sub.rating === "good" ? "sage" : sub.rating === "okay" ? "butter" : "terracotta"} />
              <p className="text-[11px] text-ink-soft mt-2 leading-snug">{sub.note}</p>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-ink-soft mt-4">
          Benchmarks blend common Indian personal-finance thumb rules (30% savings, 25% SIP, 6-month emergency fund, 10× life cover, age-based equity mix).
        </p>
      </Card>
    </ModuleWrap>
  );
}

function WhatIfModule() {
  const s = usePlanner();
  const baseScore = useMemo(() => computeVybeScore(s), [s]);
  const baseBlended = useMemo(() => blendedReturn(s), [s]);
  const baseSip = totalMonthlySip(s);

  const [sipDelta, setSipDelta] = useState(0); // % change to total monthly SIP
  const [retireDelta, setRetireDelta] = useState(0); // years shifted
  const [returnDelta, setReturnDelta] = useState(0); // pp added to expected return
  const [expenseDelta, setExpenseDelta] = useState(0); // % change to monthly expense

  const scenario = useMemo(() => {
    // Build a shadow PlannerState: same shape, tweaked numbers.
    const sipMult = 1 + sipDelta / 100;
    const expMult = 1 + expenseDelta / 100;
    const tweakedAssets = s.assets.map((a) => ({
      ...a,
      monthlySip: a.monthlySip * sipMult,
      expectedReturn: Math.max(0, a.expectedReturn + returnDelta),
    }));
    const shadow = {
      ...s,
      assets: tweakedAssets,
      retireAge: Math.max(s.age + 1, s.retireAge + retireDelta),
      monthlyExpense: Math.max(0, s.monthlyExpense * expMult),
    } as typeof s;
    const score = computeVybeScore(shadow);
    const blended = tweakedAssets.reduce((a, x) => a + x.value * x.expectedReturn, 0) /
      Math.max(1, tweakedAssets.reduce((a, x) => a + x.value, 0));
    const yrs = Math.max(0, shadow.retireAge - shadow.age);
    const proj = corpusAtAge(
      tweakedAssets.reduce((a, x) => a + x.value, 0),
      tweakedAssets.reduce((a, x) => a + x.monthlySip, 0),
      shadow.sipStepup,
      blended || 12,
      yrs,
    );
    const need = corpusNeeded(
      shadow.monthlyExpense, shadow.age, shadow.retireAge,
      shadow.lifeExpectancy, shadow.inflation, shadow.postRetReturn,
    );
    const fireAge = achievableAge(
      need,
      shadow.age,
      tweakedAssets.reduce((a, x) => a + x.value, 0),
      tweakedAssets.reduce((a, x) => a + x.monthlySip, 0),
      shadow.sipStepup,
      blended || 12,
    );
    return { score, blended, proj, need, fireAge, sipTotal: baseSip * sipMult };
  }, [s, sipDelta, retireDelta, returnDelta, expenseDelta, baseSip]);

  // Baseline for comparison.
  const baseNeed = useMemo(
    () => corpusNeeded(s.monthlyExpense, s.age, s.retireAge, s.lifeExpectancy, s.inflation, s.postRetReturn),
    [s],
  );
  const baseProj = useMemo(
    () => corpusAtAge(totalAssets(s), baseSip, s.sipStepup, baseBlended || 12, Math.max(0, s.retireAge - s.age)),
    [s, baseSip, baseBlended],
  );
  const baseFireAge = useMemo(
    () => achievableAge(baseNeed, s.age, totalAssets(s), baseSip, s.sipStepup, baseBlended || 12),
    [s, baseNeed, baseSip, baseBlended],
  );

  const scoreDelta = scenario.score.overall - baseScore.overall;
  const fireDelta = (scenario.fireAge ?? 100) - (baseFireAge ?? 100);
  const covBase = baseNeed > 0 ? (baseProj / baseNeed) * 100 : 0;
  const covScen = scenario.need > 0 ? (scenario.proj / scenario.need) * 100 : 0;

  const reset = () => {
    setSipDelta(0); setRetireDelta(0); setReturnDelta(0); setExpenseDelta(0);
  };

  return (
    <ModuleWrap>
      <ModuleHead emoji="🔮" title="What-If scenarios" desc="Nudge four levers. See how your Vybe Score, retirement target amount and Financial Freedom (FIRE) year shift — without changing your saved plan." />

      <Card className="mb-4">
        <CardTitle>Move the levers</CardTitle>
        <div className="grid gap-5 md:grid-cols-2">
          <Slider label="Monthly SIP" min={-50} max={200} step={5} value={sipDelta} onChange={setSipDelta} suffix="%" />
          <Slider label="Retire age shift" min={-10} max={15} step={1} value={retireDelta} onChange={setRetireDelta} suffix=" yr" tone="terracotta" />
          <Slider label="Expected return" min={-5} max={5} step={0.5} value={returnDelta} onChange={setReturnDelta} suffix=" pp" />
          <Slider label="Monthly expense" min={-40} max={60} step={5} value={expenseDelta} onChange={setExpenseDelta} suffix="%" tone="terracotta" />
        </div>
        <div className="mt-4 flex items-center justify-between text-[11px] text-ink-soft">
          <span>Baseline stays untouched — this is a sandbox.</span>
          <button onClick={reset} className="px-3 py-1 rounded-full ring-1 ring-line/70 hover:bg-cream-2 cursor-pointer font-semibold">
            Reset levers
          </button>
        </div>
      </Card>

      <div className="grid gap-3 md:grid-cols-3">
        <Card>
          <CardTitle>Vybe Score</CardTitle>
          <div className="flex items-baseline gap-3">
            <span className="font-display text-4xl tabular-nums text-sage">{Math.round(scenario.score.overall)}</span>
            <span className="text-sm text-ink-soft">vs {Math.round(baseScore.overall)}</span>
          </div>
          <div className={`mt-2 inline-flex items-center gap-1 text-xs font-mono ${scoreDelta >= 0 ? "text-sage" : "text-terracotta"}`}>
            {scoreDelta >= 0 ? "▲" : "▼"} {Math.abs(scoreDelta).toFixed(1)} pts
          </div>
          <Bar pct={scenario.score.overall} tone={scoreDelta >= 0 ? "sage" : "terracotta"} />
        </Card>
        <Card>
          <CardTitle title="The total amount you'll need at retirement so it can generate income for life.">Retirement target amount</CardTitle>
          <div className="text-[11px] text-ink-soft">Projected at retirement age</div>
          <div className="font-display text-2xl tabular-nums mt-1">{fmtINR(scenario.proj)}</div>
          <div className="text-[11px] text-ink-soft mt-1">Need: {fmtINR(scenario.need)}</div>
          <div className={`text-xs font-mono mt-1 ${covScen >= covBase ? "text-sage" : "text-terracotta"}`}>
            {covScen.toFixed(0)}% covered (was {covBase.toFixed(0)}%)
          </div>
          <Bar pct={covScen} tone={covScen >= 100 ? "sage" : "butter"} />
        </Card>
        <Card>
          <CardTitle title="FIRE = Financial Independence, Retire Early. The age you hit 25× yearly expense.">Financial Freedom year</CardTitle>
          <div className="text-[11px] text-ink-soft">Age you hit your number</div>

          <div className="font-display text-2xl tabular-nums mt-1">
            {scenario.fireAge != null ? `Age ${scenario.fireAge}` : "Beyond 100"}
          </div>
          <div className="text-[11px] text-ink-soft mt-1">
            Baseline: {baseFireAge != null ? `Age ${baseFireAge}` : "—"}
          </div>
          <div className={`text-xs font-mono mt-1 ${fireDelta <= 0 ? "text-sage" : "text-terracotta"}`}>
            {fireDelta === 0 ? "no change" : `${fireDelta < 0 ? "▼" : "▲"} ${Math.abs(fireDelta)} yr${Math.abs(fireDelta) === 1 ? "" : "s"}`}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <CardTitle>Sub-score impact</CardTitle>
        <div className="grid gap-2 md:grid-cols-2">
          {scenario.score.subs.map((sub, i) => {
            const b = baseScore.subs[i];
            const d = sub.score - b.score;
            return (
              <div key={sub.key} className="flex items-center justify-between rounded-lg ring-1 ring-line/70 px-3 py-2 bg-cream-2/40">
                <div className="flex items-center gap-2">
                  <span>{sub.emoji}</span>
                  <span className="text-sm font-medium">{sub.label}</span>
                </div>
                <div className={`text-xs font-mono tabular-nums ${d > 0.5 ? "text-sage" : d < -0.5 ? "text-terracotta" : "text-ink-soft"}`}>
                  {Math.round(b.score)} → {Math.round(sub.score)}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </ModuleWrap>
  );
}

export const TABS: { key: string; label: string; emoji: string; modules: (() => ReactElement)[] }[] = [
  { key: "home", label: "Home", emoji: "🏠", modules: [DashboardModule, OverviewModule] },
  { key: "plan", label: "Plan", emoji: "🧭", modules: [CashflowModule, SpendingModule, RetirementModule, GoalsModule, TaxModule, ProjectionsModule] },
  { key: "invest", label: "Invest", emoji: "📈", modules: [PortfolioModule, StocksModule, MfInsightsModule, CalculatorsModule] },
  { key: "insights", label: "Insights", emoji: "✨", modules: [InsightsModule, WhatIfModule, HealthModule, XirrModule] },
  { key: "more", label: "Cards", emoji: "💳", modules: [CardsModule, BankingModule, DocumentsModule, LifeModule, WrappedModule, SettingsModule] },
];




export function Planner() {
  const [tab, setTab] = useState("home");

  useEffect(() => {
    const readHash = () => {
      const m = /tab=([a-z]+)/.exec(window.location.hash);
      if (m && TABS.some((t) => t.key === m[1])) setTab(m[1]);
    };
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  const active = TABS.find((t) => t.key === tab) ?? TABS[0];

  return (
    <div
      id="planner"
      className="rounded-3xl overflow-hidden ring-1 ring-line bg-cream shadow-[0_20px_60px_-30px_rgba(20,32,26,0.35)] scroll-mt-4 pb-20 md:pb-0"
    >
      {/* top tab bar — fixed 5-column grid, no horizontal scroll */}
      <nav
        aria-label="Sections"
        className="grid grid-cols-5 gap-1 p-2 border-b border-line/60 sticky top-0 z-20 bg-cream/95 backdrop-blur"
      >
        {TABS.map((t) => {
          const isActive = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col md:flex-row items-center justify-center gap-1 md:gap-2 px-2 py-2 md:py-2.5 rounded-2xl md:rounded-full text-[11px] md:text-sm font-semibold transition-colors cursor-pointer text-center leading-tight ${
                isActive
                  ? "bg-sage text-cream"
                  : "text-ink-soft hover:text-ink hover:bg-cream-2"
              }`}
            >
              <span className="text-base md:text-sm">{t.emoji}</span>
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </nav>

      {/* section header — makes each chapter feel like its own site section */}
      <div className="px-4 md:px-6 pt-5 pb-2 border-b border-line/40 bg-gradient-to-b from-cream-2/60 to-transparent">
        <div className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">
          Section {TABS.findIndex((x) => x.key === active.key) + 1} of {TABS.length}
        </div>
        <h2 className="mt-1 font-display text-2xl md:text-3xl leading-tight">
          <span className="mr-2">{active.emoji}</span>
          {active.label}
        </h2>
      </div>

      {/* content */}
      <div className="px-4 md:px-6 py-6 space-y-2 min-h-[600px]">
        {active.modules.map((M, i) => (
          <M key={`${tab}-${i}`} />
        ))}
      </div>

      {/* mobile bottom nav — feels like a real 5-section app */}
      <nav
        aria-label="Sections (bottom)"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 grid grid-cols-5 gap-0.5 px-1.5 py-1.5 bg-cream/95 backdrop-blur border-t border-line shadow-[0_-8px_24px_-12px_rgba(20,32,26,0.25)]"
      >
        {TABS.map((t) => {
          const isActive = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key);
                document.getElementById("planner")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl text-[10px] font-semibold transition-colors ${
                isActive ? "bg-sage text-cream" : "text-ink-soft"
              }`}
            >
              <span className="text-base leading-none">{t.emoji}</span>
              <span className="truncate max-w-full px-1">{t.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

