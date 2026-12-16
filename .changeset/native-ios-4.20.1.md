---
"expo-superwall": minor
---

Update native iOS SDK to 4.20.1. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.20.1).

- `setPushToken`, `optOutOfNotifications` and `optInToNotifications` now work on iOS, in both the hooks SDK (`useSuperwall`) and the compat SDK. They were no-ops on iOS before. On iOS, pass `setPushToken` the APNs device token as a hex string, such as the `data` of expo-notifications' `getDevicePushTokenAsync()`; the call rejects if the token isn't hex. The SDK doesn't request notification permission or register for remote notifications itself.
- `handleNotificationOpen` is still Android only: SuperwallKit only counts notification opens from a native `UNNotificationResponse`.
- New iOS-only `experimentAssignments` Superwall event (`EventType.experimentAssignments` in the compat SDK). It fires when the user's experiment variants are chosen, and its `params` carry the assignments as a JSON string together with `assignment_count`, `app_transaction_id`, `app_install_date` and `first_seen_date`.
