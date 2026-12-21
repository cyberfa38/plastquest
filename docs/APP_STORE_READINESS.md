# PLASTQUEST App Store & Release Compliance Roadmap

**Goal:** Prepare PLASTQUEST for a lawful, policy-compliant, high-quality App Store submission. This checklist reduces foreseeable risks but does not guarantee approval; final compliance depends on the shipped product, applicable law, licenses, and Apple's review.

## Release principle
Do not submit until all release blockers below are checked, documented, and signed off. Maintain an evidence folder for licenses, source permissions, privacy/data flows, security testing, and review notes.

## 1. Intellectual property & source content — BLOCKER
- [ ] Create an asset/content inventory: lesson text, MCQs, diagrams, photos, videos, logos, icons, fonts, audio, code, and third-party SDKs.
- [ ] For each asset/content item, record author, source, license/permission, permitted use, attribution requirements, expiry/territory, and whether redistribution in a commercial mobile app is allowed.
- [ ] Do not copy or reproduce copyrighted Q&A Companion questions, answer choices, explanations, textbook paragraphs, tables, or figures without explicit license/permission.
- [ ] Use textbooks as learning-objective/reference sources; write original lesson explanations and original MCQs. Avoid close paraphrase and retain citations/provenance for internal editorial QA.
- [ ] Confirm no unlicensed textbook PDF, scan, page image, or source extract is bundled, served, or exposed to users.
- [ ] Verify PLASTQUEST name, logo, icon, domain, and branding do not conflict with existing trademarks; obtain advice/search clearance before launch.
- [ ] Obtain rights/consent for any user-uploaded or community content; provide takedown/report workflow.

## 2. Medical education & safety — BLOCKER
- [ ] Position the product clearly as educational/training material for medical learners and professionals—not patient-specific diagnosis, treatment, emergency advice, or a substitute for local protocols/supervision.
- [ ] Add clear safety disclaimer and context-sensitive warnings in relevant clinical/AI areas; emergency topics must direct users to local emergency pathways/qualified care.
- [ ] Avoid unsupported efficacy, accuracy, certification, exam-pass, or clinical-outcome claims.
- [ ] Establish evidence-based editorial workflow: source citation, author, reviewer, clinical review date, version, correction history, uncertainty flags, and review status.
- [ ] AI-generated educational answers: guardrails, source-grounding where available, uncertainty disclosure, hallucination reporting, and user feedback/correction path. No patient-specific diagnosis/treatment.
- [ ] No real patient-identifiable information in cases, uploads, analytics, AI prompts, or community. Use synthetic/de-identified cases and documented permission where applicable.
- [ ] Check whether any future feature crosses into regulated medical-device/software territory in target regions; get legal/regulatory advice before implementing clinical decision support or diagnostic/treatment claims.

## 3. Privacy, accounts, data, and security — BLOCKER
- [ ] Publish Privacy Policy, Terms of Use, and contact/support page; link them in-app and App Store metadata.
- [ ] Data inventory and data-flow diagram: account data, progress/XP, quiz answers, AI conversations, analytics, logs, payments, device data, user content, processors, retention, and international transfers.
- [ ] Data minimization; consent where required; clear purpose strings; no unnecessary permissions.
- [ ] Provide account deletion in-app if account creation is supported; document retention exceptions and deletion process.
- [ ] Export/access/correction workflows where applicable; consent withdrawal and privacy settings.
- [ ] Secure authentication, session/token handling, authorization, rate limits, abuse protection, encryption in transit and at rest, secret management, dependency scanning, and security incident process.
- [ ] Review every third-party SDK and API for privacy, terms, age limits, data handling, and required disclosures.
- [ ] Privacy manifests and App Store privacy disclosures accurately match actual code/SDK behavior; avoid tracking unless necessary and fully compliant.
- [ ] No medical/health data used for advertising, marketing, profiling, or unrelated analytics.

## 4. Subscriptions, payment, and consumer transparency — BLOCKER if monetized
- [ ] Digital premium content/features purchased in iOS app use Apple's applicable In-App Purchase rules unless a valid exception/entitlement applies.
- [ ] Clear subscription price, period, renewal, trial terms, benefits, cancellation instructions, restore purchases, and terms/privacy links before purchase.
- [ ] Subscription offers ongoing value; no misleading paywall or hidden terms.
- [ ] Test purchase, restore, entitlement sync, cancellation/expired states, refunds support, family/device consistency where required.
- [ ] App Review can access subscription and purchase flows using review/demo account.
- [ ] Keep pricing and storefront-specific rules current; do not assume web checkout links are permitted in all regions.

## 5. App quality, review access, and functionality — BLOCKER
- [ ] Native iOS wrapper/application strategy provides meaningful app-like functionality, not just a repackaged website.
- [ ] No placeholder, unfinished, broken, dead-end, or misleading screens/content at submission.
- [ ] App functions on supported devices/screen sizes and current OS versions; test on real iPhone/iPad devices.
- [ ] Accessibility: readable contrast, dynamic text where practical, VoiceOver labels, touch targets, reduced-motion considerations, clear focus, and accessible quiz feedback.
- [ ] Offline/poor-network behavior and error states; loading, empty, and retry states.
- [ ] Account-based features have demo credentials or a fully featured review/demo mode. Backend is live and stable for review.
- [ ] App Review notes explain account access, AI features, subscription flows, content provenance, and any special review steps.
- [ ] Metadata, screenshots, description, category, age rating, privacy labels, and feature claims are truthful and consistent with the app.

## 6. Community & user-generated content — BLOCKER if enabled
- [ ] Content filtering, report mechanism, timely moderation, user blocking, contact details, and clear community rules.
- [ ] Moderation escalation and records; anti-harassment, spam, copyright, and unsafe medical advice controls.
- [ ] AI/community content labels and abuse controls; no anonymous random-chat features.
- [ ] No user sharing of identifiable patient images/data; upload restrictions and moderation workflow.

## 7. Accessibility, localization, and consumer support
- [ ] English/Turkish localization quality; medical terminology reviewed by humans.
- [ ] Support contact and response process; FAQ and troubleshooting.
- [ ] Accessibility review, screen reader, contrast, zoom, and keyboard/external input where applicable.
- [ ] Terms, disclaimers, privacy policy, and subscription text reviewed for all launch territories.

## 8. Technical & release operations
- [ ] CI: build, typecheck, tests, lint, dependency/security checks, worker checks, and deployment smoke tests.
- [ ] QA: regression checklist for onboarding, account, study progress, quiz scoring, XP, mastery, weak points, review queue, AI, payments, deletion, and restore.
- [ ] Crash/bug monitoring with privacy-minimized telemetry; documented incident and rollback plan.
- [ ] Versioning, release notes, support/maintenance plan, content update process.
- [ ] TestFlight beta, external testing, and feedback cycle before public launch.
- [ ] App Store Connect checklist and release evidence reviewed by project owner.

## 9. Submission gates
**Gate A — Content/legal:** content/asset rights inventory complete; original content confirmed; source citations and clinical review workflow active.
**Gate B — Safety/privacy:** disclaimers, privacy, data deletion, security and medical boundaries reviewed.
**Gate C — Product:** complete functional app, accessibility and real-device QA; no placeholder content.
**Gate D — Business:** payment/subscription flows and disclosures compliant (if monetized).
**Gate E — Review:** demo access, App Review notes, metadata, screenshots, support URLs, privacy labels, age rating, and evidence ready.
**Gate F — Launch:** TestFlight feedback resolved; final build signed off; release monitoring and support operational.

## Official Apple references (re-check before submission)
- App Review Guidelines: https://developer.apple.com/app-store/review/guidelines/
- App Review — complete review information: https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review
- Apple Developer agreements/guidelines: https://developer.apple.com/support/terms/

Last updated: 2026-12-01

## Learner-facing source display vs internal provenance
- [ ] Keep source bibliography, chapter/page mapping, UEMS crosswalk and editorial review-status metadata out of the learner-facing product UI unless a specific license or legal obligation requires attribution.
- [ ] Retain complete internal source provenance and rights/permission evidence for editorial QA and App Review/legal requests.
- [ ] Verify lesson text, MCQs, explanations, figures and other assets are original or properly licensed; removing visible source labels does not cure copyright infringement or plagiarism.


## iOS Safari compatibility gate — source-level automation
- [ ] Run `npm run test:ios-readiness` in CI. It checks viewport/safe-area metadata, Apple touch icon and PWA manifest, iOS CSS import, dynamic viewport and safe-area rules, form zoom prevention, reduced-motion support, Capacitor iOS dependencies/configuration, native purchase restore presence, and guarded haptics.
- [ ] Treat a missing Service Worker as **no verified offline support**; do not market offline capability until an explicit cache/update strategy and real-device tests exist.
- [ ] Test iPhone Safari and iPad Safari in portrait and landscape: sidebar open/close, backdrop dismissal, repeated taps, page scroll, modal scroll, keyboard focus, and orientation changes.
- [ ] Test Add to Home Screen separately from Safari browser mode; verify standalone launch, icon, status-bar appearance, safe-area spacing, and return-from-background behavior.
- [ ] Test native Capacitor builds on physical devices; source-level CI checks do not validate Xcode signing, native plugin wiring, App Store entitlements, or actual device rendering.
- [ ] Verify touch targets, VoiceOver labels/focus order, text zoom, reduced motion, and external keyboard navigation.
- [ ] Verify RevenueCat purchase, cancellation, entitlement refresh, and restore flows in Apple sandbox/TestFlight.
