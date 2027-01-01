/** Parses stored avatar configuration without allowing malformed JSON to escape. */
export function readAvatarConfig(raw: string | null | undefined): unknown {
  try {
    const value = JSON.parse(raw || "{}");
    if (!value || typeof value !== "object" || !Object.keys(value).length) return null;
    return value;
  } catch {
    return null;
  }
}
