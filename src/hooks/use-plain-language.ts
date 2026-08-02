import { useCallback, useEffect, useState } from "react";

/**
 * Plain-language mode.
 *
 * India's financial literacy rate sits around 27%, and most people reading this
 * are not spreadsheet-literate. "Surplus", "corpus" and "allocation" are gates.
 * In plain mode we say the same thing the way a person would say it out loud,
 * and keep the technical word as a tooltip for anyone who wants it.
 */

const KEY = "vybe.plainLanguage";
const EVT = "vybe:plain-language";

function read(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function usePlainLanguage() {
  const [plain, setPlain] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPlain(read());
    setHydrated(true);
    const onChange = () => setPlain(read());
    window.addEventListener(EVT, onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener(EVT, onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !read();
    try {
      localStorage.setItem(KEY, next ? "1" : "0");
    } catch {
      /* ignore */
    }
    setPlain(next);
    window.dispatchEvent(new CustomEvent(EVT));
  }, []);

  /** Pick the plain phrasing when plain mode is on. */
  const say = useCallback((technical: string, plainWords: string) => (plain ? plainWords : technical), [plain]);

  return { plain, hydrated, toggle, say };
}

/**
 * The shared glossary. Left is the term the industry uses, right is what a
 * person would actually say. Hinglish only where it reads naturally.
 */
export const PLAIN_WORDS: Record<string, string> = {
  Income: "Take-home pay",
  income: "take-home pay",
  Surplus: "Money left over each month",
  surplus: "money left over each month",
  "Emergency corpus": "Money set aside for emergencies",
  "emergency corpus": "money set aside for emergencies",
  Corpus: "Total amount saved up",
  corpus: "total amount saved up",
  Allocation: "How your money is split",
  allocation: "how your money is split",
  Liquidity: "Money you can reach quickly",
  liquidity: "money you can reach quickly",
  "Debt load": "How much of your pay goes to loans",
  Equity: "Shares and mutual funds",
  "Net worth": "What you own minus what you owe",
};
