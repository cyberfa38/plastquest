import type { Env } from "../index";

const constantTimeEqual = (left: string, right: string): boolean => {
  const a = new TextEncoder().encode(left), b = new TextEncoder().encode(right);
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) mismatch |= a[i] ^ b[i];
  return mismatch === 0;
};

async function fetchRevenueCatEntitlementSnapshot(
  env: Env, appUserId: string, entitlementId: string
): Promise<{plan:"free"|"pro";status:string;productId:string|null;periodStart:string|null;periodEnd:string|null}> {
  if (!env.REVENUECAT_SECRET_API_KEY) throw new Error("revenuecat_secret_api_key_not_configured");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const response = await fetch("https://api.revenuecat.com/v1/subscribers/" + encodeURIComponent(appUserId), {
      method: "GET",
      headers: { Authorization: "Bearer " + env.REVENUECAT_SECRET_API_KEY, Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("revenuecat_subscriber_http_" + response.status);
    const payload: any = await response.json();
    const subscriber = payload?.subscriber || {};
    const entitlement = subscriber?.entitlements?.[entitlementId] || null;
    const now = Date.now();
    const expiryMs = entitlement?.expires_date ? Date.parse(entitlement.expires_date) : null;
    const graceMs = entitlement?.grace_period_expires_date ? Date.parse(entitlement.grace_period_expires_date) : null;
    const active = !!entitlement && (
      entitlement.expires_date === null ||
      (Number.isFinite(expiryMs) && Number(expiryMs) > now) ||
      (Number.isFinite(graceMs) && Number(graceMs) > now)
    );
    const productId = typeof entitlement?.product_identifier === "string" ? entitlement.product_identifier : null;
    const subscriptions = subscriber?.subscriptions || {};
    const subscription = productId
      ? (subscriptions[productId] || subscriptions[productId.split(":")[0]] || Object.values(subscriptions).find((item: any) => item?.product_identifier === productId))
      : null;
    const status = active
      ? (subscription?.billing_issues_detected_at ? "past_due" : subscription?.unsubscribe_detected_at ? "cancelled" : "active")
      : "expired";
    const periodStart = typeof entitlement?.purchase_date === "string" ? entitlement.purchase_date : null;
    const periodEnd = active
      ? (Number.isFinite(graceMs) && Number(graceMs) > now
          ? new Date(Number(graceMs)).toISOString()
          : Number.isFinite(expiryMs) ? new Date(Number(expiryMs)).toISOString() : null)
      : new Date(now).toISOString();
    return { plan: active ? "pro" : "free", status, productId, periodStart, periodEnd };
  } finally {
    clearTimeout(timer);
  }
}

export async function handleRevenueCatWebhookRoute(
  request: Request,
  env: Env,
  url: URL,
  deps: { json(data: unknown, status?: number): Response },
): Promise<Response | null> {
  if (url.pathname !== "/api/webhooks/revenuecat" || request.method !== "POST") return null;
  const { json } = deps;
        if (!env.DB) return json({ error: "database_not_configured" }, 503);
        if (!env.REVENUECAT_WEBHOOK_SECRET && !env.REVENUECAT_WEBHOOK_AUTHORIZATION) return json({ error: "revenuecat_webhook_not_configured" }, 503);
        const rawBody = await request.text();
        if (rawBody.length > 262144) return json({ error: "webhook_payload_too_large" }, 413);

        const authorization = request.headers.get("authorization") || "";
        const expectedAuthorization = env.REVENUECAT_WEBHOOK_AUTHORIZATION || "";
        const authorizationValid = !!expectedAuthorization && (
          constantTimeEqual(authorization, expectedAuthorization) ||
          constantTimeEqual(authorization, "Bearer " + expectedAuthorization) ||
          (authorization.startsWith("Bearer ") && constantTimeEqual(authorization.slice(7), expectedAuthorization))
        );
        let signatureValid = false;
        const signatureHeader = request.headers.get("x-revenuecat-webhook-signature") || "";
        if (signatureHeader && env.REVENUECAT_WEBHOOK_SECRET) {
          const signatureParts = Object.fromEntries(signatureHeader.split(",").map((part:string) => {
            const separator = part.indexOf("=");
            return separator > 0 ? [part.slice(0, separator).trim(), part.slice(separator + 1).trim()] : ["", ""];
          }));
          const signatureTimestamp = signatureParts.t || "";
          const suppliedSignature = signatureParts.v1 || "";
          const timestampSeconds = Number(signatureTimestamp);
          if (/^\d{10}$/.test(signatureTimestamp) && /^[a-fA-F0-9]{64}$/.test(suppliedSignature) &&
              Number.isFinite(timestampSeconds) && Math.abs(Date.now() / 1000 - timestampSeconds) <= 300) {
            try {
              const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.REVENUECAT_WEBHOOK_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
              const signedBytes = new TextEncoder().encode(signatureTimestamp + "." + rawBody);
              const digest = new Uint8Array(await crypto.subtle.sign("HMAC", key, signedBytes));
              const expectedSignature = Array.from(digest).map(byte => byte.toString(16).padStart(2, "0")).join("");
              signatureValid = constantTimeEqual(suppliedSignature.toLowerCase(), expectedSignature);
            } catch { signatureValid = false; }
          }
        }
        if (!authorizationValid && !signatureValid) return json({ error: "invalid_webhook_authentication" }, 401);

        let payload: any;
        try { payload = JSON.parse(rawBody); } catch { return json({ error: "invalid_json" }, 400); }
        const event = payload?.event;
        const eventId = typeof event?.id === "string" ? event.id.trim() : "";
        const eventType = typeof event?.type === "string" ? event.type.trim().toUpperCase() : "";
        if (!eventId || eventId.length > 200 || !eventType || eventType.length > 80) return json({ error: "invalid_revenuecat_event" }, 400);
        if (eventType === "TEST") return json({ received: true, test: true });

        const incomingAppUserId = typeof event?.app_user_id === "string" ? event.app_user_id.trim() : "";
        const aliases = Array.isArray(event.aliases) ? event.aliases.filter((value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 200).slice(0, 20) : [];
        const originalAppUserId = typeof event.original_app_user_id === "string" ? event.original_app_user_id.trim() : "";
        const isTransfer = eventType === "TRANSFER";
        const transferFrom = Array.isArray(event.transferred_from) ? event.transferred_from.filter((value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 200).slice(0, 20) : [];
        const transferTo = Array.isArray(event.transferred_to) ? event.transferred_to.filter((value: unknown): value is string => typeof value === "string" && value.length > 0 && value.length <= 200).slice(0, 20) : [];
        if ((!isTransfer && (!incomingAppUserId || incomingAppUserId.length > 200)) || (isTransfer && (!transferFrom.length || !transferTo.length))) {
          return json({ error: "invalid_revenuecat_event_identity" }, 400);
        }

        const requiredEntitlement = env.REVENUECAT_ENTITLEMENT_ID || "pro";
        const entitlementIds = Array.isArray(event.entitlement_ids) ? event.entitlement_ids.filter((value: unknown): value is string => typeof value === "string") : [];
        const productId = typeof event.product_id === "string" ? event.product_id : null;
        const purchasedAt = Number(event.purchased_at_ms);
        const expirationAt = Number(event.expiration_at_ms);
        const gracePeriodAt = Number(event.grace_period_expiration_at_ms);
        const periodStart = Number.isFinite(purchasedAt) && purchasedAt > 0 && purchasedAt < 8640000000000000 ? new Date(purchasedAt).toISOString() : null;
        const periodEnd = Number.isFinite(expirationAt) && expirationAt > 0 && expirationAt < 8640000000000000 ? new Date(expirationAt).toISOString() : null;
        const eventTimestamp = Number(event.event_timestamp_ms);
        const validEventTimestamp = Number.isFinite(eventTimestamp) && eventTimestamp > 0 && eventTimestamp < 8640000000000000;
        const timestamp = validEventTimestamp ? Math.trunc(eventTimestamp) : null;
        const hasProEntitlement = entitlementIds.includes(requiredEntitlement) || eventType === "TEMPORARY_ENTITLEMENT_GRANT";

        if (isTransfer && !env.REVENUECAT_SECRET_API_KEY) return json({ error: "revenuecat_secret_api_key_required_for_transfer_reconciliation" }, 503);
        const transferAccounts: Array<{id:string;name:string|null}> = [];
        let account: {id:string;name:string|null}|null = null;
        if (isTransfer) {
          const transferIds = [...new Set([...transferFrom, ...transferTo])].slice(0, 20);
          const placeholders = transferIds.map(() => "?").join(",");
          const found = await env.DB.prepare("SELECT id,name FROM user WHERE id IN (" + placeholders + ")").bind(...transferIds).all<{id:string;name:string|null}>();
          transferAccounts.push(...(found.results || []));
        } else {
          const candidateIds = [...new Set([incomingAppUserId, originalAppUserId, ...aliases].filter(Boolean))];
          const directAccount = await env.DB.prepare("SELECT id,name FROM user WHERE id=?").bind(incomingAppUserId).first<{id:string;name:string|null}>();
          const fallbackIds = candidateIds.filter((id: string) => id !== incomingAppUserId);
          const fallbackPlaceholders = fallbackIds.map(() => "?").join(",");
          account = directAccount || (fallbackIds.length ? await env.DB.prepare("SELECT id,name FROM user WHERE id IN (" + fallbackPlaceholders + ") LIMIT 1").bind(...fallbackIds).first<{id:string;name:string|null}>() : null);
          if (!account) return json({ error: "revenuecat_app_user_not_found" }, 404);
        }

        const cancelReason = typeof event.cancel_reason === "string" ? event.cancel_reason.toUpperCase() : "";
        const reconcileRefund = eventType === "CANCELLATION" && cancelReason === "CUSTOMER_SUPPORT";
        const snapshots = new Map<string, Awaited<ReturnType<typeof fetchRevenueCatEntitlementSnapshot>>>();
        if (isTransfer || (reconcileRefund && env.REVENUECAT_SECRET_API_KEY)) {
          const accountsToReconcile = isTransfer ? transferAccounts : (account ? [account] : []);
          try {
            const reconciled = await Promise.all(accountsToReconcile.map(async item => (
              [item.id, await fetchRevenueCatEntitlementSnapshot(env, item.id, requiredEntitlement)] as const
            )));
            for (const [id, snapshot] of reconciled) snapshots.set(id, snapshot);
          } catch (error) {
            console.error("revenuecat_subscriber_reconciliation_failed", error instanceof Error ? error.message : "unknown");
            return json({ error: "revenuecat_subscriber_reconciliation_failed" }, 503);
          }
        }

        let nextPlan: "free" | "pro" | null = null;
        let nextStatus: string | null = null;
        let nextPeriodEnd = periodEnd;
        if (!isTransfer && hasProEntitlement) {
          if (["INITIAL_PURCHASE", "RENEWAL", "PRODUCT_CHANGE", "UNCANCELLATION", "NON_RENEWING_PURCHASE", "TEMPORARY_ENTITLEMENT_GRANT", "SUBSCRIPTION_EXTENDED", "REFUND_REVERSED"].includes(eventType)) {
            nextPlan = "pro"; nextStatus = "active";
          } else if (eventType === "CANCELLATION") {
            if (cancelReason === "BILLING_ERROR") {
              // Wait for EXPIRATION or RENEWAL; a failed charge alone does not revoke access.
            } else if (cancelReason === "CUSTOMER_SUPPORT" && env.REVENUECAT_SECRET_API_KEY && account) {
              const snapshot = snapshots.get(account.id);
              if (snapshot) {
                nextPlan = snapshot.plan; nextStatus = snapshot.status;
                nextPeriodEnd = snapshot.periodEnd;
              }
            } else {
              // Cancellation normally stops renewal, but access continues until expiration.
              nextPlan = "pro"; nextStatus = "cancelled";
            }
          } else if (eventType === "EXPIRATION") {
            nextPlan = "free"; nextStatus = "expired";
            nextPeriodEnd = periodEnd || new Date().toISOString();
          } else if (eventType === "SUBSCRIPTION_PAUSED") {
            // Pause is scheduled at the end of the current period; keep Pro until EXPIRATION.
            nextPlan = "pro"; nextStatus = "cancelled";
          }
          // BILLING_ISSUE alone does not mean access has expired.
        }
        if (eventType === "TEMPORARY_ENTITLEMENT_GRANT" && nextPlan === "pro") {
          const grantStart = validEventTimestamp ? eventTimestamp : Date.now();
          nextPeriodEnd = new Date(grantStart + 24 * 60 * 60 * 1000).toISOString();
        }

        const storedAppUserId = isTransfer
          ? (transferTo.find((id: string) => transferAccounts.some(item => item.id === id)) || transferTo[0] || ("transfer:" + eventId)).slice(0,200)
          : account!.id;
        const statements = [
          env.DB.prepare("INSERT OR IGNORE INTO subscription_events(event_id,event_type,app_user_id,product_id,entitlement_ids_json,event_timestamp_ms,payload_json) VALUES(?,?,?,?,?,?,?)")
            .bind(eventId,eventType,storedAppUserId,productId,JSON.stringify(entitlementIds),timestamp,JSON.stringify(payload)),
        ];
        const appendAccountUpdate = (target: {id:string;name:string|null}, snapshot?: Awaited<ReturnType<typeof fetchRevenueCatEntitlementSnapshot>>) => {
          statements.push(env.DB!.prepare("INSERT OR IGNORE INTO member_profiles(user_id,display_name) VALUES(?,?)").bind(target.id,target.name || "Resident"));
          statements.push(env.DB!.prepare("INSERT OR IGNORE INTO user_entitlements(user_id,plan,status,source) VALUES(?,'free','active','default')").bind(target.id));
          if (snapshot) {
            statements.push(env.DB!.prepare("UPDATE user_entitlements SET plan=?,status=?,source='app_store',provider='revenuecat',product_id=?,current_period_start=?,current_period_end=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND source NOT IN ('manual','promo') AND EXISTS(SELECT 1 FROM subscription_events WHERE event_id=? AND processed_at IS NULL)")
              .bind(snapshot.plan,snapshot.status,snapshot.productId,snapshot.periodStart,snapshot.periodEnd,target.id,eventId));
          } else if (nextPlan && nextStatus && account && target.id === account.id) {
            statements.push(env.DB!.prepare("UPDATE user_entitlements SET plan=?,status=?,source='app_store',provider='revenuecat',product_id=?,current_period_start=COALESCE(?,current_period_start),current_period_end=COALESCE(?,current_period_end),updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND source NOT IN ('manual','promo') AND EXISTS(SELECT 1 FROM subscription_events WHERE event_id=? AND processed_at IS NULL) AND (? IS NULL OR NOT EXISTS(SELECT 1 FROM subscription_events newer WHERE newer.app_user_id=? AND newer.processed_at IS NOT NULL AND newer.event_timestamp_ms>?))")
              .bind(nextPlan,nextStatus,productId,periodStart,nextPeriodEnd,target.id,eventId,timestamp,target.id,timestamp));
          }
        };
        if (isTransfer) {
          for (const target of transferAccounts) appendAccountUpdate(target,snapshots.get(target.id));
        } else if (account) {
          appendAccountUpdate(account,reconcileRefund && env.REVENUECAT_SECRET_API_KEY ? snapshots.get(account.id) : undefined);
        }
        statements.push(env.DB.prepare("UPDATE subscription_events SET processed_at=CURRENT_TIMESTAMP WHERE event_id=? AND processed_at IS NULL").bind(eventId));
        const results = await env.DB.batch(statements);
        if (!(results[0]?.meta?.changes || 0)) return json({ received: true, duplicate: true });
        return json({ received: true, duplicate: false, entitlementUpdated: isTransfer ? transferAccounts.length > 0 : !!(nextPlan && nextStatus) });
      
}
