# iOS App Store and RevenueCat release checklist

This repository now contains the Capacitor/RevenueCat integration layer. The following external configuration is intentionally not fabricated or committed.

## Build the native iOS project

1. Install dependencies with `npm install`.
2. Generate the Xcode project once with `npm run cap:ios` (Capacitor 8 uses Swift Package Manager by default).
3. Run `npm run build` and `npm run cap:sync`.
4. Open the generated project with `npm run cap:open:ios`.
5. In Xcode, set the final Apple Bundle Identifier to `com.plastquest.app`, select the Apple Developer Team, configure signing, and enable the **In-App Purchase** capability.
6. Confirm the iOS deployment target and Swift language version meet the RevenueCat Capacitor SDK requirements. The current RevenueCat Capacitor setup guide specifies iOS 15+ and Swift 5+.
7. Test on a physical iPhone. Web browser builds intentionally use no-op haptics and a non-purchasing fallback.

## RevenueCat and App Store Connect

1. Create the app in App Store Connect using bundle ID `com.plastquest.app`.
2. Create the monthly and yearly auto-renewable subscription products and subscription group. Configure pricing, availability, localization, tax and banking information in App Store Connect.
3. Add the same product identifiers to a RevenueCat project and map both products to the entitlement identifier `pro`.
4. Create a current RevenueCat Offering and attach the monthly and yearly packages.
5. Configure these Vite build-time variables before building the native app:
   - `VITE_REVENUECAT_IOS_API_KEY` — the public iOS SDK key (not a RevenueCat secret key).
   - `VITE_REVENUECAT_MONTHLY_PRODUCT_ID` — exact App Store product identifier.
   - `VITE_REVENUECAT_YEARLY_PRODUCT_ID` — exact App Store product identifier.
   - `VITE_REVENUECAT_ENTITLEMENT_ID` — defaults to `pro`.
6. Add the RevenueCat webhook URL `https://plastquest.frknyldz38.workers.dev/api/webhooks/revenuecat`.
7. Enable HMAC webhook signing in RevenueCat. Store its signing secret as the Worker secret `REVENUECAT_WEBHOOK_SECRET`. The endpoint verifies `X-RevenueCat-Webhook-Signature` over the original raw request body and rejects timestamps older than five minutes.
8. Optionally configure the RevenueCat webhook Authorization header and store its value as Worker secret `REVENUECAT_WEBHOOK_AUTHORIZATION`.
9. Set Worker variable `REVENUECAT_ENTITLEMENT_ID=pro`.

## Database and Worker release

- Apply migration `0012_subscription_events.sql` to the intended D1 database before enabling the webhook.
- Deploy the Worker only after reviewing the migration and setting the secrets above.
- Test initial purchase, renewal, cancellation (access remains through the paid period), billing issue/grace period, expiration, refund, restore and duplicate webhook delivery in RevenueCat sandbox.
- Verify that a purchase does not grant Pro until a valid HMAC-verified webhook updates `user_entitlements`.
- Verify account deletion removes Better Auth user/session/account rows, member profile and cascading progress, AI evaluation and usage records, entitlements and RevenueCat event records.
- Deleting a PLASTQUEST account does **not** cancel an Apple subscription. The UI explains that subscription cancellation must be completed in Apple account settings.

## App Store legal and review preparation

- Replace the publisher/legal entity and privacy contact placeholders in the in-app Privacy Policy with the actual publisher details.
- Have the Privacy Policy and Terms reviewed for the publisher's jurisdiction and actual operational practices. Complete App Store privacy disclosures and data collection declarations.
- Add working public Privacy Policy and Terms URLs to App Store Connect. The static public legal page is served at `/legal.html` with `#privacy`, `#terms` and `#medical` anchors; the same views are also available from Account and Paywall.
- Configure App Store screenshots, app icon, age rating, support URL, review notes and demo account if required.
- Test account deletion in the production-like environment and ensure the account deletion path is discoverable while signed in.
- Confirm the medical disclaimer is visible and consistent with the intended educational-only use.

## Configuration not included

No App Store product identifiers, RevenueCat API keys, webhook secrets, publisher identity, prices or legal contact details have been invented. No remote D1 migration or Worker deployment is performed by this change.
