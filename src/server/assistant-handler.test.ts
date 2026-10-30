import { afterEach, describe, expect, it, vi } from "vitest";
import { handleAssistant } from "./assistant-handler";

const { rpc } = vi.hoisted(() => ({ rpc: vi.fn(async (_name: string, _args: { p_visitor: string }) => ({ data: [{ mine: 1, total: 1 }], error: null })) }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { rpc } }));

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

const request = () => new Request("https://vybemoney.co.in/api/public/assistant", {
  method: "POST", headers: { origin: "https://vybemoney.co.in", "content-type": "application/json" },
  body: JSON.stringify({ messages: [{ role: "user", content: "is Infinia worth it?" }] }),
});

describe("planner assistant provider settings", () => {
  it("offers all five new tools with their required input parameters", async () => {
    vi.stubEnv("PROVIDERS", "gemini-lite");
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    let tools: any[] = [];
    vi.stubGlobal("fetch", vi.fn(async (_url, init) => {
      tools = JSON.parse(init.body).tools;
      return Response.json({ choices: [{ message: { content: "Test reply" } }] });
    }));
    expect((await handleAssistant(request())).status).toBe(200);
    for (const [name, required] of [
      ["best_for_category", ["category"]],
      ["compare_cards", ["cards"]],
      ["find_cards", ["need"]],
      ["wallet_report", undefined],
      ["points_guide", ["program"]],
    ]) {
      const tool = tools.find(t => t.function.name === name);
      expect(tool).toBeDefined();
      expect(tool.function.parameters?.required).toEqual(required);
    }
  });

  it("allows the temporary visitor limit of 600 and blocks 601", async () => {
    vi.stubEnv("PROVIDERS", "none");
    rpc.mockResolvedValueOnce({ data: [{ mine: 600, total: 5000 }], error: null });
    expect((await handleAssistant(request())).status).toBe(502);
    rpc.mockResolvedValueOnce({ data: [{ mine: 601, total: 5000 }], error: null });
    expect((await handleAssistant(request())).status).toBe(429);
  });

  it("allows the temporary total limit of 5000 and blocks 5001", async () => {
    vi.stubEnv("PROVIDERS", "none");
    rpc.mockResolvedValueOnce({ data: [{ mine: 1, total: 5000 }], error: null });
    expect((await handleAssistant(request())).status).toBe(502);
    rpc.mockResolvedValueOnce({ data: [{ mine: 1, total: 5001 }], error: null });
    expect((await handleAssistant(request())).status).toBe(429);
  });

  it("assigns different IDs to different network addresses and respects header priority", async () => {
    vi.stubEnv("PROVIDERS", "none"); vi.stubEnv("ASSIST_SALT", "test-only-salt");
    const send = async (headers: Record<string, string>) => {
      const req = request(); Object.entries(headers).forEach(([k, v]) => req.headers.set(k, v));
      await handleAssistant(req);
      return rpc.mock.calls.at(-1)?.[1]?.p_visitor;
    };
    const first = await send({ "x-forwarded-for": "192.0.2.1, 192.0.2.99", "cf-connecting-ip": "198.51.100.1" });
    const second = await send({ "cf-connecting-ip": "198.51.100.1" });
    expect(typeof first).toBe("string"); expect(typeof second).toBe("string");
    expect(first === second).toBe(false);
    expect(first === await send({ "x-real-ip": "192.0.2.1" })).toBe(true);
    expect(second === await send({ "cf-connecting-ip": "198.51.100.1", "x-real-ip": "192.0.2.1" })).toBe(true);
  });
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

  it("sets a 6-second limit on every model while retaining configured order", async () => {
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
    expect(timeout.mock.calls).toEqual([[6000], [6000]]);
    expect(out.provider).toBe("groq");
    expect(bodies[1]).not.toHaveProperty("reasoning_effort");
  });
});