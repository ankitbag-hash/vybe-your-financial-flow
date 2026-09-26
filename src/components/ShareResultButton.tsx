import { useState } from "react";
import { downloadShareCard, type ShareCardInput } from "@/lib/share-card";
import { track } from "@/lib/analytics";

export function ShareResultButton({
  calc,
  card,
  className,
}: {
  calc: string;
  card: ShareCardInput;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        try {
          await downloadShareCard(card);
          track("calc_shared", { calc });
        } finally {
          setBusy(false);
        }
      }}
      className={
        className ??
        "inline-flex items-center gap-1.5 rounded-[10px] border border-sage/40 bg-cream text-sage text-xs font-medium px-4 py-2 hover:bg-sage/10 transition-colors"
      }
    >
      {busy ? "Preparing…" : "⤴ Share result"}
    </button>
  );
}
