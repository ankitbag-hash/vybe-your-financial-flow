import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "Your account — Vybe Money" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [createdAt, setCreatedAt] = useState<string>("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        setEmail(data.user.email ?? "");
        setCreatedAt(data.user.created_at ?? "");
      }
    });
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/auth", replace: true });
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
        <p className="text-sm text-ink-soft mb-8">Manage your Vybe Money profile and data.</p>

        <div className="bg-white border border-line rounded-2xl p-6 shadow-sm space-y-4">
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

          <div className="pt-4 border-t border-line">
            <button
              onClick={signOut}
              className="rounded-lg border border-line px-4 py-2 text-sm hover:bg-cream transition"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
