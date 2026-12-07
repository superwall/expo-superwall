---
"expo-superwall": patch
---

Update native iOS SDK to 4.19.2. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.19.2).

- iOS: Saves the first deep link received during the first app session as the `firstDeepLinkUrl` user attribute, and adds the App Tracking Transparency status as the `attStatus` device attribute.
- iOS: Paywalls can sell custom store products through the checkout set up on the dashboard, without a purchase controller.
- iOS: Apps without web paywalls now also refresh entitlements when they come to the foreground.
- iOS: Fixes the app freezing when several audience filters that count a placement are checked at once.
- iOS: Fixes the SDK's on-device database growing very large over time.
- iOS: Fixes several purchase flows never returning a result or leaving the paywall's loading spinner up.
- iOS: Fixes paid web checkouts sometimes not being credited when returning to the app.
- iOS: Fixes `reset()` and `identify` issues with alias, seed and duplicate `user_attributes` events.
- iOS: Fixes paywalls rotating into orientations the app doesn't allow, and appearing in the wrong window on iPad.
