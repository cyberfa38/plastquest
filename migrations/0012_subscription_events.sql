-- RevenueCat webhook event ledger. Existing migrations 0001-0011 are immutable.
CREATE TABLE IF NOT EXISTS subscription_events (
  event_id TEXT PRIMARY KEY NOT NULL,
  event_type TEXT NOT NULL,
  app_user_id TEXT NOT NULL,
  product_id TEXT,
  entitlement_ids_json TEXT NOT NULL DEFAULT '[]',
  event_timestamp_ms INTEGER,
  payload_json TEXT NOT NULL,
  processed_at TEXT,
  received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_subscription_events_user_received
  ON subscription_events (app_user_id, received_at DESC);
