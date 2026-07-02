import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState, useEffect, useRef } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vybe Money — Money has a mood. Build yours." },
      {
        name: "description",
        content:
          "Interactive money planners for Gen Z & millennials in India. FIRE, retirement, tax, gratuity, rent vs buy — all inline, no login, on your device.",
      },
      { property: "og:title", content: "Vybe Money — Money has a mood. Build yours." },
      {
        property: "og:description",
        content:
          "A calm, playful way to plan your money. Everything open, everything live.",
      },
    ],
  }),
  component: Vybe,
});

/* ------------------------ helpers ------------------------ */
const fmtINR = (n: number, digits = 0) => {
  if (!isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs >= 1e7) return `₹${(n / 1e7).toFixed(digits || 2)} Cr`;
  if (abs >= 1e5) return `₹${(n / 1e5).toFixed(digits || 2)} L`;
  if (abs >= 1e3) return `₹${(n / 1e3).toFixed(0)}k`;
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
};
const fmtFull = (n: number) =>
  `₹${Math.round(n).toLocaleString("en-IN")}`;

function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(from + (target - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current || seen) return;
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setSeen(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return { ref, seen };
}

/* ------------------------ shared bits ------------------------ */
function Chip({
  children,
  color = "sage",
}: {
  children: React.ReactNode;
  color?: "sage" | "terracotta" | "ink" | "butter" | "sky";
}) {
  const map: Record<string, string> = {
    sage: "bg-sage/10 text-sage",
    terracotta: "bg-terracotta/10 text-terracotta",
    ink: "bg-ink/8 text-ink",
    butter: "bg-butter/50 text-ink",
    sky: "bg-sky/40 text-ink",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${map[color]}`}>
      {children}
    </span>
  );
}

function SectionHeader({
  num,
  eyebrow,
  title,
  sub,
  color = "sage",
}: {
  num: string;
  eyebrow: string;
  title: React.ReactNode;
  sub?: React.ReactNode;
  color?: "sage" | "terracotta";
}) {
  return (
    <header className="mb-8 md:mb-12">
      <div className="flex items-center gap-3">
        <span className={`font-mono text-[11px] tracking-widest ${color === "sage" ? "text-sage" : "text-terracotta"}`}>
          {num}
        </span>
        <span className="h-px flex-1 max-w-16 bg-ink/10" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-4xl md:text-6xl leading-[1.02] text-balance mt-4">
        {title}
      </h2>
      {sub && <p className="mt-3 text-ink-soft text-sm md:text-base max-w-xl text-pretty">{sub}</p>}
    </header>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  format,
  onChange,
  color = "sage",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  format: (n: number) => string;
  onChange: (n: number) => void;
  color?: "sage" | "terracotta";
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-2">
        <label className="text-[11px] font-semibold uppercase tracking-widest text-ink-soft">
          {label}
        </label>
        <span className={`font-mono text-sm font-medium ${color === "sage" ? "text-sage" : "text-terracotta"}`}>
          {format(value)}
        </span>
      </div>
      <input
        type="range"
        className={`vybe ${color === "terracotta" ? "terracotta" : ""}`}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

/* ------------------------ NAV ------------------------ */
function TopNav() {
  return (
    <nav className="fixed top-3 md:top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-md">
      <div className="bg-cream/85 backdrop-blur-xl border border-ink/8 rounded-full pl-4 pr-1.5 py-1.5 flex items-center justify-between shadow-[0_4px_20px_-8px_rgba(0,0,0,0.15)]">
        <a href="#top" className="font-display text-xl text-sage tracking-tight leading-none">
          vybe<span className="text-terracotta">.</span>
        </a>
        <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-ink-soft">
          <a href="#today" className="hover:text-sage transition">Today</a>
          <a href="#flow" className="hover:text-sage transition">Flow</a>
          <a href="#freedom" className="hover:text-sage transition">Freedom</a>
          <Link to="/app" className="hover:text-sage transition">Planner</Link>
        </div>
        <Link
          to="/app"
          className="bg-sage text-cream text-xs font-semibold px-3.5 py-2 rounded-full hover:bg-ink transition-colors"
        >
          Open planner
        </Link>
      </div>
    </nav>
  );
}

/* ------------------------ HERO ------------------------ */
function Hero() {
  const wealth = useCountUp(1248200, 1800);
  return (
    <section id="top" className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 overflow-hidden">
      {/* soft background blobs */}
      <div className="absolute -top-24 -left-16 w-72 h-72 rounded-full bg-sage/15 blur-3xl -z-10" />
      <div className="absolute top-32 -right-20 w-80 h-80 rounded-full bg-terracotta/15 blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto text-center">
        <Chip color="sage">Built in India · Runs on your device</Chip>
        <h1 className="font-display text-5xl md:text-7xl leading-[0.95] text-balance mt-6">
          Money has a <span className="italic text-terracotta">mood.</span>
          <br />
          Build yours.
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-ink-soft text-base md:text-lg text-pretty">
          Vybe is a calm, playful home for your money. Retirement, FIRE, tax, gratuity, rent vs buy —
          everything open, everything alive. No login. No uploads.
        </p>

        {/* Wealth avatar + live pulse */}
        <div className="relative mt-14 mx-auto w-fit animate-float">
          <div className="size-52 md:size-64 rounded-full bg-gradient-to-br from-sage-soft to-cream ring-1 ring-ink/5 grid place-items-center relative overflow-hidden">
            <svg viewBox="0 0 200 200" className="w-40 h-40 md:w-48 md:h-48">
              {/* pot */}
              <ellipse cx="100" cy="170" rx="42" ry="6" fill="rgba(0,0,0,0.06)" />
              <path d="M65 130 L135 130 L128 175 L72 175 Z" fill="oklch(0.66 0.14 40)" />
              <rect x="62" y="125" width="76" height="10" rx="3" fill="oklch(0.58 0.13 40)" />
              {/* stem */}
              <path d="M100 130 Q98 90 100 60" stroke="oklch(0.52 0.08 155)" strokeWidth="3" fill="none" strokeLinecap="round" />
              {/* leaves */}
              <path d="M100 100 Q75 95 70 75 Q95 78 100 100" fill="oklch(0.6 0.12 152)" />
              <path d="M100 85 Q125 80 130 60 Q105 62 100 85" fill="oklch(0.65 0.13 152)" />
              <path d="M100 70 Q88 55 92 40 Q104 50 100 70" fill="oklch(0.7 0.14 152)" />
              {/* sparkle */}
              <circle cx="140" cy="45" r="2" fill="oklch(0.66 0.14 40)" />
              <circle cx="60" cy="60" r="1.5" fill="oklch(0.66 0.14 40)" />
            </svg>
          </div>
          <div className="absolute -top-2 -right-4 md:-right-8 bg-card ring-1 ring-ink/8 py-2.5 px-3.5 rounded-2xl shadow-xl text-left">
            <div className="text-[9px] uppercase tracking-widest text-ink-soft">Live pulse</div>
            <div className="font-mono text-base md:text-lg font-semibold text-sage tabular-nums">
              ₹{Math.round(wealth).toLocaleString("en-IN")}
            </div>
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-ink text-cream text-[10px] font-mono px-3 py-1 rounded-full">
            🌱 SPROUT · LVL 3
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/app"
            className="bg-sage text-cream text-sm font-semibold px-5 py-3 rounded-full hover:bg-ink transition-colors"
          >
            Open the full planner →
          </Link>
          <a
            href="#tools"
            className="bg-transparent text-ink text-sm font-medium px-5 py-3 rounded-full ring-1 ring-ink/15 hover:bg-white transition-colors"
          >
            Peek at the tools
          </a>
        </div>
        <p className="mt-3 text-[11px] text-ink-soft">
          20 modules · Dashboard · Retire · FIRE · Cashflow · Expenses · Tax · Portfolio · Stocks · MF · XIRR · Banking · Cards · Documents · Life
        </p>

        {/* stat strip */}
        <div className="mt-16 grid grid-cols-3 max-w-lg mx-auto text-left divide-x divide-ink/10 border-y border-ink/10 py-4">
          <div className="px-3">
            <div className="font-display text-2xl">18</div>
            <div className="text-[10px] uppercase tracking-widest text-ink-soft">Planners</div>
          </div>
          <div className="px-3">
            <div className="font-display text-2xl">0</div>
            <div className="text-[10px] uppercase tracking-widest text-ink-soft">Uploads</div>
          </div>
          <div className="px-3">
            <div className="font-display text-2xl">₹0</div>
            <div className="text-[10px] uppercase tracking-widest text-ink-soft">Ever</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 01 · TODAY ------------------------ */
function TodaySection() {
  const [mood, setMood] = useState<"calm" | "stressed" | "hyped">("calm");
  const streak = 124;
  // wealth score derived from mood
  const score = mood === "calm" ? 782 : mood === "hyped" ? 812 : 634;

  // history bars
  const bars = [40, 60, 45, 80, 65, 100, 70, 88, 92];

  return (
    <section id="today" className="bg-sage-soft py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          num="01"
          eyebrow="Presence"
          title={<>Your wealth, <span className="italic">atmospherically.</span></>}
          sub="Check in like you would with a friend. Vybe reads the room."
        />

        <div className="grid gap-5">
          {/* mood picker */}
          <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-widest text-ink-soft">How are you feeling today?</div>
                <div className="font-display text-3xl mt-1 capitalize">{mood === "calm" ? "Radiant" : mood === "hyped" ? "Charged" : "Cloudy"}</div>
              </div>
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-widest text-ink-soft">FIRE streak</div>
                <div className="text-terracotta text-xl font-medium">✨ {streak} days</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(["calm", "stressed", "hyped"] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMood(m)}
                  className={`py-3 rounded-2xl text-2xl transition-all ${
                    mood === m
                      ? "bg-sage text-cream scale-105 shadow-lg shadow-sage/30"
                      : "bg-cream text-ink hover:bg-sage/10"
                  }`}
                >
                  {m === "calm" ? "😌" : m === "stressed" ? "😔" : "🤩"}
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-soft mt-4 leading-relaxed">
              {mood === "stressed"
                ? "You spend 42% more when stressed. Try a 24-hour wishlist before buying today."
                : mood === "hyped"
                ? "Great energy — but watch impulse buys. Log the feeling, not the swipe."
                : "Calm days build wealth. Your SIP is doing the quiet work."}
            </p>
          </div>

          {/* score + bars */}
          <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-widest text-ink-soft">Wealth Score</div>
                <div className="font-display text-5xl mt-1">{score}</div>
                <div className="text-[11px] text-sage font-medium mt-1">
                  higher than 87% of people aged 25–35
                </div>
              </div>
              <div className="text-[10px] font-mono text-ink-soft">last 9 weeks →</div>
            </div>
            <div className="flex items-end gap-1.5 h-28">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-md transition-all duration-500"
                  style={{
                    height: `${h}%`,
                    background:
                      i === bars.length - 1
                        ? "var(--terracotta)"
                        : `color-mix(in oklch, var(--sage) ${20 + i * 8}%, var(--sage-soft))`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* personas */}
          <div className="bg-ink text-cream rounded-3xl p-6">
            <div className="text-[10px] uppercase tracking-widest text-cream/60">You are a</div>
            <div className="font-display text-4xl italic mt-1">Freedom Seeker</div>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
              {[
                { e: "🏹", n: "Hunter" },
                { e: "🌱", n: "Sprout" },
                { e: "🏰", n: "Builder" },
                { e: "💎", n: "Seeker" },
                { e: "👑", n: "Legacy" },
              ].map((p, i) => (
                <div
                  key={i}
                  className={`flex-none px-3 py-2 rounded-xl text-center min-w-16 ${
                    p.n === "Seeker"
                      ? "bg-sage-glow text-ink"
                      : "bg-white/8 text-cream/70"
                  }`}
                >
                  <div className="text-xl">{p.e}</div>
                  <div className="text-[10px] mt-1">{p.n}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 02 · MONEY FLOW ------------------------ */
function FlowSection() {
  const [income, setIncome] = useState(120000);
  const [sipPct, setSipPct] = useState(35);
  const [rentPct, setRentPct] = useState(25);
  const [essentialsPct, setEssentialsPct] = useState(20);

  const vibePct = Math.max(0, 100 - sipPct - rentPct - essentialsPct);
  const sip = (income * sipPct) / 100;
  const rent = (income * rentPct) / 100;
  const essentials = (income * essentialsPct) / 100;
  const vibe = (income * vibePct) / 100;

  const buckets = [
    { name: "SIP · Investing", val: sip, color: "var(--sage)", pct: sipPct },
    { name: "Rent · Roof", val: rent, color: "var(--terracotta)", pct: rentPct },
    { name: "Essentials", val: essentials, color: "oklch(0.7 0.1 220)", pct: essentialsPct },
    { name: "Vybes · Fun", val: vibe, color: "oklch(0.75 0.12 60)", pct: vibePct },
  ];

  // donut math
  const R = 70;
  const C = 2 * Math.PI * R;
  let acc = 0;

  return (
    <section id="flow" className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          num="02"
          eyebrow="Flow"
          color="terracotta"
          title={<>Follow the <span className="italic">current.</span></>}
          sub="Every rupee has a destination. Drag the sliders — the map redraws instantly."
        />

        <div className="bg-card rounded-3xl p-6 md:p-8 ring-1 ring-ink/5">
          {/* headline income */}
          <div className="flex items-baseline justify-between mb-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-ink-soft">Monthly income</div>
              <div className="font-display text-4xl md:text-5xl mt-1">{fmtFull(income)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs uppercase tracking-widest text-ink-soft">Left for vybes</div>
              <div className={`font-display text-3xl md:text-4xl ${vibe < 0 ? "text-destructive" : "text-sage"}`}>
                {fmtINR(vibe)}
              </div>
            </div>
          </div>

          {/* donut */}
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="relative aspect-square max-w-[240px] mx-auto">
              <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
                <circle cx="100" cy="100" r={R} fill="none" stroke="var(--muted)" strokeWidth="22" />
                {buckets.map((b, i) => {
                  const len = (b.pct / 100) * C;
                  const off = -acc;
                  acc += len;
                  return (
                    <circle
                      key={i}
                      cx="100"
                      cy="100"
                      r={R}
                      fill="none"
                      stroke={b.color}
                      strokeWidth="22"
                      strokeDasharray={`${len} ${C - len}`}
                      strokeDashoffset={off}
                      strokeLinecap="butt"
                      style={{ transition: "stroke-dasharray 0.4s ease, stroke-dashoffset 0.4s ease" }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-ink-soft">Saving</div>
                  <div className="font-display text-3xl">{sipPct}%</div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {buckets.map((b) => (
                <div key={b.name} className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: b.color }} />
                  <span className="text-sm flex-1">{b.name}</span>
                  <span className="font-mono text-sm tabular-nums">{fmtINR(b.val)}</span>
                  <span className="text-[10px] text-ink-soft w-8 text-right">{b.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* controls */}
          <div className="mt-8 pt-6 border-t border-ink/5 grid gap-5 md:grid-cols-2">
            <Slider label="Monthly income" value={income} min={20000} max={500000} step={5000} format={(n) => fmtFull(n)} onChange={setIncome} />
            <Slider label="SIP %" value={sipPct} min={0} max={70} format={(n) => `${n}%`} onChange={setSipPct} />
            <Slider label="Rent %" value={rentPct} min={0} max={60} format={(n) => `${n}%`} color="terracotta" onChange={setRentPct} />
            <Slider label="Essentials %" value={essentialsPct} min={0} max={50} format={(n) => `${n}%`} onChange={setEssentialsPct} />
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-sage-soft text-sm text-ink flex gap-3">
            <span className="text-lg">💡</span>
            <span>
              At <b>{sipPct}% saving</b>, you'll hit financial freedom about{" "}
              <b>{Math.max(5, 50 - sipPct)} years</b> from your first paycheck. Every 5% up shaves years off.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 03 · FREEDOM ------------------------ */
function FreedomSection() {
  const [age, setAge] = useState(28);
  const [monthlyExp, setMonthlyExp] = useState(60000);
  const [sip, setSip] = useState(30000);
  const [current, setCurrent] = useState(500000);
  const [ret, setRet] = useState(11);
  const [swr, setSwr] = useState(4);

  // target corpus for FIRE at current expenses (inflate to future? keep nominal for simplicity)
  const targetCorpus = (monthlyExp * 12) / (swr / 100);

  // years to reach corpus
  const { years, path } = useMemo(() => {
    const r = ret / 100 / 12;
    let bal = current;
    const monthly = sip;
    const points: { year: number; bal: number }[] = [{ year: 0, bal }];
    for (let m = 1; m <= 12 * 60; m++) {
      bal = bal * (1 + r) + monthly;
      if (m % 12 === 0) points.push({ year: m / 12, bal });
      if (bal >= targetCorpus) {
        return { years: m / 12, path: points };
      }
    }
    return { years: 60, path: points };
  }, [current, sip, ret, monthlyExp, swr, targetCorpus]);

  const freedomAge = age + years;
  const daysDelta = Math.round(years * 365);

  // build area chart
  const W = 320, H = 160;
  const maxBal = Math.max(targetCorpus, ...path.map((p) => p.bal));
  const maxYear = Math.max(...path.map((p) => p.year), 1);
  const points = path
    .map((p) => `${(p.year / maxYear) * W},${H - (p.bal / maxBal) * H}`)
    .join(" ");
  const targetY = H - (targetCorpus / maxBal) * H;

  return (
    <section id="freedom" className="bg-ink text-cream py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          num="03"
          eyebrow="Freedom"
          title={
            <span className="text-cream">
              Can I <span className="italic text-sage-glow">quit working</span>?
            </span>
          }
          sub={<span className="text-cream/60">Solve for the day work becomes optional. Slide, don't scroll.</span>}
        />

        <div className="grid gap-5">
          <div className="bg-white/5 backdrop-blur rounded-3xl p-6 md:p-8 ring-1 ring-white/10">
            <div className="grid md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="text-xs uppercase tracking-widest text-cream/50">You reach freedom at</div>
                <div className="font-display text-7xl leading-none mt-2">
                  <span className="text-sage-glow">{Math.floor(freedomAge)}</span>
                  <span className="text-cream/40 text-4xl">.{Math.round((freedomAge % 1) * 12).toString().padStart(2, "0")}</span>
                </div>
                <div className="text-sm text-cream/70 mt-2">
                  {years < 60
                    ? `That's ${years.toFixed(1)} years — about ${daysDelta.toLocaleString("en-IN")} sunrises from now.`
                    : "Increase SIP or return to reach freedom in a lifetime."}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="bg-white/5 rounded-2xl p-4">
                    <div className="text-[10px] uppercase tracking-widest text-cream/50">FIRE corpus</div>
                    <div className="font-mono text-xl mt-1">{fmtINR(targetCorpus)}</div>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-4">
                    <div className="text-[10px] uppercase tracking-widest text-cream/50">Passive/mo</div>
                    <div className="font-mono text-xl mt-1">{fmtINR(monthlyExp)}</div>
                  </div>
                </div>
              </div>

              {/* area chart */}
              <div className="bg-black/20 rounded-2xl p-4">
                <svg viewBox={`0 0 ${W} ${H + 20}`} className="w-full h-auto">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.75 0.13 152)" stopOpacity="0.6" />
                      <stop offset="100%" stopColor="oklch(0.75 0.13 152)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1={targetY} x2={W} y2={targetY} stroke="oklch(0.66 0.14 40)" strokeWidth="1" strokeDasharray="4 4" />
                  <text x={W - 4} y={targetY - 4} textAnchor="end" fill="oklch(0.66 0.14 40)" fontSize="9" fontFamily="var(--font-mono)">TARGET</text>
                  <polygon points={`0,${H} ${points} ${W},${H}`} fill="url(#areaGrad)" />
                  <polyline points={points} fill="none" stroke="oklch(0.75 0.13 152)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="0" y={H + 14} fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="var(--font-mono)">Year 0</text>
                  <text x={W} y={H + 14} textAnchor="end" fill="rgba(255,255,255,0.4)" fontSize="9" fontFamily="var(--font-mono)">Year {maxYear.toFixed(0)}</text>
                </svg>
              </div>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-5">
              <Slider label="Your age" value={age} min={18} max={60} format={(n) => `${n}`} onChange={setAge} />
              <Slider label="Monthly expenses today" value={monthlyExp} min={15000} max={300000} step={5000} format={fmtFull} onChange={setMonthlyExp} />
              <Slider label="Monthly SIP" value={sip} min={2000} max={200000} step={1000} format={fmtFull} onChange={setSip} />
              <Slider label="Current savings" value={current} min={0} max={20000000} step={50000} format={(n) => fmtINR(n)} onChange={setCurrent} />
              <Slider label="Expected return %" value={ret} min={5} max={16} step={0.5} format={(n) => `${n}%`} onChange={setRet} />
              <Slider label="Safe withdrawal %" value={swr} min={2.5} max={6} step={0.25} format={(n) => `${n}%`} color="terracotta" onChange={setSwr} />
            </div>
          </div>

          {/* streaks strip */}
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6">
            {[
              { e: "🔥", n: "30-day SIP", d: "streak" },
              { e: "🛡️", n: "6-month buffer", d: "unlocked" },
              { e: "🌿", n: "No impulse buy", d: "12 days" },
              { e: "📈", n: "Tax filed", d: "on time" },
              { e: "🏆", n: "Wealth score", d: "782" },
            ].map((s, i) => (
              <div key={i} className="flex-none w-40 bg-white/5 rounded-2xl p-4 ring-1 ring-white/10">
                <div className="text-2xl">{s.e}</div>
                <div className="mt-2 text-sm font-medium">{s.n}</div>
                <div className="text-[10px] text-cream/50 uppercase tracking-widest">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 04 · SMART TOOLS ------------------------ */
function TaxCard() {
  const [income, setIncome] = useState(1500000);
  // New regime FY25-26 slabs (simplified)
  const tax = useMemo(() => {
    const rebateLimit = 1200000; // sec 87A
    const slabs = [
      [400000, 0],
      [800000, 0.05],
      [1200000, 0.1],
      [1600000, 0.15],
      [2000000, 0.2],
      [2400000, 0.25],
      [Infinity, 0.3],
    ] as const;
    let taxable = Math.max(0, income - 75000); // std deduction
    let prev = 0, t = 0;
    for (const [upto, rate] of slabs) {
      const slab = Math.max(0, Math.min(taxable, upto) - prev);
      t += slab * rate;
      prev = upto;
      if (taxable <= upto) break;
    }
    const rebate = income <= rebateLimit + 75000 ? t : 0;
    const finalTax = Math.max(0, t - rebate);
    const cess = finalTax * 0.04;
    return { total: finalTax + cess, effective: (finalTax + cess) / income * 100 };
  }, [income]);

  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <Chip color="sage">Tax · new regime</Chip>
          <div className="font-display text-2xl mt-3">Quick tax check</div>
        </div>
        <span className="text-2xl">🧾</span>
      </div>
      <div className="grid grid-cols-2 gap-4 my-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Tax due</div>
          <div className="font-display text-3xl text-terracotta">{fmtINR(tax.total)}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Effective</div>
          <div className="font-display text-3xl">{tax.effective.toFixed(1)}%</div>
        </div>
      </div>
      <Slider label="Gross annual income" value={income} min={300000} max={5000000} step={50000} format={fmtFull} onChange={setIncome} />
      <div className="mt-4 text-[11px] text-ink-soft">
        Assumes new regime, ₹75k standard deduction, ₹60k rebate under Sec 87A up to ₹12L. Add cess 4%.
      </div>
    </div>
  );
}

function GratuityCard() {
  const [salary, setSalary] = useState(80000); // basic + DA
  const [years, setYears] = useState(6);
  const gratuity = years >= 5 ? (salary * 15 * years) / 26 : 0;
  const capped = Math.min(gratuity, 2000000);

  const barPct = Math.min(100, (capped / 2000000) * 100);

  return (
    <div className="bg-ink text-cream rounded-3xl p-6 relative overflow-hidden">
      <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-sage-glow/25 blur-3xl" />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div>
            <Chip color="sage">Gratuity · Payment of Gratuity Act</Chip>
            <div className="font-display text-2xl mt-3">Your farewell cheque</div>
          </div>
          <span className="text-2xl">🎁</span>
        </div>
        <div className="my-6">
          <div className="text-[10px] uppercase tracking-widest text-cream/50">You'll receive</div>
          <div className="font-display text-5xl mt-1 text-sage-glow">{fmtINR(capped)}</div>
          {years < 5 && (
            <div className="text-xs text-terracotta mt-1">Needs 5+ years of continuous service.</div>
          )}
          {gratuity > 2000000 && (
            <div className="text-[11px] text-cream/60 mt-1">Capped at ₹20 lakh (tax-free).</div>
          )}
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-6">
          <div className="h-full bg-gradient-to-r from-sage to-sage-glow transition-all" style={{ width: `${barPct}%` }} />
        </div>
        <div className="space-y-4">
          <Slider label="Last drawn (basic + DA)/mo" value={salary} min={15000} max={300000} step={1000} format={fmtFull} onChange={setSalary} />
          <Slider label="Years of service" value={years} min={0} max={40} format={(n) => `${n} yrs`} onChange={setYears} />
        </div>
        <div className="mt-4 text-[11px] text-cream/50">
          Formula: (last salary × 15 × years) ÷ 26. Tax-free up to ₹20L.
        </div>
      </div>
    </div>
  );
}

function RentBuyCard() {
  const [propPrice, setPropPrice] = useState(8000000);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(20);
  const [rent, setRent] = useState(25000);
  const [rentHike, setRentHike] = useState(6);
  const [propAppr, setPropAppr] = useState(5);
  const [invReturn, setInvReturn] = useState(11);

  const loan = propPrice * (1 - down / 100);
  const monthlyRate = rate / 100 / 12;
  const n = tenure * 12;
  const emi = (loan * monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
  const downPayment = propPrice * (down / 100);

  // Simulate 30 years
  const sim = useMemo(() => {
    const years = 30;
    const buyNet: number[] = [];
    const rentNet: number[] = [];
    let propValue = propPrice;
    let outstanding = loan;
    let rentNow = rent;
    let invested = downPayment; // rent scenario invests downpayment
    const r = invReturn / 100;
    for (let y = 1; y <= years; y++) {
      // buy side: property appreciates, loan reduces
      propValue *= 1 + propAppr / 100;
      if (y <= tenure) {
        // reduce outstanding
        for (let m = 0; m < 12; m++) {
          const interest = outstanding * monthlyRate;
          outstanding = Math.max(0, outstanding - (emi - interest));
        }
      }
      buyNet.push(propValue - outstanding);

      // rent side: invest (emi - rent) monthly, plus grow existing investment
      const monthlyDiff = Math.max(0, emi - rentNow);
      let inv = invested;
      for (let m = 0; m < 12; m++) {
        inv = inv * (1 + r / 12) + monthlyDiff;
      }
      invested = inv;
      rentNet.push(invested);
      rentNow *= 1 + rentHike / 100;
    }
    // break-even
    let breakEven = -1;
    for (let i = 0; i < years; i++) {
      if (buyNet[i] > rentNet[i]) { breakEven = i + 1; break; }
    }
    return { buyNet, rentNet, breakEven };
  }, [propPrice, loan, downPayment, emi, monthlyRate, tenure, rent, rentHike, propAppr, invReturn]);

  const W = 340, H = 170;
  const max = Math.max(...sim.buyNet, ...sim.rentNet);
  const toPath = (arr: number[]) =>
    arr.map((v, i) => `${(i / (arr.length - 1)) * W},${H - (v / max) * H}`).join(" ");
  const buyPath = toPath(sim.buyNet);
  const rentPath = toPath(sim.rentNet);

  return (
    <div className="bg-card rounded-3xl p-6 md:p-8 ring-1 ring-ink/5 md:col-span-2">{/* wide card */}
      <div className="flex items-start justify-between mb-6 flex-wrap gap-3">
        <div>
          <Chip color="terracotta">Real estate · rent vs buy</Chip>
          <div className="font-display text-3xl md:text-4xl mt-3">The home equation</div>
          <p className="text-ink-soft text-sm mt-2 max-w-md">
            Buy the flat, or invest the difference and rent? Watch the two paths race for 30 years.
          </p>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Verdict</div>
          <div className="font-display text-3xl">
            {sim.breakEven > 0 ? (
              <span className="text-sage">Buy after {sim.breakEven}y</span>
            ) : (
              <span className="text-terracotta">Rent wins 30y</span>
            )}
          </div>
        </div>
      </div>

      {/* chart */}
      <div className="bg-cream-2 rounded-2xl p-4 mb-6">
        <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full h-auto">
          <polyline points={buyPath} fill="none" stroke="var(--sage)" strokeWidth="2.5" strokeLinecap="round" />
          <polyline points={rentPath} fill="none" stroke="var(--terracotta)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 4" />
          {sim.breakEven > 0 && (
            <line
              x1={((sim.breakEven - 1) / 29) * W}
              y1="0"
              x2={((sim.breakEven - 1) / 29) * W}
              y2={H}
              stroke="var(--ink)"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.3"
            />
          )}
          <text x="0" y={H + 16} fill="var(--ink-soft)" fontSize="10" fontFamily="var(--font-mono)">Y1</text>
          <text x={W} y={H + 16} textAnchor="end" fill="var(--ink-soft)" fontSize="10" fontFamily="var(--font-mono)">Y30</text>
        </svg>
        <div className="flex justify-center gap-6 mt-2 text-[11px]">
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-sage" /> Buy (net equity)</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-terracotta" /> Rent + invest</span>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="p-3 rounded-2xl bg-sage-soft">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">EMI</div>
          <div className="font-mono text-lg font-medium">{fmtINR(emi)}</div>
        </div>
        <div className="p-3 rounded-2xl bg-terracotta-soft">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Rent (yr 1)</div>
          <div className="font-mono text-lg font-medium">{fmtINR(rent)}</div>
        </div>
        <div className="p-3 rounded-2xl bg-butter/40">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Down payment</div>
          <div className="font-mono text-lg font-medium">{fmtINR(downPayment)}</div>
        </div>
        <div className="p-3 rounded-2xl bg-sky/30">
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Buy @ Y30</div>
          <div className="font-mono text-lg font-medium">{fmtINR(sim.buyNet[29])}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <Slider label="Property price" value={propPrice} min={2000000} max={50000000} step={100000} format={(n) => fmtINR(n)} onChange={setPropPrice} />
        <Slider label="Down payment %" value={down} min={10} max={50} format={(n) => `${n}%`} onChange={setDown} />
        <Slider label="Interest rate %" value={rate} min={6} max={12} step={0.1} format={(n) => `${n}%`} onChange={setRate} />
        <Slider label="Tenure (years)" value={tenure} min={5} max={30} format={(n) => `${n} yrs`} onChange={setTenure} />
        <Slider label="Monthly rent" value={rent} min={5000} max={200000} step={1000} format={fmtFull} color="terracotta" onChange={setRent} />
        <Slider label="Rent hike %/yr" value={rentHike} min={0} max={12} step={0.5} format={(n) => `${n}%`} color="terracotta" onChange={setRentHike} />
        <Slider label="Property appreciation %" value={propAppr} min={0} max={12} step={0.5} format={(n) => `${n}%`} onChange={setPropAppr} />
        <Slider label="Investment return %" value={invReturn} min={5} max={16} step={0.5} format={(n) => `${n}%`} onChange={setInvReturn} />
      </div>
    </div>
  );
}

/* ------- extra tools: GROW cluster ------- */
function SipFvCard() {
  const [monthly, setMonthly] = useState(15000);
  const [years, setYears] = useState(15);
  const [ret, setRet] = useState(12);
  const [stepUp, setStepUp] = useState(10);
  const fv = useMemo(() => {
    const r = ret / 100 / 12;
    let bal = 0, pmt = monthly;
    for (let y = 1; y <= years; y++) {
      for (let m = 0; m < 12; m++) bal = bal * (1 + r) + pmt;
      pmt *= 1 + stepUp / 100;
    }
    return bal;
  }, [monthly, years, ret, stepUp]);
  const invested = useMemo(() => {
    let pmt = monthly, sum = 0;
    for (let y = 1; y <= years; y++) { sum += pmt * 12; pmt *= 1 + stepUp / 100; }
    return sum;
  }, [monthly, years, stepUp]);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">SIP · Future value</Chip>
      <div className="mt-3 font-display text-3xl">You'll have <span className="text-sage">{fmtINR(fv)}</span></div>
      <div className="text-xs text-ink-soft mt-1">Invested: {fmtINR(invested)} · Growth: {fmtINR(fv - invested)}</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Slider label="Monthly SIP" value={monthly} min={500} max={200000} step={500} format={fmtFull} onChange={setMonthly} />
        <Slider label="Years" value={years} min={1} max={40} format={(n) => `${n} yrs`} onChange={setYears} />
        <Slider label="Return %" value={ret} min={4} max={18} step={0.5} format={(n) => `${n}%`} onChange={setRet} />
        <Slider label="Annual step-up %" value={stepUp} min={0} max={25} format={(n) => `${n}%`} color="terracotta" onChange={setStepUp} />
      </div>
    </div>
  );
}

function GoalSipCard() {
  const [target, setTarget] = useState(10000000);
  const [years, setYears] = useState(15);
  const [ret, setRet] = useState(12);
  const req = useMemo(() => {
    const r = ret / 100 / 12, n = years * 12;
    if (r === 0) return target / n;
    return target * r / (Math.pow(1 + r, n) - 1);
  }, [target, years, ret]);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="terracotta">Goal · Required SIP</Chip>
      <div className="mt-3 font-display text-3xl">Save <span className="text-terracotta">{fmtINR(req)}</span>/mo</div>
      <div className="text-xs text-ink-soft mt-1">to reach {fmtINR(target)} in {years} years</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Slider label="Target corpus" value={target} min={100000} max={100000000} step={100000} format={fmtINR} onChange={setTarget} />
        <Slider label="Horizon" value={years} min={1} max={40} format={(n) => `${n} yrs`} onChange={setYears} />
        <Slider label="Return %" value={ret} min={4} max={18} step={0.5} format={(n) => `${n}%`} onChange={setRet} />
      </div>
    </div>
  );
}

function LumpsumCard() {
  const [amt, setAmt] = useState(500000);
  const [years, setYears] = useState(10);
  const [ret, setRet] = useState(12);
  const fv = amt * Math.pow(1 + ret / 100, years);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">Lump-sum · Compound growth</Chip>
      <div className="mt-3 font-display text-3xl">Grows to <span className="text-sage">{fmtINR(fv)}</span></div>
      <div className="text-xs text-ink-soft mt-1">from {fmtINR(amt)} today</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Slider label="Amount today" value={amt} min={10000} max={20000000} step={10000} format={fmtINR} onChange={setAmt} />
        <Slider label="Years" value={years} min={1} max={40} format={(n) => `${n} yrs`} onChange={setYears} />
        <Slider label="Return %" value={ret} min={2} max={18} step={0.5} format={(n) => `${n}%`} onChange={setRet} />
      </div>
    </div>
  );
}

/* ------- FLOW cluster ------- */
function HraCard() {
  const [basic, setBasic] = useState(50000);
  const [hra, setHra] = useState(20000);
  const [rent, setRent] = useState(22000);
  const [metro, setMetro] = useState(true);
  const exempt = useMemo(() => {
    const a = hra;
    const b = Math.max(0, rent - 0.1 * basic);
    const c = basic * (metro ? 0.5 : 0.4);
    return Math.max(0, Math.min(a, b, c));
  }, [basic, hra, rent, metro]);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">HRA · Tax exemption</Chip>
      <div className="mt-3 font-display text-3xl">Exempt <span className="text-sage">{fmtINR(exempt * 12)}</span>/yr</div>
      <div className="text-xs text-ink-soft mt-1">Monthly: {fmtINR(exempt)} · least of three rules</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Slider label="Basic + DA/mo" value={basic} min={10000} max={300000} step={1000} format={fmtFull} onChange={setBasic} />
        <Slider label="HRA received/mo" value={hra} min={0} max={200000} step={1000} format={fmtFull} onChange={setHra} />
        <Slider label="Rent paid/mo" value={rent} min={0} max={200000} step={1000} format={fmtFull} color="terracotta" onChange={setRent} />
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-soft mb-2">City</div>
          <div className="flex gap-2">
            <button onClick={() => setMetro(true)} className={`flex-1 py-2 rounded-full text-xs font-medium ${metro ? "bg-sage text-cream" : "bg-cream-2 text-ink"}`}>Metro (50%)</button>
            <button onClick={() => setMetro(false)} className={`flex-1 py-2 rounded-full text-xs font-medium ${!metro ? "bg-sage text-cream" : "bg-cream-2 text-ink"}`}>Non-metro (40%)</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmergencyCard() {
  const [exp, setExp] = useState(60000);
  const [saved, setSaved] = useState(120000);
  const months = saved / exp;
  const need6 = exp * 6;
  const pct = Math.min(100, (months / 6) * 100);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="terracotta">Emergency fund runway</Chip>
      <div className="mt-3 font-display text-3xl">{months.toFixed(1)} months <span className="text-ink-soft text-lg">covered</span></div>
      <div className="text-xs text-ink-soft mt-1">Target: {fmtINR(need6)} for 6 months</div>
      <div className="h-2 bg-cream-2 rounded-full overflow-hidden my-4">
        <div className="h-full bg-gradient-to-r from-terracotta to-sage transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Monthly expenses" value={exp} min={10000} max={300000} step={2000} format={fmtFull} onChange={setExp} />
        <Slider label="Cash saved" value={saved} min={0} max={5000000} step={10000} format={fmtINR} onChange={setSaved} />
      </div>
    </div>
  );
}

/* ------- TAX cluster ------- */
function CapGainsCard() {
  const [type, setType] = useState<"equity" | "debt">("equity");
  const [term, setTerm] = useState<"short" | "long">("long");
  const [gain, setGain] = useState(300000);
  const tax = useMemo(() => {
    if (type === "equity") {
      if (term === "long") {
        const taxable = Math.max(0, gain - 125000);
        return taxable * 0.125;
      }
      return gain * 0.20;
    }
    return gain * 0.30; // slab-based; assume 30%
  }, [type, term, gain]);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="terracotta">Capital gains tax</Chip>
      <div className="mt-3 font-display text-3xl">Pay <span className="text-terracotta">{fmtINR(tax)}</span></div>
      <div className="text-xs text-ink-soft mt-1">
        {type === "equity"
          ? term === "long" ? "LTCG @12.5% above ₹1.25L (FY24-25 onwards)" : "STCG @20% on equity"
          : "Debt gains taxed at slab (30% assumed)"}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-soft mb-2">Asset</div>
          <div className="flex gap-2">
            <button onClick={() => setType("equity")} className={`flex-1 py-2 rounded-full text-xs font-medium ${type === "equity" ? "bg-sage text-cream" : "bg-cream-2 text-ink"}`}>Equity/MF</button>
            <button onClick={() => setType("debt")} className={`flex-1 py-2 rounded-full text-xs font-medium ${type === "debt" ? "bg-sage text-cream" : "bg-cream-2 text-ink"}`}>Debt</button>
          </div>
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-widest text-ink-soft mb-2">Term</div>
          <div className="flex gap-2">
            <button onClick={() => setTerm("short")} className={`flex-1 py-2 rounded-full text-xs font-medium ${term === "short" ? "bg-sage text-cream" : "bg-cream-2 text-ink"}`}>Short</button>
            <button onClick={() => setTerm("long")} className={`flex-1 py-2 rounded-full text-xs font-medium ${term === "long" ? "bg-sage text-cream" : "bg-cream-2 text-ink"}`}>Long</button>
          </div>
        </div>
        <Slider label="Gain amount" value={gain} min={10000} max={10000000} step={10000} format={fmtINR} onChange={setGain} />
      </div>
    </div>
  );
}

function OldVsNewCard() {
  const [income, setIncome] = useState(1500000);
  const [ded80c, setDed80c] = useState(150000);
  const [ded80d, setDed80d] = useState(25000);
  const [hraExempt, setHraExempt] = useState(120000);
  const newRegime = useMemo(() => {
    const t = Math.max(0, income - 75000);
    const slabs: [number, number][] = [[400000, 0], [800000, .05], [1200000, .1], [1600000, .15], [2000000, .2], [2400000, .25], [Infinity, .3]];
    let prev = 0, tax = 0;
    for (const [u, r] of slabs) { tax += Math.max(0, Math.min(t, u) - prev) * r; prev = u; if (t <= u) break; }
    if (income <= 1275000) tax = 0;
    return tax * 1.04;
  }, [income]);
  const oldRegime = useMemo(() => {
    const t = Math.max(0, income - 50000 - ded80c - ded80d - hraExempt);
    const slabs: [number, number][] = [[250000, 0], [500000, .05], [1000000, .2], [Infinity, .3]];
    let prev = 0, tax = 0;
    for (const [u, r] of slabs) { tax += Math.max(0, Math.min(t, u) - prev) * r; prev = u; if (t <= u) break; }
    if (t <= 500000) tax = 0;
    return tax * 1.04;
  }, [income, ded80c, ded80d, hraExempt]);
  const winner = newRegime < oldRegime ? "New" : "Old";
  const save = Math.abs(newRegime - oldRegime);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">Old vs New regime</Chip>
      <div className="mt-3 font-display text-3xl">{winner} saves <span className="text-sage">{fmtINR(save)}</span></div>
      <div className="grid grid-cols-2 gap-3 my-4">
        <div className={`p-3 rounded-2xl ${winner === "New" ? "bg-sage-soft ring-1 ring-sage" : "bg-cream-2"}`}>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">New regime</div>
          <div className="font-mono text-xl">{fmtINR(newRegime)}</div>
        </div>
        <div className={`p-3 rounded-2xl ${winner === "Old" ? "bg-sage-soft ring-1 ring-sage" : "bg-cream-2"}`}>
          <div className="text-[10px] uppercase tracking-widest text-ink-soft">Old regime</div>
          <div className="font-mono text-xl">{fmtINR(oldRegime)}</div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Slider label="Gross income" value={income} min={300000} max={5000000} step={25000} format={fmtFull} onChange={setIncome} />
        <Slider label="80C investments" value={ded80c} min={0} max={150000} step={5000} format={fmtINR} onChange={setDed80c} />
        <Slider label="80D health cover" value={ded80d} min={0} max={100000} step={5000} format={fmtINR} onChange={setDed80d} />
        <Slider label="HRA exempt/yr" value={hraExempt} min={0} max={500000} step={10000} format={fmtINR} onChange={setHraExempt} color="terracotta" />
      </div>
    </div>
  );
}

/* ------- LOANS cluster ------- */
function EmiCard() {
  const [loan, setLoan] = useState(3000000);
  const [rate, setRate] = useState(8.75);
  const [years, setYears] = useState(20);
  const emi = useMemo(() => {
    const r = rate / 100 / 12, n = years * 12;
    if (r === 0) return loan / n;
    return (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }, [loan, rate, years]);
  const totalPaid = emi * years * 12;
  const interest = totalPaid - loan;
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="terracotta">Loan · EMI</Chip>
      <div className="mt-3 font-display text-3xl">{fmtINR(emi)}<span className="text-lg text-ink-soft">/mo</span></div>
      <div className="text-xs text-ink-soft mt-1">Total interest: {fmtINR(interest)} · Total: {fmtINR(totalPaid)}</div>
      <div className="h-2 bg-cream-2 rounded-full overflow-hidden my-4 flex">
        <div className="bg-sage" style={{ width: `${(loan / totalPaid) * 100}%` }} />
        <div className="bg-terracotta" style={{ width: `${(interest / totalPaid) * 100}%` }} />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <Slider label="Loan amount" value={loan} min={100000} max={50000000} step={50000} format={fmtINR} onChange={setLoan} />
        <Slider label="Rate %" value={rate} min={5} max={16} step={0.05} format={(n) => `${n.toFixed(2)}%`} onChange={setRate} />
        <Slider label="Tenure yrs" value={years} min={1} max={30} format={(n) => `${n} yrs`} onChange={setYears} />
      </div>
    </div>
  );
}

function PrepayCard() {
  const [loan, setLoan] = useState(3000000);
  const [rate, setRate] = useState(8.75);
  const [years, setYears] = useState(20);
  const [extra, setExtra] = useState(5000);
  const r = rate / 100 / 12;
  const emi = (loan * r * Math.pow(1 + r, years * 12)) / (Math.pow(1 + r, years * 12) - 1);
  const sim = useMemo(() => {
    const monthsClose = (pmt: number) => {
      let bal = loan, m = 0;
      while (bal > 0 && m < 12 * 60) { bal = bal * (1 + r) - pmt; m++; if (pmt <= bal * r) return 12 * 60; }
      return m;
    };
    const base = monthsClose(emi);
    const withExtra = monthsClose(emi + extra);
    return { base, withExtra, saved: base - withExtra };
  }, [loan, r, emi, extra]);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">Prepayment impact</Chip>
      <div className="mt-3 font-display text-3xl">Close <span className="text-sage">{Math.round(sim.saved / 12)}y {sim.saved % 12}m</span> sooner</div>
      <div className="text-xs text-ink-soft mt-1">EMI {fmtINR(emi)} + extra {fmtINR(extra)}/mo</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Slider label="Loan" value={loan} min={100000} max={50000000} step={50000} format={fmtINR} onChange={setLoan} />
        <Slider label="Rate %" value={rate} min={5} max={16} step={0.05} format={(n) => `${n.toFixed(2)}%`} onChange={setRate} />
        <Slider label="Tenure yrs" value={years} min={1} max={30} format={(n) => `${n} yrs`} onChange={setYears} />
        <Slider label="Extra/mo" value={extra} min={0} max={100000} step={500} format={fmtFull} color="terracotta" onChange={setExtra} />
      </div>
    </div>
  );
}

function FdCard() {
  const [amt, setAmt] = useState(500000);
  const [rate, setRate] = useState(7.25);
  const [years, setYears] = useState(3);
  const mat = amt * Math.pow(1 + rate / 100 / 4, 4 * years);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">FD maturity (quarterly)</Chip>
      <div className="mt-3 font-display text-3xl">Matures at <span className="text-sage">{fmtINR(mat)}</span></div>
      <div className="text-xs text-ink-soft mt-1">Interest: {fmtINR(mat - amt)}</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Slider label="Principal" value={amt} min={5000} max={10000000} step={5000} format={fmtINR} onChange={setAmt} />
        <Slider label="Rate %" value={rate} min={3} max={12} step={0.05} format={(n) => `${n.toFixed(2)}%`} onChange={setRate} />
        <Slider label="Years" value={years} min={0.25} max={10} step={0.25} format={(n) => `${n} yrs`} onChange={setYears} />
      </div>
    </div>
  );
}

/* ------- LIFE cluster ------- */
function InsuranceCard() {
  const [income, setIncome] = useState(120000);
  const [debt, setDebt] = useState(2000000);
  const [cover, setCover] = useState(5000000);
  const need = income * 12 * 12 + debt; // 12x annual + debts
  const gap = Math.max(0, need - cover);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="terracotta">Term-life cover gap</Chip>
      <div className="mt-3 font-display text-3xl">
        {gap > 0 ? <>Gap of <span className="text-terracotta">{fmtINR(gap)}</span></> : <span className="text-sage">You're covered ✓</span>}
      </div>
      <div className="text-xs text-ink-soft mt-1">Ideal cover: {fmtINR(need)} (12× income + debts)</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Slider label="Monthly income" value={income} min={20000} max={1000000} step={5000} format={fmtFull} onChange={setIncome} />
        <Slider label="Loans outstanding" value={debt} min={0} max={30000000} step={100000} format={fmtINR} onChange={setDebt} />
        <Slider label="Current term cover" value={cover} min={0} max={50000000} step={500000} format={fmtINR} color="terracotta" onChange={setCover} />
      </div>
    </div>
  );
}

function SwrCard() {
  const [corpus, setCorpus] = useState(20000000);
  const [spend, setSpend] = useState(80000);
  const [ret, setRet] = useState(9);
  const [inf, setInf] = useState(6);
  const years = useMemo(() => {
    let bal = corpus, y = 0, s = spend * 12;
    while (bal > 0 && y < 80) { bal = bal * (1 + ret / 100) - s; s *= 1 + inf / 100; y++; }
    return y;
  }, [corpus, spend, ret, inf]);
  return (
    <div className="bg-card rounded-3xl p-6 ring-1 ring-ink/5">
      <Chip color="sage">Retirement drawdown</Chip>
      <div className="mt-3 font-display text-3xl">Corpus lasts <span className="text-sage">{years} yrs</span></div>
      <div className="text-xs text-ink-soft mt-1">Spending {fmtINR(spend)}/mo, growing {inf}%/yr</div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Slider label="Corpus at retirement" value={corpus} min={500000} max={200000000} step={500000} format={fmtINR} onChange={setCorpus} />
        <Slider label="Monthly spend" value={spend} min={10000} max={500000} step={2000} format={fmtFull} onChange={setSpend} />
        <Slider label="Return %" value={ret} min={4} max={14} step={0.5} format={(n) => `${n}%`} onChange={setRet} />
        <Slider label="Inflation %" value={inf} min={2} max={12} step={0.5} format={(n) => `${n}%`} color="terracotta" onChange={setInf} />
      </div>
    </div>
  );
}

function ClusterHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-6 mt-14 first:mt-0">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-ink/20" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">{eyebrow}</span>
      </div>
      <h3 className="font-display text-3xl md:text-4xl mt-2">{title}</h3>
      {sub && <p className="text-sm text-ink-soft mt-1 max-w-xl">{sub}</p>}
    </div>
  );
}

function ToolsSection() {
  return (
    <section id="tools" className="py-20 md:py-28 px-4 sm:px-6 bg-cream-2">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          num="04"
          eyebrow="Toolkit"
          color="terracotta"
          title={<>A <span className="italic">preview</span> of the toolkit.</>}
          sub="These are quick tastes. The full planner has 20 modules — allocation, retirement drawdowns, portfolio, expenses, credit cards, documents and more."
        />

        <ClusterHead eyebrow="A · Grow" title="Compound your money" sub="See what monthly investing turns into — and how much you need to hit a number." />
        <div className="grid gap-4 md:gap-5 md:grid-cols-2">
          <SipFvCard />
          <GoalSipCard />
          <LumpsumCard />
        </div>

        <ClusterHead eyebrow="B · Flow" title="In, out, and the runway" sub="Get the take-home right, protect the buffer, claim what's yours." />
        <div className="grid gap-4 md:gap-5 md:grid-cols-2">
          <HraCard />
          <EmergencyCard />
        </div>

        <ClusterHead eyebrow="C · Tax" title="Pay the right amount" sub="Regime comparison, capital gains, quick take-home — no CA needed." />
        <div className="grid gap-4 md:gap-5 md:grid-cols-2">
          <TaxCard />
          <OldVsNewCard />
          <CapGainsCard />
        </div>

        <ClusterHead eyebrow="D · Loans & Home" title="Borrow smarter, own sooner" sub="EMIs, prepayment shortcuts, deposits, and the great rent-vs-buy debate." />
        <div className="grid gap-4 md:gap-5 md:grid-cols-2">
          <EmiCard />
          <PrepayCard />
          <FdCard />
          <RentBuyCard />
        </div>

        <ClusterHead eyebrow="E · Life" title="Cover the what-ifs" sub="Gratuity, term life, and how long your retirement will actually last." />
        <div className="grid gap-4 md:gap-5 md:grid-cols-2">
          <GratuityCard />
          <InsuranceCard />
          <SwrCard />
        </div>

        <div className="mt-14 rounded-3xl bg-ink text-cream p-8 md:p-12 text-center">
          <div className="text-[10px] uppercase tracking-[0.25em] text-cream/60">The full planner</div>
          <h3 className="font-display text-3xl md:text-4xl mt-3 text-balance">
            Want everything? Open <span className="italic text-butter">Vybe Planner.</span>
          </h3>
          <p className="mt-3 max-w-lg mx-auto text-cream/70 text-sm md:text-base">
            Twenty modules organised into five tabs — Home, Plan, Track, Discover, More. Allocate monthly savings across asset classes, tune returns per asset, run multiple FIRE numbers, review portfolios, log expenses, cards & documents.
          </p>
          <Link
            to="/app"
            className="inline-block mt-6 bg-terracotta text-cream text-sm font-semibold px-6 py-3 rounded-full hover:bg-butter hover:text-ink transition-colors"
          >
            Launch the planner →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ 05 · WRAPPED + FUTURE ME ------------------------ */
function WrappedSection() {
  const [futureAge, setFutureAge] = useState(60);
  const currentAge = 28;
  const years = futureAge - currentAge;
  const projected = 500000 * Math.pow(1.12, years) + 30000 * 12 * ((Math.pow(1.12, years) - 1) / 0.12);

  return (
    <section id="wrapped" className="py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          num="05"
          eyebrow="Celebrate"
          title={<>Your year, <span className="italic">wrapped.</span></>}
          sub="Because progress deserves a poster."
        />

        {/* wrapped card */}
        <div className="bg-gradient-to-br from-sage to-ink text-cream rounded-[32px] p-8 md:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-terracotta/25 blur-3xl -mr-20 -mt-20" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-70">Vybe Wrapped · 2026</span>
              <span className="text-xs opacity-70">for @you</span>
            </div>
            <h3 className="font-display text-4xl md:text-6xl mt-6 leading-tight">
              You were a<br /><span className="italic text-sage-glow">Freedom Seeker.</span>
            </h3>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                ["Net worth grew", "+24.2%"],
                ["Tax saved", "₹84,200"],
                ["FIRE days closer", "148"],
                ["Top spend mood", "Stressed ⚠️"],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-white/15 pt-3">
                  <div className="text-[10px] uppercase tracking-widest opacity-60">{k}</div>
                  <div className="font-display text-2xl mt-1">{v}</div>
                </div>
              ))}
            </div>
            <button className="mt-8 bg-cream text-ink text-sm font-semibold px-5 py-3 rounded-full hover:scale-105 transition-transform">
              Share my wrap ↗
            </button>
          </div>
        </div>

        {/* future me */}
        <div className="mt-10 bg-card rounded-3xl p-6 md:p-8 ring-1 ring-ink/5">
          <div className="flex items-start gap-5 flex-wrap">
            <div className="size-24 rounded-2xl bg-gradient-to-br from-butter to-terracotta grid place-items-center text-4xl shrink-0">
              🧓
            </div>
            <div className="flex-1 min-w-[200px]">
              <Chip color="terracotta">Future me</Chip>
              <div className="font-display text-3xl md:text-4xl mt-3">
                At {futureAge}, you're sitting on <span className="text-sage">{fmtINR(projected)}</span>.
              </div>
              <p className="text-sm text-ink-soft mt-2">
                If you keep investing ₹30,000/mo at 12% return from age 28.
              </p>
              <div className="mt-6">
                <Slider label="Look ahead to age" value={futureAge} min={35} max={75} format={(n) => `${n} yrs`} onChange={setFutureAge} />
              </div>
            </div>
          </div>
        </div>

        {/* three pillars */}
        <div className="mt-16 grid md:grid-cols-3 gap-4">
          {[
            { t: "Understand", e: "🧭", d: "Net worth, mood, spending patterns — read at a glance." },
            { t: "Improve", e: "🌱", d: "FIRE, tax, insurance gaps, daily nudges you actually enjoy." },
            { t: "Celebrate", e: "🎉", d: "Streaks, wrapped, badges, shareables. Money made joyful." },
          ].map((p) => (
            <div key={p.t} className="bg-card p-6 rounded-3xl ring-1 ring-ink/5">
              <div className="text-3xl">{p.e}</div>
              <div className="font-display text-2xl mt-3">{p.t}</div>
              <p className="text-sm text-ink-soft mt-2">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------ FOOTER ------------------------ */
function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-2 px-6 py-12">
      <div className="max-w-3xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="font-display text-3xl text-sage">vybe<span className="text-terracotta">.</span> money</div>
          <p className="text-sm text-ink-soft mt-2 max-w-sm">
            The first financial home that treats your wealth like a living, breathing identity.
            Built in India. Runs on your device. Yours forever.
          </p>
        </div>
        <div className="text-xs text-ink-soft space-y-1">
          <div>vybemoney.co.in</div>
          <div>© {new Date().getFullYear()} · Not financial advice</div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------ PLANNER (embedded full app) ------------------------ */
function PlannerSection() {
  return (
    <section id="planner" className="px-3 sm:px-6 pt-10 pb-16 md:pt-16 md:pb-24 bg-cream">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 md:mb-10">
          <span className="font-mono text-[11px] tracking-widest text-sage">◐ 02 · PLANNER</span>
          <h2 className="font-display text-4xl md:text-6xl mt-3 text-balance">
            All your money, <span className="italic text-terracotta">one calm surface.</span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-ink-soft text-sm md:text-base">
            Tap a tab to switch. Home, Plan, Track, Discover, More — twenty modules from allocation and retirement drawdowns to expenses, cards and documents. Everything lives on your device.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden ring-1 ring-ink/10 bg-cream shadow-[0_20px_60px_-30px_rgba(20,32,26,0.35)]">
          <iframe
            src="/app.html"
            title="Vybe Planner"
            className="block w-full border-0 bg-cream"
            style={{ height: "min(88vh, 1000px)", minHeight: 620 }}
            loading="lazy"
          />
        </div>

        <p className="text-center text-[11px] text-ink-soft mt-4">
          Prefer full-screen? <a href="/app.html" target="_blank" rel="noreferrer" className="underline hover:text-sage">Open the planner in a new tab ↗</a>
        </p>
      </div>
    </section>
  );
}

/* ------------------------ PAGE ------------------------ */
function Vybe() {
  return (
    <div className="min-h-screen bg-cream text-ink selection:bg-sage/20">
      <TopNav />
      <Hero />
      <PlannerSection />
      <TodaySection />
      <FlowSection />
      <FreedomSection />
      <ToolsSection />
      <WrappedSection />
      <Footer />
    </div>
  );
}

