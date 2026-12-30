#!/usr/bin/env python3
"""SQLite and Worker-source contract regression tests for Study Room visuals."""
import pathlib
import sqlite3
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
MIGRATION = ROOT / "migrations" / "0052_study_room_visuals.sql"
WORKER = ROOT / "worker" / "index.ts"
LIFECYCLE = ROOT / "worker" / "study-room-visual-lifecycle.ts"
VISUAL_ROUTES = ROOT / "worker" / "routes" / "study-room-visuals.ts"

def check(ok, message):
    if not ok:
        raise AssertionError(message)

def expect_integrity_error(db, sql, params=()):
    try:
        db.execute(sql, params)
    except sqlite3.IntegrityError:
        return
    raise AssertionError("Expected SQLite integrity constraint to reject invalid data")

def test_sqlite_schema():
    db = sqlite3.connect(":memory:")
    db.execute("PRAGMA foreign_keys=ON")
    db.executescript(MIGRATION.read_text(encoding="utf-8"))
    tables = {row[0] for row in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    required = {
        "study_room_visuals", "study_room_visual_assets", "study_room_visual_hotspots",
        "study_room_visual_reviews", "study_room_visual_audit_log",
    }
    check(required.issubset(tables), "All five visual tables must be created")
    visual_columns = {row[1] for row in db.execute("PRAGMA table_info(study_room_visuals)")}
    hotspot_columns = {row[1] for row in db.execute("PRAGMA table_info(study_room_visual_hotspots)")}
    check("question_id" in visual_columns, "question_id must support Knowledge Check visuals")
    check({"asset_id", "emphasis", "pearl_json"}.issubset(hotspot_columns),
          "Hotspots must support asset-specific, clinically emphasized, pearl-bearing pins")

    db.execute("""INSERT INTO study_room_visuals
      (id,lesson_id,question_id,placement,category,mode,provenance,status)
      VALUES('v1','wound-healing','q-1','question','anatomy','hotspots','source-supported','draft')""")
    db.execute("""INSERT INTO study_room_visual_assets
      (id,visual_id,role,r2_key,sha256,width,height)
      VALUES('a1','v1','primary','staging/v1/a1.webp',?,1200,900)""", ("a"*64,))
    db.execute("""INSERT INTO study_room_visual_hotspots
      (id,visual_id,asset_id,x_percent,y_percent,emphasis,pearl_json)
      VALUES('h1','v1','a1',50,50,'vascular','{"en":"Clinical pearl"}')""")
    db.execute("""INSERT INTO study_room_visual_hotspots
      (id,visual_id,asset_id,x_percent,y_percent,emphasis)
      VALUES('h-null','v1',NULL,25,25,'default')""")
    expect_integrity_error(db, """INSERT INTO study_room_visual_hotspots
      (id,visual_id,asset_id,x_percent,y_percent,emphasis)
      VALUES('null-invalid-visual','missing',NULL,25,25,'default')""")
    asset_unique = False
    for index in db.execute("PRAGMA index_list(study_room_visual_assets)"):
        cols = [row[2] for row in db.execute("PRAGMA index_info('" + index[1] + "')")]
        if cols == ["id", "visual_id"]:
            asset_unique = True
    check(asset_unique, "Assets must expose UNIQUE(id, visual_id) for the composite hotspot FK")
    hotspot_fks = list(db.execute("PRAGMA foreign_key_list(study_room_visual_hotspots)"))
    check(any(row[3] == "visual_id" and row[2] == "study_room_visuals" for row in hotspot_fks),
          "Hotspots must retain an independent visual_id foreign key")
    db.execute("""INSERT INTO study_room_visuals
      (id,lesson_id,placement,category,mode,provenance,status)
      VALUES('v2','wound-healing','after-intro','anatomy','hotspots','source-supported','draft')""")
    expect_integrity_error(db, """INSERT INTO study_room_visual_hotspots
      (id,visual_id,asset_id,x_percent,y_percent,emphasis)
      VALUES('cross-visual','v2','a1',10,10,'default')""")
    expect_integrity_error(db, """INSERT INTO study_room_visual_hotspots
      (id,visual_id,x_percent,y_percent,emphasis) VALUES('h2','v1',20,20,'critical')""")
    expect_integrity_error(db, """INSERT INTO study_room_visual_hotspots
      (id,visual_id,x_percent,y_percent,emphasis) VALUES('h3','v1',20,20,'artery')""")
    expect_integrity_error(db, """INSERT INTO study_room_visual_assets
      (id,visual_id,role,r2_key,sha256,width,height)
      VALUES('bad','missing','primary','staging/x.webp',?,1200,900)""", ("b"*64,))
    db.execute("UPDATE study_room_visuals SET status='approved' WHERE id='v1'")
    check(db.execute("SELECT question_id FROM study_room_visuals WHERE id='v1'").fetchone()[0] == "q-1",
          "Question visual linkage must persist")
    db.execute("UPDATE study_room_visuals SET status='revoked' WHERE id='v1'")
    visible = db.execute("""SELECT COUNT(*) FROM study_room_visuals
      WHERE id='v1' AND status='approved'""").fetchone()[0]
    check(visible == 0, "Revoked visual must not be in the learner-approved set")
    db.close()

def test_worker_route_contracts():
    source = WORKER.read_text(encoding="utf-8")
    routes = VISUAL_ROUTES.read_text(encoding="utf-8")
    check("handleStudyRoomVisualRoutes" in source and "study-room-visuals" in source,
          "Worker entry point must delegate Study Room visual routes to the extracted module")
    check("requireSession(request, env, url.origin)" in routes and "entitlement.isAdmin" in routes,
          "Admin visual routes must require a session and the shared role/email admin decision")
    check("json({ error: \"forbidden\" }, 403)" in routes,
          "Authenticated non-admin requests must be rejected with 403")
    check('return json({error:"webp_required"},400)' in routes,
          "Non-WebP upload must return 400")
    check("file.size>512000" in routes and "image_size_must_be_16_to_500kb" in routes,
          "Oversized uploads must be rejected")
    check('visual.status==="approved"' in routes,
          "An approved visual must not accept replacement uploads")
    check("status='approved'" in routes and "approved_r2_key IS NOT NULL" in routes,
          "Learner metadata must be limited to approved visuals/assets")
    check("v.status='approved'" in routes and "a.approved_r2_key=?" in routes,
          "Learner binary route must verify current D1 approval for the exact asset key")
    check('decision==="revoked"' in routes and "await revokeVisualAssets(db,env.VISUALS" in routes,
          "Revocation route must use the D1-first revocation helper")
    check(("default: Cache" in routes or "default:Cache" in routes) and ".default.delete" in routes and "private, no-store, max-age=0" in routes,
          "Revocation must purge prior edge cache entries and learner responses must not be cached")
    check('url.searchParams.get("questionId")' in routes,
          "Learner route must support question-linked visuals")
    check("await revokeVisualAssets(db,env.VISUALS" in routes and "revokeVisualAssets" in source,
          "Revocation route must delegate to the extracted D1-first helper")
    check("const dimensions=readWebpDimensions(bytes)" in routes and 'form.get("width")' not in routes,
          "Upload dimensions must be read from the actual WebP bitstream")
    check("readWebpDimensions(bytes)" in routes and "dimensions.width!==asset.width" in routes,
          "Approval must derive dimensions from the actual WebP bytes, not trust upload metadata")
    check('"cache-control":"private, no-cache"' in routes and '"etag":etag' in routes and "if-none-match" in routes and "status:304" in routes,
          "Approved binary route must revalidate by ETag after checking D1 approval")
    check('cacheControl:"private, no-store"' in routes,
          "Approved R2 objects must not receive immutable public cache metadata")
    check("already_approved" in routes and "approval_publish_failed" in routes,
          "Approval must reject repeats and compensate partial publication")
    lifecycle = LIFECYCLE.read_text(encoding="utf-8")
    revoke = lifecycle.find("export async function revokeVisualAssets")
    clear = lifecycle.find("SET status='revoked'", revoke)
    delete = lifecycle.find("bucket.delete(asset.approved_r2_key)", revoke)
    check(revoke >= 0 and clear >= 0 and delete > clear,
          "Revocation must deny reads in D1 before storage deletion")
    publish = lifecycle.find("export async function publishVisualAssets")
    publish_d1 = lifecycle.find("await publishD1()", publish)
    rollback = lifecycle.find("await bucket.delete(key)", publish)
    check(publish >= 0 and publish_d1 > publish and rollback > publish_d1,
          "Publication must compensate R2 writes if D1 publication fails")

if __name__ == "__main__":
    test_sqlite_schema()
    test_worker_route_contracts()
    print("Study Room visual schema and route contract tests passed.")
