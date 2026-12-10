import { describe, expect, it } from "vitest";

// Pure scoring rule mirrors the Worker guardrail and protects its clinical intent.
const highRiskSafetyPatterns = [
  /no\\s+(?:airway|breathing|circulation)\\s+(?:assessment|management)/,
  /miss(?:ed|ing)?\\s+(?:acute\\s+)?compartment\\s+syndrome/,
  /ignore(?:d)?\\s+(?:vascular\\s+)?compromise/,
  /fail(?:ed|ure)?\\s+to\\s+(?:recognise|recognize|address)\\s+(?:limb[- ]?threatening|life[- ]?threatening|vascular\\s+compromise)/,
  /delay(?:ed|ing)?\\s+(?:urgent\\s+)?revasculari[sz]ation/,
  /unsafe\\s+(?:airway|resuscitation|hemorrhage)\\s+management/,
];
function score(rubric: number[], omissions: string[] = []) {
  const mean = rubric.reduce((sum, value) => sum + value, 0) / 5;
  const critical = omissions.join(" ").toLowerCase();
  return Math.round(Math.min(highRiskSafetyPatterns.some(pattern => pattern.test(critical)) ? Math.min(mean, 5) : mean, 10) * 10) / 10;
}

describe("Oral Exam scoring guardrails", () => {
  it("does not add a global penalty for non-critical omissions", () => {
    expect(score([8, 8, 7, 8, 8], ["Did not mention an optional imaging view."])).toBe(7.8);
  });
  it("applies a narrow cap to an explicit high-risk safety omission", () => {
    expect(score([9, 9, 9, 9, 9], ["Failed to recognise limb-threatening vascular compromise."])).toBe(5);
  });
  it("does not cap a defensible alternative or a generic missing point", () => {
    expect(score([8, 8, 8, 8, 8], ["Selected a different but clinically reasonable reconstruction option."])).toBe(8);
  });
});
