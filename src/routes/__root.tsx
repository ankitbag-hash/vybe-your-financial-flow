import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { RecheckNudge } from "@/components/RecheckNudge";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ProductTour } from "@/components/ProductTour";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { useCloudSync } from "@/hooks/use-cloud-sync";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <meta name="robots" content="noindex" />
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
    const gtmId = import.meta.env.VITE_GTM_ID as string | undefined;

    const scripts: Array<Record<string, unknown>> = [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Vybe Money",
          alternateName: ["VybeMoney", "Vibe Money", "Vybe", "vybemoney"],
          url: "https://vybemoney.co.in",
          logo: "https://vybemoney.co.in/icon-512.png",
          email: "contact@vybemoney.co.in",
          description:
            "A calm, private personal finance and wealth planner for India — covering income, investing, retirement, tax, FIRE and cards. (Also searched as 'Vibe Money'.)",
          areaServed: "IN",
          sameAs: [],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FinancialService",
          name: "Vybe Money",
          url: "https://vybemoney.co.in",
          logo: "https://vybemoney.co.in/icon-512.png",
          image: "https://vybemoney.co.in/og.jpg",
          email: "contact@vybemoney.co.in",
          areaServed: { "@type": "Country", name: "India" },
          serviceType: [
            "Personal finance planning",
            "Retirement planning",
            "Tax planning",
            "Investment tracking",
          ],
          priceRange: "Free",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Vybe Money",
          url: "https://vybemoney.co.in",
          inLanguage: "en-IN",
        }),
      },
    ];


    scripts.push({
      src: "https://plausible.io/js/script.js",
      defer: true,
      "data-domain": "vybemoney.co.in",
    });

    if (gaId) {
      // MS9 (13 Dec): Google's 156 KB tag loads 2.5 s after the page has loaded, so it never competes with the page on a
      // slow connection. The queue starts at once, so the page view is still counted when the tag arrives.
      scripts.push({
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});(function(){function l(){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${gaId}';document.head.appendChild(s);}function t(){setTimeout(l,2500);}if(document.readyState==='complete')t();else window.addEventListener('load',t);})();`,
      });
    }
    if (gtmId) {
      scripts.push({
        children: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
      });
    }

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "theme-color", content: "#FDFCF7" },
        { title: "Vybe Money — Personal Finance Planner for India" },
        {
          name: "description",
          content:
            "Private personal finance planner for India. SIP, FIRE, retirement, tax, portfolio and net worth — all in one calm place.",
        },
        { name: "author", content: "Vybe Money" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        
        {
          name: "keywords",
          content:
            "vybe money, vybemoney, vibe money, wealth planner india, financial planner india, personal finance india, sip calculator, fire calculator, retirement calculator, tax planner, portfolio tracker, net worth tracker, budget planner",
        },
        { property: "og:site_name", content: "Vybe Money" },
        { property: "og:locale", content: "en_IN" },
        { property: "og:title", content: "Vybe Money — Personal Finance Planner for India" },
        {
          property: "og:description",
          content:
            "SIP, FIRE, retirement, tax and net worth in one calm, private planner for India.",
        },

        { property: "og:type", content: "website" },
        // 12 Dec (pre-launch audit): a default share picture for every page that does not set its own (16 pages had none,
        // so WhatsApp and LinkedIn showed a bare link). The root og:url is gone: it made every such page share as the homepage.
        { property: "og:image", content: "https://vybemoney.co.in/og.jpg" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "640" },
        { name: "twitter:image", content: "https://vybemoney.co.in/og.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Vybe Money — Personal Finance Planner for India" },
        {
          name: "twitter:description",
          content:
            "SIP, FIRE, retirement, tax and net worth in one calm, private planner for India.",
        },

      ],
      links: [
        { rel: "stylesheet", href: appCss },
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
        { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "icon", href: "/icon-192.png", type: "image/png", sizes: "192x192" },
        { rel: "icon", href: "/icon-512.png", type: "image/png", sizes: "512x512" },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
        },
      ],
      scripts,
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  useCloudSync();




  return (
    <QueryClientProvider client={queryClient}>
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <RecheckNudge />
      <Outlet />
      <CommandPalette />
      <ProductTour />
      <Toaster />
    </QueryClientProvider>
  );
}
