import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Client-only header affordance. Renders "Sign in" for guests
 * or an "Account" link for signed-in users. Avoids SSR
 * hydration mismatch by only rendering after mount.
 */
export function AuthMenu() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setEmail(session?.user.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!mounted) {
    return <span className="text-[10px] font-mono uppercase tracking-widest text-ink-soft">on-device</span>;
  }

  if (email) {
    return (
      <Link
        to="/account"
        className="text-xs font-medium text-ink hover:text-sage transition"
      >
        Account
      </Link>
    );
  }

  return (
    <Link
      to="/auth"
      className="text-xs font-medium text-sage hover:text-sage/80 transition"
    >
      Sign in →
    </Link>
  );
}
