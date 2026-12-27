import { describe, expect, it, vi } from "vitest";
import { handleFlashcardRematchRoutes } from "../worker/routes/flashcard-rematch";

describe("flashcard and rematch route dispatch", () => {
  const json = vi.fn((data: unknown, status = 200) => Response.json({ ...data as object, status }));
  const dependencies = {
    user: { id: "test-user" },
    json,
    xpCaps: { recall: { amount: 15, daily: 150 }, review: { amount: 10, daily: 100 } },
    xpGlobalDailyCap: 500,
    recordVerifiedActivityAndSyncStreak: vi.fn(async () => ({})),
  };

  it("returns database_not_configured for flashcard review without D1", async () => {
    const response = await handleFlashcardRematchRoutes(
      new Request("https://example.com/api/flashcards/review", { method: "POST" }),
      {} as never, new URL("https://example.com/api/flashcards/review"), dependencies,
    );
    expect(response?.status).toBe(503);
    expect(await response?.json()).toMatchObject({ error: "database_not_configured" });
  });

  it("returns database_not_configured for rematch answer without D1", async () => {
    const response = await handleFlashcardRematchRoutes(
      new Request("https://example.com/api/rematch/answer", { method: "POST" }),
      {} as never, new URL("https://example.com/api/rematch/answer"), dependencies,
    );
    expect(response?.status).toBe(503);
    expect(await response?.json()).toMatchObject({ error: "database_not_configured" });
  });

  it("does not intercept unrelated paths", async () => {
    const response = await handleFlashcardRematchRoutes(
      new Request("https://example.com/api/flashcards", { method: "GET" }),
      {} as never, new URL("https://example.com/api/flashcards"), dependencies,
    );
    expect(response).toBeNull();
  });

  it("does not intercept unsupported methods", async () => {
    const response = await handleFlashcardRematchRoutes(
      new Request("https://example.com/api/rematch/answer", { method: "GET" }),
      {} as never, new URL("https://example.com/api/rematch/answer"), dependencies,
    );
    expect(response).toBeNull();
  });
});
