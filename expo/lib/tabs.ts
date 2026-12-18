// The app's main sections, defined once: the phone tab bars and Quick view's bar both map over this list.
export const tabs = [
  { name: "index", title: "My cards", sf: { default: "creditcard", selected: "creditcard.fill" }, md: "credit_card", web: "credit_card" },
  { name: "best", title: "Best cards", sf: { default: "sparkles", selected: "sparkles" }, md: "auto_awesome", web: "auto_awesome" },
  { name: "account", title: "Account", sf: { default: "person.circle", selected: "person.circle.fill" }, md: "account_circle", web: "account_circle" },
] as const;
