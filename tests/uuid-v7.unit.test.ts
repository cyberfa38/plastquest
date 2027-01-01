import { afterEach, describe, expect, it, vi } from "vitest";
import { uuidV7 } from "../worker/uuid-v7";

describe("uuidV7", () => {
  afterEach(() => vi.useRealTimers());

  it("encodes the current Unix timestamp in milliseconds", () => {
    const timestamp = 1_893_456_789_012;
    vi.useFakeTimers();
    vi.setSystemTime(new Date(timestamp));

    const id = uuidV7();
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(Number.parseInt(id.replaceAll("-", "").slice(0, 12), 16)).toBe(timestamp);
  });

  it("generates distinct identifiers", () => {
    const ids = new Set(Array.from({ length: 20 }, () => uuidV7()));
    expect(ids.size).toBe(20);
  });
});
