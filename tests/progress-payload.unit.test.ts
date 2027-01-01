import { describe, expect, it } from "vitest";
import { isValidProgressPayload } from "../worker/progress-payload";

const valid = {
  schemaVersion: 1,
  snapshotId: "snapshot-123",
  updatedAt: "2026-12-26T10:00:00.000Z",
  progress: { lessons: { completed: ["one"] } },
};

describe("isValidProgressPayload", () => {
  it("accepts a valid legacy payload without baseSnapshotId", () => {
    expect(isValidProgressPayload(valid)).toBe(true);
  });

  it("accepts valid compare-and-swap payloads", () => {
    expect(isValidProgressPayload({ ...valid, baseSnapshotId: null })).toBe(true);
    expect(isValidProgressPayload({ ...valid, baseSnapshotId: "snapshot-base" })).toBe(true);
  });

  it("rejects unsupported schema versions and invalid snapshot IDs", () => {
    expect(isValidProgressPayload({ ...valid, schemaVersion: 2 })).toBe(false);
    expect(isValidProgressPayload({ ...valid, snapshotId: "short" })).toBe(false);
    expect(isValidProgressPayload({ ...valid, snapshotId: "x".repeat(129) })).toBe(false);
  });

  it("rejects invalid timestamps and base snapshot IDs", () => {
    expect(isValidProgressPayload({ ...valid, updatedAt: "not-a-date" })).toBe(false);
    expect(isValidProgressPayload({ ...valid, baseSnapshotId: "short" })).toBe(false);
    expect(isValidProgressPayload({ ...valid, baseSnapshotId: 42 })).toBe(false);
  });

  it("rejects missing, primitive, array, and null progress values", () => {
    expect(isValidProgressPayload({ ...valid, progress: null })).toBe(false);
    expect(isValidProgressPayload({ ...valid, progress: [] })).toBe(false);
    expect(isValidProgressPayload({ ...valid, progress: "invalid" })).toBe(false);
    expect(isValidProgressPayload(null)).toBe(false);
    expect(isValidProgressPayload([])).toBe(false);
    expect(isValidProgressPayload("invalid")).toBe(false);
  });
});
