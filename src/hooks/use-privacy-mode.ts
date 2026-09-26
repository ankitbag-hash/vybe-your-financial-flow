import { useEffect, useState } from "react";

const KEY = "vybe.hideAmounts.v1";
const EVENT = "vybe-privacy-change";

export function usePrivacyMode() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const sync = () => { const saved = window.localStorage.getItem(KEY) === "true"; setHidden(saved); document.body.classList.toggle("privacy-hide-amounts", saved); };
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);

  const setAmountsHidden = (next: boolean) => {
    setHidden(next);
    window.localStorage.setItem(KEY, String(next));
    document.body.classList.toggle("privacy-hide-amounts", next);
    window.dispatchEvent(new Event(EVENT));
  };

  return { hidden, setAmountsHidden };
}