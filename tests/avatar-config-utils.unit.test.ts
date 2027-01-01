import { describe, expect, it } from "vitest";
import { readAvatarConfig } from "../worker/avatar-config-utils";

describe("readAvatarConfig", () => {
  it("returns null for missing, empty, malformed and empty-object values", () => {
    for (const raw of [null, undefined, "", "not-json", "null", "[]", "{}"]) {
      expect(readAvatarConfig(raw)).toBe(null);
    }
  });

  it("returns parsed non-empty JSON objects", () => {
    expect(readAvatarConfig('{"hair":"short","colour":"brown"}')).toEqual({
      hair: "short",
      colour: "brown",
    });
  });

  it("preserves existing parsing behavior for non-empty JSON arrays", () => {
    expect(readAvatarConfig('["short"]')).toEqual(["short"]);
  });
});
