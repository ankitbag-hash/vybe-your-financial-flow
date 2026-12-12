import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { usePlanner } from "@/planner/store";
import { toast } from "sonner";
import { PrivacyToggle } from "@/components/PrivacyToggle";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "Your account — Vybe Money" },
      { name: "description", content: "Manage your private Vybe Money account and saved plan." },
      { property: "og:title", content: "Your account — Vybe Money" },
      { property: "og:description", content: "Manage your private Vybe Money account and saved plan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const resetAll = usePlanner((s) => s.resetAll);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;
      setUserId(data.user.id);
      setEmail(data.user.email ?? "");
      setCreatedAt(data.user.created_at ?? "");

      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", data.user.id)
        .maybeSingle();
      if (profile?.display_name) setDisplayName(profile.display_name);
    })();
  }, []);

  async function saveProfile() {
    if (!userId) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .upsert({ id: userId, display_name: displayName || null }, { onConflict: "id" });
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profile updated");
  }

  async function signOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
  }

  async function wipeCloudData() {
    if (!userId) return;
    if (!confirm("Delete everything saved to your account: your plan, card planner, monthly snapshots, score history, Ask chats and email settings? This can't be undone.")) return;
    // 12 Dec (privacy page): remove every table that holds this person's data; each one allows owners to delete their own rows
    const tables = ["planner_state", "card_planner_state", "monthly_financial_snapshots", "score_history", "ask_messages", "ask_threads", "digest_optins"] as const;
    for (const t of tables) {
      const { error } = await supabase.from(t).delete().eq("user_id", userId);
      if (error) return toast.error(`Could not delete ${t.replace(/_/g, " ")}: ${error.message}`);
    }
    resetAll();
    toast.success("Everything saved to your account is deleted. To close the sign-in itself, email contact@vybemoney.co.in.");
  }

  return (
    <div className="min-h-screen bg-cream text-ink px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Link to="/" className="font-display text-2xl text-sage">
            vybe<span className="text-terracotta">.</span>
          </Link>
          <Link to="/" className="text-sm text-ink-soft hover:text-ink">← Home</Link>
        </div>

        <h1 className="font-display text-3xl mb-2">Your account</h1>
        <p className="text-sm text-ink-soft mb-8">Your planner data syncs automatically across devices.</p>

        <div className="bg-white border border-line rounded-2xl p-6 shadow-sm space-y-5">
          <div>
            <label className="text-[10px] uppercase tracking-widest text-ink-soft font-mono">Display name</label>
            <div className="mt-2 flex gap-2">
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your name"
                className="flex-1 rounded-lg border border-line px-3 py-2 text-sm bg-cream/40 focus:outline-none focus:ring-2 focus:ring-sage/40"
              />
              <button
                onClick={saveProfile}
                disabled={saving}
                className="rounded-lg bg-sage text-white px-4 py-2 text-sm hover:bg-sage/90 transition disabled:opacity-50"
              >
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-line pt-4">
            <div><div className="text-sm font-medium">Privacy mode</div><p className="mt-1 text-xs text-ink-soft">Blur rupee amounts throughout your plan.</p></div>
            <PrivacyToggle compact />
          </div>

          <div>
            <div className="text-[10px] uppercase tracking-widest text-ink-soft font-mono">Email</div>
            <div className="mt-1 text-sm">{email || "—"}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest text-ink-soft font-mono">Member since</div>
            <div className="mt-1 text-sm">
              {createdAt ? new Date(createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }) : "—"}
            </div>
          </div>

          <div className="pt-4 border-t border-line flex flex-wrap gap-2">
            <button
              onClick={signOut}
              className="rounded-lg border border-line px-4 py-2 text-sm hover:bg-cream transition"
            >
              Sign out
            </button>
            <button
              onClick={wipeCloudData}
              className="rounded-lg border border-terracotta/40 text-terracotta px-4 py-2 text-sm hover:bg-terracotta/10 transition"
            >
              Delete everything saved to my account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
