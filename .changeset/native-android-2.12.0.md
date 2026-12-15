---
"expo-superwall": minor
---

Update native Android SDK to 2.12.0. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.12.0).

- Adds the `enableUserIdSeed` option to the hooks and compat SDK options. It derives `user.seed` from the ID passed to `identify`, so the same user ID always gets the same seed on Android and iOS. Users who are already identified keep their seed. Defaults to `false`. Android only; on iOS, Superwall turns this on for your app from the dashboard.
- `maxConfigRetryCount` now also works on Android. It is the number of times the SDK retries fetching its configuration after a network failure (default 6). Lower it if you want `register`'s `onError` handler to be called sooner when the configuration can't be fetched.
- `paywalls.shouldShowWebRestorationAlert` now also works on Android. When web checkout is set up and a restore from a paywall succeeds without restoring what the paywall offers, the SDK asks whether to check for subscriptions on the web. Set it to `false` to turn that alert off.
- `onWillDismiss` (from `usePlacement`, the compat `PaywallPresentationHandler`, and `onPaywallWillDismiss` in `useSuperwallEvents`) is now called on Android too, just before a paywall is dismissed.
- The `stripeCheckoutStart`, `stripeCheckoutSubmit`, `stripeCheckoutComplete`, `stripeCheckoutFail` and `teleportOpen` events are now sent on Android too. Before this, Android reported them as `unknown`.
