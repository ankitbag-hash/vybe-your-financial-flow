import { createFileRoute } from "@tanstack/react-router";
// Serves the owner-managed static planner byte-for-byte; it is never rendered by React.
import plannerHtml from "../../public/creditcardplanner/index.html?raw";

export const Route = createFileRoute("/creditcardplanner")({
  server: {
    handlers: {
      GET: () =>
        new Response(plannerHtml, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "content-security-policy":
              "default-src 'self'; script-src 'self' blob: 'sha256-tFzzZ/DVYpSXHDMGYKh7v+MWJZ6tTAczJ+WA3ywe82o='; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://*.supabase.co; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self' https://lovable.dev https://*.lovable.dev",
            "referrer-policy": "strict-origin-when-cross-origin",
            "x-content-type-options": "nosniff",
            "cache-control": "public, max-age=300, must-revalidate",
          },
        }),
    },
  },
});
