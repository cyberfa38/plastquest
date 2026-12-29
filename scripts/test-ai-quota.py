#!/usr/bin/env python3
"""Regression tests for PLASTQUEST's D1 AI quota reservation SQL.

Uses Python's standard-library SQLite against the real migration schema. No
Cloudflare account, production database, user session, or Gemini API is used.
"""
import concurrent.futures
import pathlib
import sqlite3
import tempfile
import threading

ROOT = pathlib.Path(__file__).resolve().parents[1]
WORKER = (ROOT / "worker" / "index.ts").read_text(encoding="utf-8")
GEMINI_ENGINE = (ROOT / "worker" / "gemini-provider-engine.ts").read_text(encoding="utf-8")
ORAL_EXAM_PROMPT = (ROOT / "worker" / "oral-exam-prompt.ts").read_text(encoding="utf-8")
TRANSLATION_ROUTE = (ROOT / "worker" / "routes" / "translation.ts").read_text(encoding="utf-8")
AI_TUTOR_ROUTE = (ROOT / "worker" / "routes" / "ai-tutor.ts").read_text(encoding="utf-8")
AI_EVALUATOR_ROUTE = (ROOT / "worker" / "routes" / "ai-evaluate.ts").read_text(encoding="utf-8")
AUDIO_SYNTHESIZE_ROUTE = (ROOT / "worker" / "routes" / "audio-synthesize.ts").read_text(encoding="utf-8")
AUDIO_TRANSCRIBE_ROUTE = (ROOT / "worker" / "routes" / "audio-transcribe.ts").read_text(encoding="utf-8")
ADMIN_AI_METRICS = (ROOT / "worker" / "routes" / "admin-ai-metrics.ts").read_text(encoding="utf-8")
ORAL_EXAM = (ROOT / "src" / "components" / "AIOralExam.tsx").read_text(encoding="utf-8")
AUDIO_METRICS_MIGRATION = ROOT / "migrations" / "0031_audio_transcription_metrics.sql"
MIGRATION = ROOT / "migrations" / "0010_ai_feature_usage.sql"

def check(condition, message):
    if not condition:
        raise AssertionError(message)

def connect(path):
    db = sqlite3.connect(path, timeout=15, isolation_level=None)
    db.execute("PRAGMA foreign_keys=ON")
    return db

def setup(path):
    db = connect(path)
    db.executescript("""
      CREATE TABLE member_profiles(user_id TEXT PRIMARY KEY);
    """)
    db.executescript(MIGRATION.read_text(encoding="utf-8"))
    db.execute("INSERT INTO member_profiles(user_id) VALUES('quota-test-user')")
    db.close()

def reserve(path, user, feature, limit, reservation_id, now="2026-12-07T12:00:00.000Z"):
    db = connect(path)
    date = now[:10]
    expires = "2026-12-07T12:10:00.000Z"
    try:
        db.execute("BEGIN IMMEDIATE")
        db.execute("""UPDATE ai_feature_usage
          SET reserved=MAX(0,reserved-(SELECT COUNT(*) FROM ai_usage_reservations
            WHERE user_id=? AND feature=? AND usage_date=? AND status='reserved' AND expires_at<=?)),
            updated_at=CURRENT_TIMESTAMP
          WHERE user_id=? AND feature=? AND usage_date=?""",
          (user, feature, date, now, user, feature, date))
        db.execute("""UPDATE ai_usage_reservations SET status='expired'
          WHERE user_id=? AND feature=? AND usage_date=? AND status='reserved' AND expires_at<=?""",
          (user, feature, date, now))
        db.execute("""INSERT OR IGNORE INTO ai_feature_usage(user_id,feature,usage_date,used,reserved)
          VALUES(?,?,?,0,0)""", (user, feature, date))
        cur = db.execute("""INSERT INTO ai_usage_reservations(id,user_id,feature,usage_date,status,expires_at)
          SELECT ?,?,?,?,'reserved',? WHERE
          (SELECT used+reserved FROM ai_feature_usage WHERE user_id=? AND feature=? AND usage_date=?)<?""",
          (reservation_id, user, feature, date, expires, user, feature, date, limit))
        if cur.rowcount:
            db.execute("""UPDATE ai_feature_usage SET reserved=reserved+1,updated_at=CURRENT_TIMESTAMP
              WHERE user_id=? AND feature=? AND usage_date=? AND EXISTS
              (SELECT 1 FROM ai_usage_reservations WHERE id=? AND status='reserved')""",
              (user, feature, date, reservation_id))
        db.execute("COMMIT")
        return cur.rowcount == 1
    except Exception:
        db.execute("ROLLBACK")
        raise
    finally:
        db.close()

def settle(path, user, reservation_id, outcome):
    db = connect(path)
    try:
        db.execute("BEGIN IMMEDIATE")
        db.execute("""UPDATE ai_feature_usage SET reserved=MAX(0,reserved-1),
          used=used+?,updated_at=CURRENT_TIMESTAMP WHERE EXISTS(
          SELECT 1 FROM ai_usage_reservations r WHERE r.id=? AND r.user_id=?
          AND r.status='reserved' AND r.user_id=ai_feature_usage.user_id
          AND r.feature=ai_feature_usage.feature AND r.usage_date=ai_feature_usage.usage_date)""",
          (1 if outcome == "committed" else 0, reservation_id, user))
        db.execute("""UPDATE ai_usage_reservations SET status=?
          WHERE id=? AND user_id=? AND status='reserved'""",
          (outcome, reservation_id, user))
        db.execute("COMMIT")
    except Exception:
        db.execute("ROLLBACK")
        raise
    finally:
        db.close()

def usage(path, user="quota-test-user", feature="ai_tutor", date="2026-12-07"):
    db = connect(path)
    row = db.execute("""SELECT used,reserved FROM ai_feature_usage
      WHERE user_id=? AND feature=? AND usage_date=?""", (user, feature, date)).fetchone()
    db.close()
    return row or (0, 0)

def section(start, end):
    begin = WORKER.find(start)
    check(begin >= 0, f"Worker route/function missing: {start}")
    finish = WORKER.find(end, begin + len(start))
    check(finish > begin, f"Worker section boundary missing: {end}")
    return WORKER[begin:finish]

def ordered(source, *fragments):
    positions = [source.find(fragment) for fragment in fragments]
    check(all(position >= 0 for position in positions),
          f"Expected route contract fragment missing: {fragments}")
    check(positions == sorted(positions),
          f"Quota lifecycle order changed: {fragments}")

def test_worker_route_contracts():
    # These are source-level route contract tests, deliberately avoiding auth,
    # external Gemini calls, and production D1. They catch accidental changes
    # to the critical reserve/provider/persist/settle ordering.
    tutor = AI_TUTOR_ROUTE
    ordered(tutor,
        'if (!question) return json({ error: "question_required" }, 400);',
        'deps.reserveAiUsage(env, sessionResult.user.id, "ai_tutor"',
        'callGemini(env, prompt, 2800,',
        'deps.settleAiReservation(env, sessionResult.user.id, quota.reservationId, "committed")')
    check('deps.settleAiReservation(env, sessionResult.user.id, quota.reservationId, "released")' in tutor,
          "Tutor provider/parse failures must release the reservation")
    check('deps.reserveGlobalAiUsage(env, "ai_tutor"' in tutor and
          'deps.settleGlobalAiUsage(env, globalQuota.reservation, "released")' in tutor and
          'deps.settleGlobalAiUsage(env, globalQuota.reservation, "committed")' in tutor,
          "Tutor must reserve, commit and release the global AI budget")

    tts = AUDIO_SYNTHESIZE_ROUTE
    ordered(tts,
        'if (!env.DB) return json({ error: "database_not_configured" }, 503);',
        'if (!env.GOOGLE_TTS_API_KEY) return json({ error: "cloud_tts_not_configured", fallback: "native" }, 503);',
        'const monthlyLimit = entitlement.plan === "pro" ? 100000 : 30000;',
        'const platformReserved = (reserved[2]?.meta?.changes || 0) === 1;',
        'const userReserved = (reserved[3]?.meta?.changes || 0) === 1;',
        'const providerResponse = await deps.fetchProvider(',
        'committed = true;',
        'if (!committed)')
    check('<=900000' in tts and 'Chirp3-HD-' in tts and 'fallback: "native"' in tts,
          "Cloud TTS must preserve platform/user caps, voice selection and native fallback")
    check('handleAudioSynthesizeRoute' in WORKER and 'handleAudioSynthesizeRoute(request, env, url' in WORKER,
          "Cloud TTS must be routed through the extracted handler")

    check('const AI_LEARNER_MODELS = ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite"] as const;' in WORKER and 'const AI_PROVIDER_OPTIONS = { maxAttempts: 1, retryDelayMs: 400, timeoutMs: 20000 };' in GEMINI_ENGINE and 'const configuredPrimary = env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";' in GEMINI_ENGINE,
          "All AI features must share the bounded provider retry and timeout policy")
    check('models: [...dependencies.aiLearnerModels]' in TRANSLATION_ROUTE and 'expectJson: true,' in TRANSLATION_ROUTE and 'validateJson: (value: any) => typeof value?.translation === "string"' in TRANSLATION_ROUTE,
          "Translation must use the shared fallback order and validate JSON before accepting a model response")
    check('options.maxAttempts ?? AI_PROVIDER_OPTIONS.maxAttempts' in GEMINI_ENGINE and
          'options.retryDelayMs ?? AI_PROVIDER_OPTIONS.retryDelayMs' in GEMINI_ENGINE,
          "All Gemini callers must inherit the shared bounded retry policy")
    check('requestedModels?.length ? requestedModels : [configuredPrimary, ...AI_FALLBACK_MODELS]' in GEMINI_ENGINE and 'Do not silently prepend GEMINI_MODEL' in GEMINI_ENGINE,
          "Every Gemini feature must respect GEMINI_MODEL and then use the shared fallback chain")
    check("const MAX_RECORDING_DURATION_MS = 6 * 60 * 1000;" in ORAL_EXAM and "MAX_RECORDING_DURATION_MS);" in ORAL_EXAM and "under 6 minutes" in ORAL_EXAM and "under 6 minutes" in AUDIO_TRANSCRIBE_ROUTE,
          "Whisper dictation must enforce and communicate the six-minute recording limit in both client and Worker")
    check('audioEntitlement.plan === "pro" ? 10000 : 5' in AUDIO_TRANSCRIBE_ROUTE and "now, transcriptionLimit, userId, today, now" in AUDIO_TRANSCRIBE_ROUTE,
          "Free weekly dictation allowance and hidden Pro fair-use safeguard must be enforced server-side")
    check("entitlements?.plan==='free'&&" in ORAL_EXAM,
          "Only Free users should see the Whisper quota meter")
    check("function audioWeekKey" in WORKER and "function usagePeriodKey" in WORKER, "Voice and Oral Exam quotas must use weekly UTC periods")

    check("const VOICE_CAPTURE_BITRATE = 64_000;" in ORAL_EXAM and
          "audioBitsPerSecond: VOICE_CAPTURE_BITRATE" in ORAL_EXAM and
          "return new MediaRecorder(stream, mimeType ? { mimeType } : undefined);" in ORAL_EXAM,
          "Whisper voice capture must prefer a speech-appropriate 64 kbps payload and retain a compatibility fallback")
    check("acquiredStream?.getTracks().forEach(track=>track.stop())" in ORAL_EXAM and
          "audioChunksRef.current=[];return;" in ORAL_EXAM,
          "Whisper capture must release microphone tracks on setup failure and clear oversized recordings")
    check('const TRANSCRIPTION_PRIMARY_MODEL = "@cf/openai/whisper-large-v3-turbo";' in WORKER and
          'const TRANSCRIPTION_FALLBACK_MODEL = "@cf/openai/whisper";' in WORKER,
          "Voice dictation must have a primary and compatible Whisper fallback model")
    check('audio: Array.from(bytes)' in WORKER and
          'bytes.byteLength > TRANSCRIPTION_FALLBACK_MAX_BYTES' in WORKER and
          'deps.runTranscription(env, bytes, audioBase64)' in AUDIO_TRANSCRIBE_ROUTE,
          "Whisper fallback must use the documented byte-array input and guard memory for large uploads")
    check('async function recordAudioTranscriptionMetric(' in WORKER and
          'INSERT INTO audio_transcription_metrics' in WORKER and
          'fallback_skipped_large_audio' in WORKER and 'fallback_skipped_large_audio' in AUDIO_TRANSCRIBE_ROUTE and
          'audioSummary: audioSummary.results' in ADMIN_AI_METRICS and
          'audioRecent: audioRecent.results' in ADMIN_AI_METRICS,
          "Whisper success, fallback and failure telemetry must be recorded and available to the admin endpoint")
    audio_migration = AUDIO_METRICS_MIGRATION.read_text(encoding="utf-8")
    check("CREATE TABLE IF NOT EXISTS audio_transcription_metrics" in audio_migration and
          "provider_ms" in audio_migration and "upload_bytes" in audio_migration and
          "fallback_used" in audio_migration and "user_id TEXT" not in audio_migration and
          "transcript TEXT" not in audio_migration,
          "Whisper telemetry schema must be operational-only and exclude user and transcript data")
    audio_db = sqlite3.connect(":memory:")
    audio_db.executescript(audio_migration)
    audio_db.execute(
        "INSERT INTO audio_transcription_metrics (day, model, outcome, category, provider_ms, upload_bytes, fallback_used) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ("2026-12-10", "whisper", "success", "fallback_after_primary_error", 1800, 1200000, 1)
    )
    audio_row = audio_db.execute(
        "SELECT model, outcome, fallback_used FROM audio_transcription_metrics"
    ).fetchone()
    check(audio_row == ("whisper", "success", 1),
          "Whisper telemetry migration must accept a fallback success event")
    audio_db.close()
    check('Audio, transcripts, user IDs and clinical content are never stored' in (ROOT / "src" / "components" / "TranslationMetrics.tsx").read_text(encoding="utf-8"),
          "Admin Center must explicitly document the privacy boundary for Whisper telemetry")

    check('const AI_CLINICAL_RELIABILITY_POLICY = `CLINICAL RELIABILITY:' in WORKER,
          "Shared clinical reliability policy is missing")
    check('CREATE TABLE IF NOT EXISTS ai_cache' in (ROOT / "migrations" / "0032_ai_reliability_cache_cooldown_idempotency.sql").read_text(encoding="utf-8") and
          'CREATE TABLE IF NOT EXISTS ai_model_cooldown' in (ROOT / "migrations" / "0032_ai_reliability_cache_cooldown_idempotency.sql").read_text(encoding="utf-8") and
          'CREATE TABLE IF NOT EXISTS ai_request_idempotency' in (ROOT / "migrations" / "0032_ai_reliability_cache_cooldown_idempotency.sql").read_text(encoding="utf-8"),
          "D1 cache, model cooldown and idempotency tables must be migrated")
    check('finishReason === "STOP"' in GEMINI_ENGINE and 'computeCooldownSeconds(response.headers.get("retry-after")' in GEMINI_ENGINE,
          "Gemini repair must be STOP-only and 429 cooldown must honor Retry-After")
    check('calculateFiveDomainAverage(rubricScores, ORAL_EXAM_RUBRIC_KEYS)' in WORKER and
          'responseSchema:isFinal?(staticReference?ORAL_EXAM_DYNAMIC_RESPONSE_SCHEMA:ORAL_EXAM_FULL_RESPONSE_SCHEMA)' in WORKER,
          "Oral Exam must use native schemas and deterministic server-side scoring")
    check('case_static_reference' in WORKER and 'STATIC CASE REFERENCE IS PROVIDED BY THE SERVER' in ORAL_EXAM_PROMPT,
          "Oral Exam must support static case references with a dynamic-only evaluation")
    evaluator = AI_EVALUATOR_ROUTE
    ordered(evaluator,
        'deps.claimAiIdempotency(env.DB!, user.id, "ai_evaluator"',
        'deps.reserveAiUsage(env, user.id, "ai_evaluator"',
        'schemaRetryAttempts: 1',
        'validateJson: deps.isValidEvaluationReport',
        'INSERT INTO ai_evaluations',
        'deps.settleAiReservation(env, user.id, quota.reservationId, "committed")')
    check('deps.isValidEvaluationReport' in evaluator and 'deps.normalizeEvaluationWeakPointTags' in evaluator,
          "Evaluator must validate the complete report and normalize weak-point tags")
    check('deps.releaseAiIdempotency' in evaluator and 'deps.completeAiIdempotency' in evaluator,
          "Evaluator must preserve idempotency release and completion")
    check('deps.reserveGlobalAiUsage' in evaluator and 'deps.settleGlobalAiUsage' in evaluator,
          "Evaluator must preserve global AI budget reservation lifecycle")
    for fragment in (
        'deps.settleAiReservation(env, user.id, quota.reservationId, "released")',
        'deps.releaseAiIdempotency(env.DB!, idempotencyClaim)',
        'return json({ error: "ai_evaluation_save_failed"',
        'Your weekly evaluation credit has not been consumed.',
    ):
        check(fragment in evaluator, f"Evaluator failure refund/idempotency contract missing: {fragment}")

    oral = section('if (url.pathname === "/api/ai/oral-exam" && request.method === "POST")',
                   'if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);')
    check('stage==="start"\n          ? await reserveAiUsage(env,sessionResult.user.id,"ai_oral_exam",oralExamLimit)' in oral,
          "Oral Exam must reserve quota only at start")
    check('reservationId:null as string|null' in oral,
          "Oral Exam continue requests must not create a quota reservation")
    check('models:[...AI_LEARNER_MODELS],timeoutMs:isFinal?18000:12000' in oral and 'in_flight_token=NULL,in_flight_expires_at=NULL' in oral,
          "Oral Exam must use the available model pool and release its session lock immediately after provider/schema failure")
    ordered(oral,
        'callGemini(env,prompt',
        'INSERT INTO ai_oral_exam_sessions',
        'settleAiReservation(env,sessionResult.user.id,quota.reservationId,"committed")')
    check('oral_exam_session_save_failed' in oral and
          'settleAiReservation(env,sessionResult.user.id,quota.reservationId,"released")' in oral,
          "Oral Exam session-save failure must release a start reservation")
    check('oral_exam_evaluation_history_save_failed' in oral,
          "Secondary history failure must not invalidate a durably completed exam")

    entitlement = section('async function getEntitlement(', 'async function readAiUsage(')
    check('profile?.role==="admin"' in entitlement and 'adminEmails.includes(email)' in entitlement,
          "Admin role and configured admin email must both be recognized")
    check('plan:isAdmin?"pro":activePlan(row)' in entitlement,
          "Admin entitlement must override subscription plan")

    limits = section('const AI_DAILY_LIMITS:', 'function activePlan(')
    for fragment in (
        'ai_oral_exam:1,ai_evaluator:1,ai_tutor:5',
        'ai_oral_exam:10000,ai_evaluator:10000,ai_tutor:10000',
    ):
        check(fragment in limits, f"Expected Free/Pro quota limits missing: {fragment}")

    global_migration = ROOT / "migrations" / "0043_ai_global_daily_budget.sql"
    check(global_migration.exists(), "Global AI capacity migration is missing")
    global_schema = global_migration.read_text(encoding="utf-8")
    for fragment in (
        "CREATE TABLE IF NOT EXISTS ai_global_usage_daily",
        "CREATE TABLE IF NOT EXISTS ai_global_usage_reservations",
        "CHECK (generations >= 0)",
        "CHECK (reserved >= 0)",
        "idx_ai_global_usage_reservations_day_status_expiry",
    ):
        check(fragment in global_schema, f"Global AI budget schema fragment missing: {fragment}")
    check("user_id TEXT" not in global_schema and "prompt TEXT" not in global_schema and "clinical_text" not in global_schema,
          "Global AI budget tables must remain aggregate-only and privacy-safe")
    check("async function reserveGlobalAiUsage" in WORKER and
          "async function settleGlobalAiUsage" in WORKER and
          "AI_GLOBAL_DAILY_BUDGET" in WORKER and
          "Math.ceil(platformBudget*1.15)" in WORKER,
          "Worker must enforce a bounded global budget and active Oral Exam grace")
    check("ai_capacity_temporarily_paused" in WORKER and
          "global_budget_exhausted" in WORKER,
          "Global capacity pauses must use the stable client error and aggregate admin metric")
    check("reserveGlobalAiUsage" in AI_TUTOR_ROUTE and "settleGlobalAiUsage" in AI_TUTOR_ROUTE,
          "Global capacity reservation lifecycle missing from extracted AI Tutor route")
    check("deps.reserveGlobalAiUsage" in AI_EVALUATOR_ROUTE and "deps.settleGlobalAiUsage" in AI_EVALUATOR_ROUTE,
          "Global capacity reservation lifecycle missing from extracted AI Evaluator route")
    check("reserveGlobalAiUsage(env,\"ai_oral_exam\",globalLimit)" in oral and
          "settleGlobalAiUsage(env,globalQuota!,\"committed\")" in oral and
          "if(globalQuota&&!globalQuotaCommitted)await settleGlobalAiUsage" in oral,
          "Oral Exam must reserve every turn, commit valid generations and release failed turns")
    check('deps.aiDailyLimit(env, entitlement.plan, "ai_tutor")' in tutor and
          'deps.aiDailyLimit(env, entitlement.plan, "ai_evaluator")' in AI_EVALUATOR_ROUTE and
          'aiDailyLimit(env,entitlement.plan,"ai_oral_exam")' in oral,
          "All routes must use validated environment-aware personal quota limits")


def main():
    # Guard the test against silently drifting away from the Worker implementation.
    for fragment in (
        "INSERT INTO ai_usage_reservations(id,user_id,feature,usage_date,status,expires_at) SELECT",
        "used+reserved",
        "SET reserved=MAX(0,reserved-1),used=used+?",
        "status='reserved'",
        "expires_at<=?",
    ):
        check(fragment in WORKER, f"Worker quota SQL changed; review test fixture: {fragment}")
    check(MIGRATION.exists(), "AI quota migration is missing")
    test_worker_route_contracts()

    with tempfile.TemporaryDirectory(prefix="plastquest-ai-quota-") as tmp:
        path = str(pathlib.Path(tmp) / "quota.sqlite")
        setup(path)

        # Simultaneous reservations cannot exceed a one-credit free limit.
        barrier = threading.Barrier(20)
        def contender(i):
            barrier.wait()
            return reserve(path, "quota-test-user", "ai_tutor", 1, f"race-{i}")
        with concurrent.futures.ThreadPoolExecutor(max_workers=20) as pool:
            results = list(pool.map(contender, range(20)))
        check(sum(results) == 1, f"Concurrency limit breached: {sum(results)} reservations")
        check(usage(path) == (0, 1), f"Unexpected reserved counters: {usage(path)}")

        # Commit consumes exactly one credit; a repeated settlement is a no-op.
        db = connect(path)
        reservation = db.execute("SELECT id FROM ai_usage_reservations WHERE status='reserved'").fetchone()[0]
        db.close()
        settle(path, "quota-test-user", reservation, "committed")
        settle(path, "quota-test-user", reservation, "committed")
        check(usage(path) == (1, 0), f"Commit/idempotency failed: {usage(path)}")

        # A failed provider/save path releases the reservation without consuming credit.
        check(reserve(path, "quota-test-user", "ai_evaluator", 3, "release-case"), "Expected reservation")
        settle(path, "quota-test-user", "release-case", "released")
        settle(path, "quota-test-user", "release-case", "released")
        check(usage(path, feature="ai_evaluator") == (0, 0), "Release consumed quota or leaked reservation")

        # The free limit is enforced after previous credits have been committed.
        check(reserve(path, "quota-test-user", "ai_oral_exam", 1, "oral-once"), "First oral exam should reserve")
        settle(path, "quota-test-user", "oral-once", "committed")
        check(not reserve(path, "quota-test-user", "ai_oral_exam", 1, "oral-twice"),
              "Free oral exam limit was exceeded")

        # Expired reservations are cleared and can no longer block today's quota.
        check(reserve(path, "quota-test-user", "ai_tutor", 2, "expires-soon"), "Expected reservation")
        db = connect(path)
        db.execute("UPDATE ai_usage_reservations SET expires_at='2026-12-07T11:00:00.000Z' WHERE id='expires-soon'")
        db.close()
        check(reserve(path, "quota-test-user", "ai_tutor", 2, "after-expiry"),
              "Expired reservation should be reclaimed")
        check(usage(path) == (1, 1), f"Expiry cleanup counters incorrect: {usage(path)}")

    print("AI quota regression tests passed (SQLite + Worker route contracts; no production or Gemini calls).")

if __name__ == "__main__":
    main()
