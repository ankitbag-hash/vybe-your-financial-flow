import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";

const SITE = "https://vybemoney.co.in";
const PATH = "/life-os";
const TITLE = "Financial Life OS — Vault, Nominees & Important Dates | Vybe Money";
const DESC =
  "Your private Financial Life OS: on-device vault for accounts, insurance, nominees, important dates and documents. Nothing leaves your browser — export a JSON backup anytime.";

export const Route = createFileRoute("/life-os")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE}${PATH}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: `${SITE}${PATH}` }],
  }),
  component: LifeOS,
});

type Account = { id: string; kind: string; institution: string; nickname: string; nominee: string; notes: string };
type Policy = { id: string; kind: string; provider: string; policyNo: string; sumInsured: string; renewal: string; nominee: string };
type ImportantDate = { id: string; label: string; date: string; notes: string };
type Doc = { id: string; label: string; location: string; expiry: string };

type Vault = {
  accounts: Account[];
  policies: Policy[];
  dates: ImportantDate[];
  docs: Doc[];
  emergencyContact: string;
  locker: string;
  willLocation: string;
  updatedAt: string;
};

const KEY = "vybe-life-os-v1";
const EMPTY: Vault = {
  accounts: [],
  policies: [],
  dates: [],
  docs: [],
  emergencyContact: "",
  locker: "",
  willLocation: "",
  updatedAt: "",
};

const uid = () => Math.random().toString(36).slice(2, 10);

function load(): Vault {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return EMPTY;
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return EMPTY;
  }
}

function LifeOS() {
  const [v, setV] = useState<Vault>(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setV(load());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const next = { ...v, updatedAt: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(next));
  }, [v, hydrated]);

  const completeness = useMemo(() => {
    let score = 0;
    if (v.accounts.length) score += 20;
    if (v.policies.length) score += 20;
    if (v.dates.length) score += 15;
    if (v.docs.length) score += 15;
    if (v.emergencyContact.trim()) score += 10;
    if (v.willLocation.trim()) score += 10;
    if (v.locker.trim()) score += 10;
    return score;
  }, [v]);

  const upcoming = useMemo(() => {
    const now = Date.now();
    const soon = now + 1000 * 60 * 60 * 24 * 60;
    return [
      ...v.dates.map((d) => ({ label: d.label, date: d.date, kind: "Date" })),
      ...v.policies.filter((p) => p.renewal).map((p) => ({ label: `${p.provider} renewal`, date: p.renewal, kind: "Policy" })),
      ...v.docs.filter((d) => d.expiry).map((d) => ({ label: `${d.label} expiry`, date: d.expiry, kind: "Doc" })),
    ]
      .filter((x) => x.date && !Number.isNaN(new Date(x.date).getTime()))
      .filter((x) => {
        const t = new Date(x.date).getTime();
        return t >= now - 1000 * 60 * 60 * 24 * 7 && t <= soon;
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [v]);

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(v, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vybe-life-os-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      setV({ ...EMPTY, ...parsed });
    } catch {
      alert("Could not read this file.");
    }
  };

  const clearAll = () => {
    if (confirm("Wipe your local Life OS vault? This cannot be undone.")) setV(EMPTY);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="mx-auto max-w-6xl px-6 py-8 flex items-center justify-between">
        <Link to="/" className="font-display text-xl">Vybe Money</Link>
        <nav className="flex gap-4 text-sm text-ink-soft">
          <Link to="/coach">AI coach</Link>
          <Link to="/what-if">What-if</Link>
          <Link to="/playbooks">Playbooks</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-6 pb-6">
        <p className="text-xs uppercase tracking-widest text-ink-soft">Financial Life OS</p>
        <h1 className="font-display text-4xl md:text-5xl mt-2">Everything your family would need — in one calm place.</h1>
        <p className="text-ink-soft mt-3 max-w-2xl">
          Accounts, insurance, nominees, important dates, document locations. Stored only on this device. Export a JSON backup anytime and keep a copy with someone you trust.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-ink/10 p-5">
            <div className="text-sm text-ink-soft">Completeness</div>
            <div className="mt-2 text-3xl font-display">{completeness}%</div>
            <div className="mt-3 h-2 rounded-full bg-ink/10 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-terracotta to-sage" style={{ width: `${completeness}%` }} />
            </div>
          </div>
          <div className="rounded-2xl border border-ink/10 p-5">
            <div className="text-sm text-ink-soft">Coming up (next 60 days)</div>
            {upcoming.length === 0 ? (
              <div className="mt-2 text-ink-soft text-sm">Nothing scheduled. Add renewals or important dates below.</div>
            ) : (
              <ul className="mt-2 space-y-1 text-sm">
                {upcoming.slice(0, 4).map((u, i) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span className="truncate">{u.label}</span>
                    <span className="text-ink-soft">{new Date(u.date).toLocaleDateString("en-IN")}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="rounded-2xl border border-ink/10 p-5 flex flex-col gap-2">
            <div className="text-sm text-ink-soft">Backup</div>
            <button onClick={exportJson} className="rounded-full bg-ink text-canvas px-4 py-2 text-sm">Export JSON</button>
            <label className="rounded-full border border-ink/20 px-4 py-2 text-sm text-center cursor-pointer">
              Import JSON
              <input type="file" accept="application/json" className="hidden" onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importJson(f);
              }} />
            </label>
            <button onClick={clearAll} className="text-xs text-ink-soft underline mt-1">Wipe vault</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-6 grid gap-6 md:grid-cols-2">
        <VaultCard title="Emergency contact" hint="Name + phone your family should call first.">
          <textarea
            className="w-full min-h-[80px] rounded-xl border border-ink/15 bg-transparent p-3 text-sm"
            value={v.emergencyContact}
            onChange={(e) => setV({ ...v, emergencyContact: e.target.value })}
          />
        </VaultCard>
        <VaultCard title="Locker & will" hint="Which bank locker? Where is the physical/registered will?">
          <input
            className="w-full rounded-xl border border-ink/15 bg-transparent p-3 text-sm"
            placeholder="Bank locker location & number"
            value={v.locker}
            onChange={(e) => setV({ ...v, locker: e.target.value })}
          />
          <input
            className="w-full mt-2 rounded-xl border border-ink/15 bg-transparent p-3 text-sm"
            placeholder="Will — location, executor name"
            value={v.willLocation}
            onChange={(e) => setV({ ...v, willLocation: e.target.value })}
          />
        </VaultCard>
      </section>

      <ListSection<Account>
        title="Accounts"
        subtitle="Bank, broker, mutual fund folios, EPF, PPF, NPS."
        rows={v.accounts}
        onChange={(rows) => setV({ ...v, accounts: rows })}
        empty={{ id: "", kind: "Bank", institution: "", nickname: "", nominee: "", notes: "" }}
        fields={[
          { key: "kind", label: "Type", placeholder: "Bank / Broker / MF / EPF / NPS" },
          { key: "institution", label: "Institution", placeholder: "HDFC / Zerodha / Kuvera" },
          { key: "nickname", label: "Nickname / last 4", placeholder: "Salary • 1234" },
          { key: "nominee", label: "Nominee", placeholder: "Name + % share" },
          { key: "notes", label: "Notes", placeholder: "Joint holder, mandate" },
        ]}
      />

      <ListSection<Policy>
        title="Insurance policies"
        subtitle="Term life, health, motor. Track renewals so nothing lapses."
        rows={v.policies}
        onChange={(rows) => setV({ ...v, policies: rows })}
        empty={{ id: "", kind: "Term", provider: "", policyNo: "", sumInsured: "", renewal: "", nominee: "" }}
        fields={[
          { key: "kind", label: "Type", placeholder: "Term / Health / Motor" },
          { key: "provider", label: "Provider", placeholder: "HDFC Ergo" },
          { key: "policyNo", label: "Policy #", placeholder: "" },
          { key: "sumInsured", label: "Sum insured (₹)", placeholder: "1,00,00,000" },
          { key: "renewal", label: "Renewal date", type: "date" },
          { key: "nominee", label: "Nominee", placeholder: "" },
        ]}
      />

      <ListSection<ImportantDate>
        title="Important dates"
        subtitle="SIP renewals, FD maturities, advance tax, EMI resets, birthdays."
        rows={v.dates}
        onChange={(rows) => setV({ ...v, dates: rows })}
        empty={{ id: "", label: "", date: "", notes: "" }}
        fields={[
          { key: "label", label: "What", placeholder: "Advance tax Q3" },
          { key: "date", label: "When", type: "date" },
          { key: "notes", label: "Notes", placeholder: "Amount, reference" },
        ]}
      />

      <ListSection<Doc>
        title="Documents"
        subtitle="PAN, Aadhaar, passport, property papers, degree certificates."
        rows={v.docs}
        onChange={(rows) => setV({ ...v, docs: rows })}
        empty={{ id: "", label: "", location: "", expiry: "" }}
        fields={[
          { key: "label", label: "Document", placeholder: "Passport" },
          { key: "location", label: "Where it's kept", placeholder: "Home locker / cloud drive" },
          { key: "expiry", label: "Expiry (if any)", type: "date" },
        ]}
      />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-2xl border border-ink/10 p-6 bg-ink/[0.02]">
          <h2 className="font-display text-2xl">Privacy — the honest version</h2>
          <p className="text-ink-soft mt-2 text-sm">
            This vault is stored in your browser's localStorage on this device only. Clearing browser data or switching devices wipes it. Export a JSON backup and store it somewhere your executor can find. Vybe Money never sees these numbers.
          </p>
        </div>
      </section>
    </div>
  );
}

function VaultCard({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-ink/10 p-5">
      <div className="font-display text-lg">{title}</div>
      <div className="text-xs text-ink-soft mb-3">{hint}</div>
      {children}
    </div>
  );
}

type Field<T> = { key: keyof T & string; label: string; placeholder?: string; type?: string };

function ListSection<T extends { id: string }>({
  title,
  subtitle,
  rows,
  onChange,
  empty,
  fields,
}: {
  title: string;
  subtitle: string;
  rows: T[];
  onChange: (rows: T[]) => void;
  empty: T;
  fields: Field<T>[];
}) {
  const add = () => onChange([...rows, { ...empty, id: uid() } as T]);
  const update = (id: string, patch: Partial<T>) =>
    onChange(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  const remove = (id: string) => onChange(rows.filter((r) => r.id !== id));

  return (
    <section className="mx-auto max-w-6xl px-6 py-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="font-display text-2xl">{title}</h2>
          <p className="text-ink-soft text-sm">{subtitle}</p>
        </div>
        <button onClick={add} className="rounded-full bg-ink text-canvas px-4 py-2 text-sm">+ Add</button>
      </div>

      {rows.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-ink/15 p-6 text-sm text-ink-soft text-center">
          Nothing here yet. Tap + Add to create your first entry.
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="rounded-2xl border border-ink/10 p-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3 relative">
              {fields.map((f) => (
                <label key={f.key} className="text-xs text-ink-soft flex flex-col gap-1">
                  {f.label}
                  <input
                    type={f.type ?? "text"}
                    placeholder={f.placeholder}
                    value={(r[f.key] as string) ?? ""}
                    onChange={(e) => update(r.id, { [f.key]: e.target.value } as Partial<T>)}
                    className="rounded-lg border border-ink/15 bg-transparent p-2 text-sm text-ink"
                  />
                </label>
              ))}
              <button
                onClick={() => remove(r.id)}
                className="absolute top-3 right-3 text-xs text-ink-soft hover:text-terracotta"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
