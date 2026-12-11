import { env, exports } from "cloudflare:workers";
import { http, HttpResponse } from "msw";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { network } from "./network";

let userCounter = 0;

async function createAuthenticatedUser() {
  const email = `revenuecat-test-${Date.now()}-${++userCounter}@example.test`;
  const response = await exports.default.fetch(new Request("https://example.com/api/auth/sign-up/email", {
    method: "POST",
    headers: { "content-type": "application/json", origin: "https://example.com" },
    body: JSON.stringify({ name: "RevenueCat Test", email, password: "Test-password-2026!" }),
  }));
  expect(response.status).toBe(200);
  const user = await env.DB.prepare("SELECT id FROM user WHERE email=?")
    .bind(email).first<{ id: string }>();
  expect(user?.id).toBeTruthy();
  return user!.id;
}

function transferPayload(userId: string) {
  return {
    event: {
      id: `transfer-${Date.now()}-${userId}`,
      type: "TRANSFER",
      app_user_id: userId,
      transferred_from: ["legacy-app-user"],
      transferred_to: [userId],
      entitlement_ids: ["pro"],
      product_id: "prod_monthly",
      event_timestamp_ms: Date.now(),
    },
  };
}

beforeEach(() => {
  env.REVENUECAT_WEBHOOK_AUTHORIZATION = "webhook-test-token";
  env.REVENUECAT_ENTITLEMENT_ID = "pro";
  env.REVENUECAT_PUBLIC_API_KEY = "test_public_sdk_key";
  env.REVENUECAT_SECRET_API_KEY = undefined;
});

afterEach(() => {
  env.REVENUECAT_WEBHOOK_AUTHORIZATION = undefined;
  env.REVENUECAT_ENTITLEMENT_ID = undefined;
  env.REVENUECAT_PUBLIC_API_KEY = undefined;
  env.REVENUECAT_SECRET_API_KEY = undefined;
  network.resetHandlers();
});

describe("RevenueCat webhook server reconciliation", () => {
  it("does not use the public SDK key when a transfer requires server reconciliation", async () => {
    const userId = await createAuthenticatedUser();
    const response = await exports.default.fetch(new Request("https://example.com/api/webhooks/revenuecat", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer webhook-test-token" },
      body: JSON.stringify(transferPayload(userId)),
    }));

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toEqual({
      error: "revenuecat_secret_api_key_required_for_transfer_reconciliation",
    });
    const events = await env.DB.prepare("SELECT COUNT(*) AS total FROM subscription_events")
      .first<{ total: number }>();
    expect(events?.total).toBe(0);
  });

  it("uses the server-only secret key to reconcile transferred entitlements", async () => {
    const userId = await createAuthenticatedUser();
    env.REVENUECAT_SECRET_API_KEY = "sk_test_server_secret";
    let authorizationHeader = "";

    network.use(http.get("https://api.revenuecat.com/v1/subscribers/:appUserId", ({ request }) => {
      authorizationHeader = request.headers.get("authorization") || "";
      return HttpResponse.json({
        subscriber: {
          entitlements: {
            pro: {
              expires_date: "2099-01-01T00:00:00Z",
              purchase_date: "2026-12-11T00:00:00Z",
              product_identifier: "prod_monthly",
            },
          },
          subscriptions: {},
        },
      });
    }));

    const response = await exports.default.fetch(new Request("https://example.com/api/webhooks/revenuecat", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: "Bearer webhook-test-token" },
      body: JSON.stringify(transferPayload(userId)),
    }));

    expect(response.status).toBe(200);
    expect(authorizationHeader).toBe("Bearer sk_test_server_secret");
    await expect(response.json()).resolves.toMatchObject({
      received: true,
      duplicate: false,
      entitlementUpdated: true,
    });
    const entitlement = await env.DB.prepare(
      "SELECT plan,status,provider,product_id FROM user_entitlements WHERE user_id=?"
    ).bind(userId).first<{ plan: string; status: string; provider: string; product_id: string }>();
    expect(entitlement).toMatchObject({
      plan: "pro",
      status: "active",
      provider: "revenuecat",
      product_id: "prod_monthly",
    });
  });
});
