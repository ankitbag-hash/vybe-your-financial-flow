import { Eye, EyeOff } from "lucide-react";
import { usePrivacyMode } from "@/hooks/use-privacy-mode";

export function PrivacyToggle({ compact = false }: { compact?: boolean }) {
  const { hidden, setAmountsHidden } = usePrivacyMode();
  const Icon = hidden ? Eye : EyeOff;
  return (
    <button
      type="button"
      aria-pressed={hidden}
      aria-label={hidden ? "Show amounts" : "Hide amounts"}
      title={hidden ? "Show amounts" : "Hide amounts"}
      onClick={() => setAmountsHidden(!hidden)}
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-line px-3 text-xs font-medium text-ink hover:bg-cream-2"
    >
      <Icon className="h-4 w-4" aria-hidden />
      {compact ? null : hidden ? "Show amounts" : "Hide amounts"}
    </button>
  );
}