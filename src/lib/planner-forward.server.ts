// The planner engine runs only on vybemoney.co.in. When the phone app's request reaches another host, that host
// passes the same signed-in request on, and the live site answers it for that person.
import { apiError } from "@/lib/api-route";

const FORWARDED = ["Authorization", "API-Version", "App-Version", "App-Platform", "App-Env"];

/** Returns undefined on the live site (answer here); otherwise the live site's JSON answer. */
export async function askLivePlanner(request: Request, path: string, input: unknown): Promise<unknown | undefined> {
  const P = await import("@/server/card-planner/planner.server");
  if (!P.elsewhere(request)) return undefined;
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  for (const name of FORWARDED) {
    const value = request.headers.get(name);
    if (value) headers[name] = value;
  }
  let res: Response;
  try {
    res = await fetch(new URL(path, P.REAL_PLANNER), { method: "POST", headers, body: JSON.stringify(input), signal: AbortSignal.timeout(20_000) });
  } catch (e) {
    console.error("planner forward", path, e instanceof Error ? e.message : e);
    throw apiError(503, "The planner's answers are not available right now");
  }
  if (res.status === 429) throw apiError(429, "Too many requests. Please try again later.");
  if (res.status === 400) throw apiError(400, "That request was not understood");
  if (!res.ok) {
    console.error("planner forward status", path, res.status);
    throw apiError(503, "The planner's answers are not available right now");
  }
  return res.json();
}
