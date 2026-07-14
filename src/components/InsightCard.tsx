import { useEffect } from "react";
import type { Insight } from "@/lib/insights-templates";
import { trackOncePerSession } from "@/lib/analytics";

export function InsightCard({ insight, source }: { insight: Insight; source?: string }) {
  useEffect(() => {
    trackOncePerSession(`vybe-insight-${insight.id}`, "insight_viewed", {
      id: insight.id,
      source: source ?? "unknown",
    });
  }, [insight.id, source]);

  return (
    <div className="rounded-2xl border border-line bg-cream-2 p-5">
      <h3 className="font-display text-xl text-ink leading-snug">{insight.headline}</h3>
      <p className="mt-2 text-sm text-ink-soft leading-relaxed">{insight.body}</p>
      <div className="mt-4 text-[10px] font-mono uppercase tracking-widest text-ink-soft">
        Education only · not investment advice
      </div>
    </div>
  );
}

export function InsightList({ insights, source }: { insights: Insight[]; source?: string }) {
  if (!insights.length) return null;
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {insights.map((i) => (
        <InsightCard key={i.id} insight={i} source={source} />
      ))}
    </div>
  );
}
