import { usePlainLanguage } from "@/hooks/use-plain-language";

/**
 * One switch, in the header. Persisted, so nobody has to find it twice.
 */
export function PlainToggle({ className = "" }: { className?: string }) {
  const { plain, hydrated, toggle } = usePlainLanguage();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={hydrated ? plain : false}
      title="Swap financial jargon for plain, everyday words"
      className={`inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[11px] font-mono uppercase tracking-widest transition-colors ${
        plain ? "bg-sage text-cream border-sage" : "text-ink-soft hover:text-ink"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${plain ? "bg-cream" : "bg-ink-soft/50"}`}
      />
      Plain words
    </button>
  );
}
