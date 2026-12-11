// 11 Dec: on vybemoney.co.in (Netlify) the AI routes run on the Lovable host, which holds the AI gateway key.
// Rupi does the same through assist.json. Elsewhere (Lovable preview, localhost) the route is same-origin.
export const AI_HOST = "https://vybe-your-financial-flow.lovable.app";
export function aiUrl(path: string): string {
  if (typeof window === "undefined") return path;
  return /(^|\.)vybemoney\.co\.in$/.test(window.location.hostname) ? AI_HOST + path : path;
}
