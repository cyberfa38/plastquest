import { describe, expect, it } from "vitest";
import { sha256Key } from "../worker/ai-reliability";

describe("AI reliability cache and idempotency keys", () => {
  it("frames parts unambiguously when input contains the former delimiter", async () => {
    const left = await sha256Key(["alpha\u001fbeta", "gamma"]);
    const right = await sha256Key(["alpha", "beta\u001fgamma"]);
    expect(left).not.toBe(right);
  });

  it("preserves Unicode compatibility and surrounding-whitespace normalization", async () => {
    const composed = await sha256Key(["  Ｆｌａｐ  ", "en"]);
    const normalized = await sha256Key(["Flap", "en"]);
    expect(composed).toBe(normalized);
  });
});
