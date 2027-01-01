import { describe, expect, it } from "vitest";
import { isRoundsRecord, normalizeRoundsHandle } from "../worker/rounds-input-utils";

describe("Rounds input helpers", () => {
  it("accepts non-null non-array objects", () => {
    expect(isRoundsRecord({ handle: "surgeon_1" })).toBe(true);
    expect(isRoundsRecord({})).toBe(true);
  });

  it("rejects arrays, null and primitive values", () => {
    for (const value of [null, [], "profile", 7, true, undefined]) {
      expect(isRoundsRecord(value)).toBe(false);
    }
  });

  it("normalizes handles by trimming, removing one leading @ and lowercasing", () => {
    expect(normalizeRoundsHandle("  @Furkan_29  ")).toBe("furkan_29");
    expect(normalizeRoundsHandle("resident")).toBe("resident");
  });

  it("rejects invalid handle lengths and characters", () => {
    for (const value of ["ab", "a".repeat(25), "two words", "name.dot", "@@name", "", 42, null]) {
      expect(normalizeRoundsHandle(value)).toBe(null);
    }
  });
});
