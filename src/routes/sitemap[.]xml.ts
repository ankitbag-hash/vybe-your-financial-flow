import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { routeTree } from "@/routeTree.gen";
import { CARD_PAGE_PATHS, CARD_PAGE_LASTMOD } from "@/data/card-pages";

const BASE_URL = "https://vybemoney.co.in";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
  lastmod?: string;
}

/**
 * Auto-discover public page routes from the generated routeTree.
 * Excludes: dynamic ($param) routes, splats ($), API/server routes,
 * the sitemap/robots endpoints, and layout-only routes.
 */
const NOINDEX_PATHS = new Set([
  "/auth",
  "/reset-password",
  "/account",
  "/app",
  "/story",
  "/score-history",
  "/unsubscribe",
]);

/**
 * Explicit fallback: every public, indexable static page route in src/routes.
 * Always merged with discovery because routeTree.fileRoutesByTo can be empty
 * in the production server bundle.
 */
const STATIC_PUBLIC_PATHS = [
  "/",
  "/about",
  "/budget-planner",
  "/calculators",
  "/coach",
  "/consultation",
  "/credit-cards",
  "/decide",
  "/fire-calculator",
  "/household",
  "/how-your-data-is-stored",
  "/privacy",
  "/terms",
  "/contact",
  "/investment-tracker",
  "/learn",
  "/life-os",
  "/methodology",
  "/net-worth-calculator",
  "/plan",
  "/playbooks",
  "/retirement-calculator",
  "/sip-calculator",
  "/tax-planner",
  "/vybe-score",
  "/what-if",
  "/why-we-wont-call",
];

function discoverRoutes(): string[] {
  // routeTree.fileRoutesByTo is a map of "/path" -> route
  const byTo = (routeTree as unknown as { fileRoutesByTo?: Record<string, unknown> })
    .fileRoutesByTo ?? {};
  const paths = new Set<string>();
  for (const p of Object.keys(byTo)) {
    if (!p.startsWith("/")) continue;
    if (p.includes("$")) continue; // dynamic / splat
    if (p.startsWith("/api")) continue;
    if (p.startsWith("/lovable")) continue;
    if (p.startsWith("/_")) continue; // pathless layouts (unlikely to appear, defensive)
    if (p === "/sitemap.xml" || p === "/robots.txt") continue;
    // strip trailing slash (except root)
    const clean = p !== "/" && p.endsWith("/") ? p.slice(0, -1) : p;
    if (NOINDEX_PATHS.has(clean)) continue;
    paths.add(clean);
  }
  for (const p of STATIC_PUBLIC_PATHS) {
    if (!NOINDEX_PATHS.has(p)) paths.add(p);
  }
  return Array.from(paths).sort();
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = discoverRoutes().map((path) => ({
          path,
          changefreq: "weekly",
          priority: path === "/" ? "1.0" : "0.7",
        }));
        // Standalone card planner is served with a trailing slash; list that canonical form once.
        const cardPlannerIdx = entries.findIndex((e) => e.path === "/creditcardplanner");
        if (cardPlannerIdx >= 0) entries.splice(cardPlannerIdx, 1);
        entries.push({ path: "/creditcardplanner/", changefreq: "weekly", priority: "0.7" });
        // One static page per card, generated with the planner from the same card data.
        for (const path of CARD_PAGE_PATHS) entries.push({ path, changefreq: "weekly", priority: "0.5", lastmod: CARD_PAGE_LASTMOD[path] });

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
