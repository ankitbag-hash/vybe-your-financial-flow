import { afterEach, describe, expect, it, vi } from "vitest";
import { handleAssistant } from "./assistant-handler";

vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { rpc: async () => ({ data: [{ mine: 1, total: 1 }], error: null }) },
}));

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

const request = () => new Request("https://vybemoney.co.in/api/public/assistant", {
  method: "POST", headers: { origin: "https://vybemoney.co.in", "content-type": "application/json" },
  body: JSON.stringify({ messages: [{ role: "user", content: "is Infinia worth it?" }] }),
});

describe("planner assistant provider settings", () => {
  it("keeps gemini-3.8-flash first and sends low reasoning effort", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key"); vi.stubEnv("GEMINI_MODEL", "");
    vi.stubEnv("GEMINI_EFFORT", ""); vi.stubEnv("PROVIDERS", "");
    const calls: Record<string, unknown>[] = [];
    vi.stubGlobal("fetch", vi.fn(async (_url, init) => {
      calls.push(JSON.parse(init.body));
      return Response.json({ choices: [{ message: { content: "Test reply" } }] });
    }));
    const out = await (await handleAssistant(request())).json();
    expect(calls[0].model).toBe("gemini-3.8-flash");
    expect(calls[0].reasoning_effort).toBe("low");
    expect(out.model).toBe("gemini-3.8-flash");
  });

  it("sets a 10-second limit on every model while retaining configured order", async () => {
    vi.stubEnv("PROVIDERS", "gemini,groq");
    vi.stubEnv("GEMINI_API_KEY", "test-key"); vi.stubEnv("GROQ_API_KEY", "test-key");
    const timeout = vi.spyOn(AbortSignal, "timeout");
    const bodies: Record<string, unknown>[] = [];
    vi.stubGlobal("fetch", vi.fn(async (_url, init) => {
      bodies.push(JSON.parse(init.body));
      if (bodies.length === 1) throw new DOMException("Timed out", "TimeoutError");
      return Response.json({ choices: [{ message: { content: "Test reply" } }] });
    }));
    const out = await (await handleAssistant(request())).json();
    expect(timeout.mock.calls).toEqual([[10000], [10000]]);
    expect(out.provider).toBe("groq");
    expect(bodies[1]).not.toHaveProperty("reasoning_effort");
  });
});