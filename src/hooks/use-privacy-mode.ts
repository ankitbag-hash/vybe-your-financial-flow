import { useEffect, useState } from "react";

const KEY = "vybe.hideAmounts.v1";

export function usePrivacyMode() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY) === "true";
    setHidden(saved);
    document.body.classList.toggle("privacy-hide-amounts", saved);
  }, []);

  const setAmountsHidden = (next: boolean) => {
    setHidden(next);
    window.localStorage.setItem(KEY, String(next));
    document.body.classList.toggle("privacy-hide-amounts", next);
  };

  return { hidden, setAmountsHidden };
}