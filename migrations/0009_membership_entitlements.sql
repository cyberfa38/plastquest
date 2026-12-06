-- Server-authoritative membership entitlement snapshot.
-- Existing 0001-0008 migrations are intentionally left untouched.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS user_entitlements (
 user_id TEXT PRIMARY KEY,
 plan TEXT NOT NULL DEFAULT 'free' CHECK(plan IN ('free','pro')),
 status TEXT NOT NULL DEFAULT 'active' CHECK(status IN ('active','inactive','trialing','past_due','cancelled','expired')),
 source TEXT NOT NULL DEFAULT 'default' CHECK(source IN ('default','legacy_membership','manual','promo','app_store')),
 provider TEXT,
 product_id TEXT,
 current_period_start TEXT,
 current_period_end TEXT,
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY(user_id) REFERENCES member_profiles(user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_user_entitlements_plan_status ON user_entitlements(plan,status,current_period_end);
INSERT OR IGNORE INTO user_entitlements(user_id,plan,status,source,provider,product_id,current_period_start,current_period_end)
SELECT m.user_id,CASE WHEN m.tier IN ('premium','founder') THEN 'pro' ELSE 'free' END,m.status,'legacy_membership',m.provider,NULL,m.starts_at,m.expires_at
FROM memberships m
WHERE m.id=(SELECT latest.id FROM memberships latest WHERE latest.user_id=m.user_id ORDER BY latest.created_at DESC,latest.id DESC LIMIT 1);
