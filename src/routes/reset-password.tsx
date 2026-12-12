import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Reset password — Vybe Money" },
      { name: "description", content: "Choose a new password for your private Vybe Money account." },
      { property: "og:title", content: "Reset password — Vybe Money" },
      { property: "og:description", content: "Choose a new password for your Vybe Money account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Supabase auth-helpers set the session from the hash automatically.
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY" || event === "SIGNED_IN") setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setReady(true);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Password updated");
    navigate({ to: "/", replace: true });
  }

  return (
    <div className="min-h-screen bg-cream text-ink flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-display text-3xl text-sage">
            vybe<span className="text-terracotta">.</span>
          </Link>
          <h1 className="mt-4 text-xl font-semibold">Set a new password</h1>
        </div>
        <form
          onSubmit={submit}
          className="bg-white border border-line rounded-2xl p-6 shadow-sm space-y-4"
        >
          {!ready && (
            <p className="text-sm text-ink-soft">
              Open this page from the password reset email link. Waiting for a valid session…
            </p>
          )}
          <div>
            <label htmlFor="new-password" className="text-xs font-medium text-ink-soft">New password</label>
            <input
              id="new-password"
              autoComplete="new-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !ready}
            className="w-full rounded-lg bg-sage text-white text-sm font-medium py-2.5 hover:bg-sage/90 transition disabled:opacity-60"
          >
            {loading ? "Updating…" : "Update password"}
          </button>
        </form>
      </div>
    </div>
  );
}
