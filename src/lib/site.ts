export const SITE_URL = "https://vybemoney.co.in";
export const SITE_NAME = "Vybe Money";
export const SITE_TAGLINE = "Personal finance, wealth & retirement planner for India";

export function canonical(path: string = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}
