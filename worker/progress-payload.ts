export type ProgressPayload = {
  schemaVersion: number;
  snapshotId: string;
  updatedAt: string;
  baseSnapshotId?: string | null;
  progress: Record<string, unknown>;
};

export function isValidProgressPayload(value: unknown): value is ProgressPayload {
  if (!value || typeof value !== "object") return false;
  const payload = value as Partial<ProgressPayload>;
  return payload.schemaVersion === 1 &&
    typeof payload.snapshotId === "string" && payload.snapshotId.length >= 8 && payload.snapshotId.length <= 128 &&
    typeof payload.updatedAt === "string" && !Number.isNaN(Date.parse(payload.updatedAt)) &&
    (!Object.prototype.hasOwnProperty.call(payload, "baseSnapshotId") || payload.baseSnapshotId === null ||
      (typeof payload.baseSnapshotId === "string" && payload.baseSnapshotId.length >= 8 && payload.baseSnapshotId.length <= 128)) &&
    !!payload.progress && typeof payload.progress === "object" && !Array.isArray(payload.progress);
}
