---
"expo-superwall": minor
---

Update native iOS SDK to 4.20.0. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.20.0).

- Adds `unloadPaywalls(placements)` and `unloadAllPaywalls()` to the hooks SDK (`useSuperwall`) and the compat SDK (`Superwall.shared`) to free the memory of preloaded paywalls you no longer need. A paywall on screen stays loaded. iOS only; they do nothing on Android.
- Changes the default `logging.level` from `"info"` to `"warn"` in both the hooks and compat SDK options, matching the native iOS and Android SDKs, so only warnings and errors are printed unless you set `"info"` or `"debug"`.
