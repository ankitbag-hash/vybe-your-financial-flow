// Lightweight tab metadata — safe to import on the initial page load.
// The heavy Planner.tsx module (with all module components) is dynamically
// imported only when a chapter is opened. See src/components/Chapters.tsx.
export type TabKey = "home" | "plan" | "invest" | "insights" | "more";

export const TAB_META: { key: TabKey; label: string; emoji: string }[] = [
  { key: "home", label: "Home", emoji: "🏠" },
  { key: "plan", label: "Plan", emoji: "🧭" },
  { key: "invest", label: "Invest", emoji: "📈" },
  { key: "insights", label: "Insights", emoji: "✨" },
  { key: "more", label: "Cards", emoji: "💳" },
];
