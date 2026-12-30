import { describe, expect, it } from "vitest";
import { buildMedicalGlossaryPrompt } from "../worker/medical-glossary";

describe("medical glossary prompt helpers", () => {
  it("returns no prompt when no verified glossary term matches the chunk", () => {
    expect(buildMedicalGlossaryPrompt([], "unrelated clinical text", "tr")).toBe("");
  });

  it("keeps longer clinical terms first and includes preferred and avoided equivalents", () => {
    const glossary = [
      {
        entry: {
          id: "short", english: "flap", category: "reconstruction",
          translations: { tr: { preferred: "flep", avoid: ["kapak"] } }
        },
        pattern: /(^|[^A-Za-z0-9])flap($|[^A-Za-z0-9])/i
      },
      {
        entry: {
          id: "long", english: "free flap", category: "reconstruction",
          translations: { tr: { preferred: "serbest flep" } }
        },
        pattern: /(^|[^A-Za-z0-9])free\s+flap($|[^A-Za-z0-9])/i
      }
    ] as Parameters<typeof buildMedicalGlossaryPrompt>[0];

    const prompt = buildMedicalGlossaryPrompt(glossary, "The free flap is viable.", "tr");
    expect(prompt.indexOf("free flap")).toBeLessThan(prompt.indexOf("[reconstruction]: preferred equivalent: \"serbest flep\""));
    expect(prompt).toContain("preferred equivalent: \"flep\"; avoid: \"kapak\"");
    expect(prompt).toContain("SPECIALIST MEDICAL GLOSSARY — TR");
  });

  it("does not force a term into a different word context", () => {
    const glossary = [{
      entry: { id: "flap", english: "flap", translations: { en: { preferred: "flap" } } },
      pattern: /(^|[^A-Za-z0-9])flap($|[^A-Za-z0-9])/i
    }] as Parameters<typeof buildMedicalGlossaryPrompt>[0];
    expect(buildMedicalGlossaryPrompt(glossary, "flapless reconstruction", "en")).toBe("");
  });
});
