import { describe, expect, it, vi } from "vitest";
import { handleOralExamSessionsRoute } from "../worker/routes/oral-exam-sessions";

describe("oral exam sessions route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const url = new URL("https://app.test/api/ai/oral-exam/sessions");
    const dependencies = {
      requireSession: vi.fn(),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    expect(await handleOralExamSessionsRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), dependencies)).toBeNull();
    expect(await handleOralExamSessionsRoute(new Request(url, { method: "POST" }), {}, url, dependencies)).toBeNull();
    expect(dependencies.requireSession).not.toHaveBeenCalled();
    expect(dependencies.json).not.toHaveBeenCalled();
  });

  it("preserves the authentication failure response", async () => {
    const url = new URL("https://app.test/api/ai/oral-exam/sessions");
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleOralExamSessionsRoute(new Request(url), { DB: {} }, url, dependencies);
    expect(result).toBe(response);
    expect(dependencies.json).not.toHaveBeenCalled();
  });

  it("returns the existing database-not-configured response", async () => {
    const url = new URL("https://app.test/api/ai/oral-exam/sessions");
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleOralExamSessionsRoute(new Request(url), {}, url, dependencies);
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
  });

  it("returns sessions with the existing turn-count calculation", async () => {
    const url = new URL("https://app.test/api/ai/oral-exam/sessions");
    const all = vi.fn().mockResolvedValue({ results: [{
      id: "session-1", topic: "Hand trauma", exam_profile: "EBOPRAS", status: "active",
      turns_json: '[{"question":"Q1"},{"question":"Q2"}]', pending_answer: "Candidate answer",
      updated_at: "2026-12-25 08:00:00",
    }] });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleOralExamSessionsRoute(new Request(url), { DB: { prepare } }, url, dependencies);
    expect(prepare).toHaveBeenCalledWith("SELECT id,topic,exam_profile,status,turns_json,pending_answer,updated_at FROM ai_oral_exam_sessions WHERE user_id=? ORDER BY updated_at DESC LIMIT 20");
    expect(bind).toHaveBeenCalledWith("user-1");
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ sessions: [{
      id: "session-1", topic: "Hand trauma", examProfile: "EBOPRAS", status: "active",
      turnCount: 3, updatedAt: "2026-12-25 08:00:00",
    }] });
  });

  it("retains the safe fallback for malformed stored turns JSON", async () => {
    const url = new URL("https://app.test/api/ai/oral-exam/sessions");
    const db = { prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ all: vi.fn().mockResolvedValue({ results: [{
      id: "session-2", topic: "Burns", exam_profile: "EBOPRAS", status: "completed",
      turns_json: "not-json", pending_answer: null, updated_at: "2026-12-24 08:00:00",
    }] }) }) }) };
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleOralExamSessionsRoute(new Request(url), { DB: db }, url, dependencies);
    expect(await result?.json()).toEqual({ sessions: [{
      id: "session-2", topic: "Burns", examProfile: "EBOPRAS", status: "completed",
      turnCount: 0, updatedAt: "2026-12-24 08:00:00",
    }] });
  });
});
