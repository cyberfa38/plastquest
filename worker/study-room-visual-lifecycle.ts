interface VisualR2Bucket {
  put(key: string, value: ArrayBuffer | Uint8Array | ReadableStream, options?: Record<string, unknown>): Promise<unknown>;
  get(key: string): Promise<{ body: ReadableStream; httpMetadata?: { contentType?: string }; size?: number } | null>;
  delete(key: string | string[]): Promise<void>;
}

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  run(): Promise<{ meta?: { changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1Statement;
}

export async function publishVisualAssets(
  bucket: VisualR2Bucket,
  staged: Array<{ approvedKey: string; bytes: Uint8Array }>,
  publishD1: () => Promise<void>,
): Promise<void> {
  const written: string[] = [];
  try {
    for (const item of staged) {
      await bucket.put(item.approvedKey, item.bytes, {
        httpMetadata: { contentType: "image/webp", cacheControl: "private, no-store" },
      });
      written.push(item.approvedKey);
    }
    await publishD1();
  } catch (error) {
    for (const key of written) {
      try {
        await bucket.delete(key);
      } catch {
        // Best-effort compensation; the original failure remains authoritative.
      }
    }
    throw error;
  }
}

export async function revokeVisualAssets(
  db: D1Database,
  bucket: VisualR2Bucket,
  visualId: string,
  assets: Array<{ approved_r2_key?: string | null }>,
  purgeCache: (key: string) => Promise<unknown> = async () => undefined,
): Promise<void> {
  await db.prepare(
    "UPDATE study_room_visuals SET status='revoked',version=version+1,updated_at=CURRENT_TIMESTAMP WHERE id=?",
  ).bind(visualId).run();
  await db.prepare(
    "UPDATE study_room_visual_assets SET approved_r2_key=NULL WHERE visual_id=?",
  ).bind(visualId).run();

  for (const asset of assets) {
    if (!asset.approved_r2_key) continue;
    try {
      await purgeCache(asset.approved_r2_key);
    } catch {
      // The D1 deny-list remains authoritative.
    }
    try {
      await bucket.delete(asset.approved_r2_key);
    } catch {
      // Orphan cleanup can be retried.
    }
  }
}
