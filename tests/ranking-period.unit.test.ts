import { describe, expect, it } from "vitest";
import { periodBounds } from "../worker/ranking-period";

describe("ranking period UTC bounds", () => {
  it("starts weekly periods on Monday and ends at the next Monday", () => {
    expect(periodBounds("weekly", new Date("2026-12-23T18:45:00.000Z"))).toEqual({
      start: "2026-12-21 00:00:00",
      end: "2026-12-28 00:00:00",
    });
  });

  it("uses calendar-month boundaries in UTC", () => {
    expect(periodBounds("monthly", new Date("2026-02-18T12:00:00.000Z"))).toEqual({
      start: "2026-02-01 00:00:00",
      end: "2026-03-01 00:00:00",
    });
  });

  it("preserves the lifetime lower-bound sentinel", () => {
    expect(periodBounds("lifetime", new Date("2026-12-21T12:00:00.000Z"))).toEqual({
      start: "2026-12-21 00:00:00",
      end: "1970-01-01 00:00:00",
    });
  });
});
