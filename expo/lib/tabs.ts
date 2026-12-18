// The app's main sections, defined once: the phone tab bars and Quick view's bar both map over this list.
// The same sections, in the same order, as the website planner's tab bar.
export const tabs = [
  { name: "index", title: "Home", sf: { default: "house", selected: "house.fill" }, md: "home", web: "home" },
  { name: "pay", title: "Pay", sf: { default: "banknote", selected: "banknote.fill" }, md: "payments", web: "payments" },
  { name: "cards", title: "My cards", sf: { default: "creditcard", selected: "creditcard.fill" }, md: "credit_card", web: "credit_card" },
  { name: "get", title: "Get a card", sf: { default: "sparkles", selected: "sparkles" }, md: "auto_awesome", web: "auto_awesome" },
] as const;
