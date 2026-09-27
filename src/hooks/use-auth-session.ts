import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function useAuthSession() {
  const [signedIn, setSignedIn] = useState(false);
  const [firstName, setFirstName] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!live) return;
      const user = data.session?.user;
      setSignedIn(Boolean(user));
      setFirstName(user ? String(user.user_metadata?.full_name ?? user.user_metadata?.name ?? "").trim().split(/\s+/)[0] || null : null);
      setReady(true);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user;
      setSignedIn(Boolean(user));
      setFirstName(user ? String(user.user_metadata?.full_name ?? user.user_metadata?.name ?? "").trim().split(/\s+/)[0] || null : null);
      setReady(true);
    });
    return () => {
      live = false;
      data.subscription.unsubscribe();
    };
  }, []);

  return { signedIn, ready, firstName };
}