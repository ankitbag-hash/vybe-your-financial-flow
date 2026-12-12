import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { AuthMenu } from "@/components/AuthMenu";
import { PlainToggle } from "@/components/PlainToggle";
import { usePlanner } from "@/planner/store";
import { PrivacyToggle } from "@/components/PrivacyToggle";

/**
 * Premium, restrained header. Four entries plus one always-visible CTA.
 * Every tool is grouped under Tools by intent — nothing lives in the bar.
 */
type Item = { to: string; label: string; sub: string; plain?: boolean };
const TOOL_GROUPS: { group: string; items: Item[] }[] = [
  {
    group: "Plan",
    items: [
      { to: "/plan", label: "Planner", sub: "Your whole picture" },
      { to: "/budget-planner", label: "Budget", sub: "Where it actually goes" },
      { to: "/sip-calculator", label: "SIP", sub: "Monthly saving, compounded" },
      { to: "/fire-calculator", label: "FIRE", sub: "The month you're free" },
      { to: "/retirement-calculator", label: "Retirement", sub: "Retire on your terms" },
      { to: "/tax-planner", label: "Tax", sub: "Old vs new, decided" },
    ],
  },
  {
    group: "Track",
    items: [
      { to: "/net-worth-calculator", label: "Net worth", sub: "Know your number" },
      { to: "/investment-tracker", label: "Portfolio", sub: "Watch it grow" },
      { to: "/score-history", label: "Score history", sub: "How yours has moved" },
      { to: "/household", label: "Household", sub: "Two people, one score" },
    ],
  },
  {
    group: "Decide",
    items: [
      { to: "/what-if", label: "What-if", sub: "Change one thing" },
      { to: "/decide", label: "Decision engine", sub: "Buy vs rent, sell vs hold" },
      { to: "/coach", label: "Money coach", sub: "Ask a plain question" },
      { to: "/credit-cards", label: "Card rewards", sub: "What your spends earn" },
      { to: "/creditcardplanner/", label: "Card planner", sub: "Which card earns most", plain: true },
    ],
  },
];

const LEARN: Item[] = [
  { to: "/learn", label: "Money explained", sub: "Short lessons" },
  { to: "/playbooks", label: "Playbooks", sub: "Step-by-step guides" },
  { to: "/methodology", label: "How the score works", sub: "Every weight, in the open" },
];

const linkCls =
  "rounded-[10px] px-3 py-2 text-[14px] text-ink-soft transition-colors hover:text-ink";

function Dropdown({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);
  return (
    <div ref={ref} className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onMouseEnter={() => setOpen(true)}
        className={`${linkCls} inline-flex items-center gap-1`}
      >
        {label}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} strokeWidth={1.75} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2 ${wide ? "w-[44rem]" : "w-72"}`}
          >
            <div onClick={() => setOpen(false)} className="rounded-2xl border border-line bg-cream p-3 shadow-lift">
              {children}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function ItemLink({ i, onClick }: { i: Item; onClick?: () => void }) {
  const cls = "block rounded-xl px-3 py-2.5 transition-colors hover:bg-cream-2 focus-visible:bg-cream-2 focus-visible:outline-none";
  if (i.plain) return (
    <a href={i.to} onClick={onClick} className={cls}>
      <span className="block text-[14px] text-ink">{i.label}</span>
      <span className="block text-[12px] text-ink-soft">{i.sub}</span>
    </a>
  );
  return (
    <Link to={i.to} onClick={onClick} className={cls}>
      <span className="block text-[14px] text-ink">{i.label}</span>
      <span className="block text-[12px] text-ink-soft">{i.sub}</span>
    </Link>
  );
}

export function MarketingNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const hasPlan = usePlanner((s) => s.userTouched);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-masthead sticky top-0 z-40 bg-cream ${scrolled ? "is-scrolled" : ""}`}>
      <div className="page-wrap grid min-h-16 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 lg:gap-y-0 sm:px-6">
        <div className="col-span-2 flex min-w-0 items-center gap-2 pt-2 lg:col-span-1 lg:pt-0">
          <Link to="/" className="font-display text-[26px] leading-none text-ink" aria-label="Vybe Money home">
            vybe<span className="text-sage">.</span>
          </Link>
          <span className="whitespace-nowrap rounded-full border border-line px-2 py-1 font-sans text-[10px] leading-tight text-ink-soft">Beta · work in progress</span>
        </div>

         <nav className="hidden items-center justify-center gap-2 lg:flex" aria-label="Main">
          <Link to="/vybe-score" className={linkCls} activeProps={{ className: "text-ink" }}>Vybe Score</Link>
          <Link to="/plan" className={linkCls} activeProps={{ className: "text-ink" }}>Plan</Link>
          <Dropdown label="Tools" wide>
            <div className="grid grid-cols-4 gap-1 divide-x divide-line">
              {[...TOOL_GROUPS, { group: "Learn", items: LEARN }].map((g) => (
                <div key={g.group}>
                  <div className="px-3 pb-1 pt-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">{g.group}</div>
                  {g.items.map((i) => <ItemLink key={i.to} i={i} />)}
                </div>
              ))}
            </div>
          </Dropdown>
          <Dropdown label="Learn">
            {LEARN.map((i) => <ItemLink key={i.to} i={i} />)}
          </Dropdown>
        </nav>

        <div className="col-span-3 row-start-2 flex items-center justify-end gap-3 pb-2 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:pb-0">
          <div className="hidden lg:block"><PlainToggle /></div>
          <a
            href="/creditcardplanner/"
            className="inline-flex h-11 items-center rounded-[10px] border border-line px-4 text-[13px] text-ink-soft transition-colors hover:text-ink"
          >
            Card planner
          </a>
          <div className="hidden sm:block"><AuthMenu /></div>
          <Link
            to={hasPlan ? "/plan" : "/"}
            hash={hasPlan ? "chapter-1" : "score"}
            className="inline-flex h-11 items-center rounded-[10px] bg-accent-forest px-4 text-[13px] font-medium text-cream sm:px-5 sm:text-[14px]"
          >
            {hasPlan ? "My plan" : "Check my Vybe Score"}
          </Link>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
             className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] text-ink lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" strokeWidth={1.5} /> : <Menu className="h-5 w-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
             className="fixed inset-0 top-16 z-40 bg-ink/30 lg:hidden"
            aria-hidden
          />
        ) : null}
        {open ? (
          <motion.div
            key="sheet"
            initial={reduce ? false : { y: "100%" }}
            animate={{ y: 0 }}
            exit={reduce ? undefined : { y: "100%" }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
             className="fixed inset-x-0 bottom-0 z-50 max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-line bg-cream shadow-lift lg:hidden"
            role="dialog"
            aria-label="Menu"
          >
            <div className="sticky top-0 flex items-center justify-between bg-cream px-5 pb-2 pt-3">
              <span className="mx-auto h-1 w-10 rounded-full bg-line" aria-hidden />
            </div>
            <div className="px-4 pt-1">
               <Link to={hasPlan ? "/plan" : "/"} hash={hasPlan ? "chapter-1" : "score"} className="btn-primary w-full">{hasPlan ? "My plan" : "Check My Vybe Score →"}</Link>
            </div>
            <nav className="px-4 pb-10 pt-5" aria-label="Mobile">
              <div className="grid grid-cols-2 gap-2">
                <Link to="/vybe-score" className="rounded-2xl border border-line px-4 py-4 text-[15px] text-ink">Vybe Score</Link>
                <Link to="/plan" className="rounded-2xl border border-line px-4 py-4 text-[15px] text-ink">Plan</Link>
              </div>
              <a href="/creditcardplanner/" className="mt-2 flex min-h-[48px] items-center justify-between rounded-2xl border border-line px-4 text-[15px] text-ink">Credit Card Planner<span aria-hidden>→</span></a>
              {[...TOOL_GROUPS, { group: "Learn", items: LEARN }].map((g) => (
                <div key={g.group} className="mt-6">
                  <div className="px-1 pb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink-soft">{g.group}</div>
                  <div className="grid grid-cols-2 gap-x-2 border-t border-line">
                    {g.items.map((i) => i.plain ? (
                      <a key={i.to} href={i.to} className="flex min-h-[48px] items-center border-b border-line px-1 text-[15px] text-ink">
                        {i.label}
                      </a>
                    ) : (
                      <Link key={i.to} to={i.to} className="flex min-h-[48px] items-center border-b border-line px-1 text-[15px] text-ink">
                        {i.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="mt-6 flex items-center justify-between gap-3">
                <AuthMenu />
                <div className="flex items-center gap-2"><PrivacyToggle compact /><PlainToggle /></div>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
