import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const searchSchema = z.object({
  redirect: z.string().optional(),
  tab: z.enum(["signin", "signup", "magic", "forgot"]).optional(),
});

export const Route = createFileRoute("/auth")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Sign in — Vybe Money" },
      {
        name: "description",
        content: "Sign in or create your Vybe Money account to sync your financial plan across devices.",
      },
      { property: "og:title", content: "Sign in — Vybe Money" },
      { property: "og:description", content: "Sign in to sync your private financial plan across devices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AuthPage,
});

type Tab = "signin" | "signup" | "magic" | "forgot";

function AuthPage() {
  const search = useSearch({ from: "/auth" });
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>(search.tab ?? "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already signed in
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        const destination = safeRedirect(search.redirect);
        if (destination.startsWith('/creditcardplanner')) window.location.assign(destination);
        else navigate({ to: destination as string, replace: true });
      }
    });
  }, [navigate, search.redirect]);

  const dest = safeRedirect(search.redirect);
  const isCardPlanner = dest.startsWith('/creditcardplanner');
  const emailRedirectTo = dest === '/' ? windowOrigin() : `${windowOrigin()}/auth?redirect=${encodeURIComponent(dest)}`;

  async function handleGoogle() {
    setLoading(true);
    try {
      const redirectPath = dest === "/" ? "/auth" : `/auth?redirect=${encodeURIComponent(dest)}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}${redirectPath}`,
        },
      });
      if (error) {
        console.error(error);
        toast.error(error.message || "Google sign-in failed");
        return;
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (tab === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) return toast.error(error.message);
        toast.success("Welcome back");
        if (isCardPlanner) window.location.assign(dest);
        else navigate({ to: dest as string, replace: true });
      } else if (tab === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo },
        });
        if (error) return toast.error(error.message);
        toast.success("Check your email to confirm your account.");
      } else if (tab === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo },
        });
        if (error) return toast.error(error.message);
        toast.success("Magic link sent — check your email.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) return toast.error(error.message);
        toast.success("Password reset email sent.");
      }
    } finally {
      setLoading(false);
    }
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "signin", label: "Sign in" },
    { id: "signup", label: "Sign up" },
    { id: "magic", label: "Magic link" },
    { id: "forgot", label: "Forgot" },
  ];

  return (
    <div className="min-h-screen bg-cream text-ink flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="font-display text-3xl text-sage">
            vybe<span className="text-terracotta">.</span>
          </Link>
          <p className="mt-3 text-sm text-ink">
            {isCardPlanner ? 'Sign in to save your card planner to your VybeMoney account and use it on any device.' : 'Sign in with Google to keep your plan on all your devices.'}
          </p>
          <p className="mt-2 text-xs text-ink-soft leading-relaxed max-w-sm mx-auto">
            {isCardPlanner ? 'Your cards, spends, reminders, vouchers and settings are saved to your account, where only you can read them. We never ask for card numbers.' : "🔒 Signing in saves your plan to your account so it follows you across devices. It is kept private to you, and we never ask for bank logins."}
          </p>
        </div>

        <div className="bg-white border border-line rounded-2xl p-6 shadow-sm">
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 border border-line rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-cream transition"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <div className="my-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-ink-soft">
            <div className="h-px flex-1 bg-line" /> or <div className="h-px flex-1 bg-line" />
          </div>

          <div className="flex gap-1 mb-4 text-xs">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex-1 rounded-md px-2 py-1.5 transition ${
                  tab === t.id ? "bg-sage text-white" : "text-ink-soft hover:bg-cream"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-medium text-ink-soft">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                placeholder="you@example.com"
              />
            </div>
            {(tab === "signin" || tab === "signup") && (
              <div>
                <label className="text-xs font-medium text-ink-soft">Password</label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sage/40"
                  placeholder="••••••••"
                />
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-sage text-white text-sm font-medium py-2.5 hover:bg-sage/90 transition disabled:opacity-60"
            >
              {loading
                ? "Please wait…"
                : tab === "signin"
                  ? "Sign in"
                  : tab === "signup"
                    ? "Create account"
                    : tab === "magic"
                      ? "Send magic link"
                      : "Send reset email"}
            </button>
          </form>
          {isCardPlanner && <p className="mt-4 text-center text-xs text-ink-soft"><a href="/creditcardplanner/" className="hover:text-ink">Continue as a guest</a></p>}

          <p className="mt-4 text-center text-xs text-ink-soft">
            <Link to="/" className="hover:text-ink">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function safeRedirect(value: string | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  return value;
}

function windowOrigin(): string {
  return typeof window === 'undefined' ? '' : window.location.origin;
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}
