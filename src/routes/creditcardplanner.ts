import { createFileRoute } from "@tanstack/react-router";
// Serves the owner-managed static planner byte-for-byte; it is never rendered by React.
import plannerHtml from "../../public/creditcardplanner/index.html?raw";

export const Route = createFileRoute("/creditcardplanner")({
  server: {
    handlers: {
      GET: async () => {
        const { sbPublic } = await import('@/server/card-planner/planner.server');
        const supabaseUrl = sbPublic()?.url || process.env['SUPABASE_URL'];
        const supabaseAddress = supabaseUrl ? new URL(supabaseUrl) : null;
        // CSP host-source grammar rejects underscores in isolated draft hostnames.
        // Only that known preview zone needs a wildcard; normal hosts stay exact.
        const supabaseOrigin = supabaseAddress
          ? ` ${supabaseAddress.hostname.includes('_') && supabaseAddress.hostname.endsWith('.lovableproject.com')
              ? `${supabaseAddress.protocol}//*.lovableproject.com`
              : supabaseAddress.origin}`
          : '';
        return new Response(plannerHtml, {
          headers: {
            "content-type": "text/html; charset=utf-8",
            "content-security-policy":
              `default-src 'self'; script-src 'self' blob: https://www.googletagmanager.com 'sha256-OmEcrgCunNcISzDDi99zh75V57kiyGdxIhwuaFnlLD0=' 'sha256-LzRvz1AWN8rHJZTIJ87WsmSCJ+BB7UIiGauQy51B4Tc='; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob: https:; connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://www.googletagmanager.com https://*.supabase.co${supabaseOrigin}; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self' https://lovable.dev https://*.lovable.dev`,
            "referrer-policy": "strict-origin-when-cross-origin",
            "x-content-type-options": "nosniff",
            "cache-control": "public, max-age=300, must-revalidate",
          },
        });
      },
    },
  },
});
