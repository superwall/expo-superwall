---
"expo-superwall": patch
---

Fix `SuperwallProvider` leaking `Linking` deep-link listeners or forwarding stale initial URLs when unmounted while `Linking.getInitialURL()` is still pending.
