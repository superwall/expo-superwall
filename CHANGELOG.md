# Changelog

## 1.9.2

### Patch Changes

- 40acbf6: Update native iOS SDK to 4.19.2. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.19.2).

  - iOS: Saves the first deep link received during the first app session as the `firstDeepLinkUrl` user attribute, and adds the App Tracking Transparency status as the `attStatus` device attribute.
  - iOS: Paywalls can sell custom store products through the checkout set up on the dashboard, without a purchase controller.
  - iOS: Apps without web paywalls now also refresh entitlements when they come to the foreground.
  - iOS: Fixes the app freezing when several audience filters that count a placement are checked at once.
  - iOS: Fixes the SDK's on-device database growing very large over time.
  - iOS: Fixes several purchase flows never returning a result or leaving the paywall's loading spinner up.
  - iOS: Fixes paid web checkouts sometimes not being credited when returning to the app.
  - iOS: Fixes `reset()` and `identify` issues with alias, seed and duplicate `user_attributes` events.
  - iOS: Fixes paywalls rotating into orientations the app doesn't allow, and appearing in the wrong window on iPad.

## 1.9.1

### Patch Changes

- abe5d20: iOS: fixes archives (EAS device builds, TestFlight and App Store builds) failing since 1.9.0 with `"libcel.xcframework-ios.signature" couldn't be copied to "Signatures" because an item with the same name already exists`. Fixes #254.

## 1.9.0

### Minor Changes

- 53bdd06: Fixes Superwall events and paywall details that the native bridges dropped, mislabelled or sent differently on iOS and Android.

  - `attributionMatch` events, the result of matching an install to the ad click that led to it, are now delivered with their `info` (an `AttributionMatchInfo`) on both platforms. iOS used to deliver them as `unknown`.
  - Android: the `reviewGranted` and `reviewDenied` events are now delivered. They, and any event type added by a later native SDK, used to arrive without an `event` name; unrecognised events are now `unknown`, as on iOS.
  - Android: `paywallResponseLoad*` and `paywallProductsLoad*` events now include `triggeredEventName`, as on iOS. The old Android-only `triggeredPlacementName` key is still sent.
  - Android: `paywallProductsLoadComplete` now includes the `paywallInfo`.
  - Android: a `transactionRestore` event's `restoreType.storeTransaction` and a failed `triggerFire` result's `error` are now set, matching iOS and the TypeScript types. The old `transaction` and `errorMessage` keys are still sent.
  - Android: the products in `PaywallInfo.products` now have their `name`, `entitlements` and `store`, plus `appStoreProduct`, `stripeProduct`, `paddleProduct` or `customProduct`, as on iOS. `PaywallInfo.presentationId` and the local notifications' `subtitle` are now set on Android, and `subtitle` on iOS.
  - Entitlements in `subscriptionStatus`, and in a redeemed web checkout's `redemptionInfo`, now include their `type` on Android, as on iOS.
  - Android: a redeemed web checkout's `paywallInfo.placementParams` now holds the parameter values rather than their JSON text, and `paywallInfo.product` is now set, as on iOS.
  - iOS: `StoreProduct.introOfferToken` is now the token string, as typed, rather than a native object that couldn't be passed to JavaScript.
  - **Behaviour change:** `PaywallInfo.computedPropertyRequests[].type` is now the property's name, such as `minutesSince`, on both platforms. iOS used to send a number and Android `MINUTES_SINCE`, which made the compat SDK throw while parsing any paywall with computed properties.
  - Types: `PaywallInfo`'s `presentedByEventAt` and load times are now typed as the date strings both platforms send, not numbers. Adds the `reviewGranted`, `reviewDenied`, `paywallResourceLoadFail` (Android) and `attributionMatch` event types, `duration` on `shimmerViewComplete`, `errorMessage` on `paywallWebviewLoadFail` and `paywallProductsLoadFail` (Android), and the `UserIsSubscribed` paywall skipped reason (Android). `PaywallPresentationRequestStatusReason` now lists the reasons the SDKs actually send (`noAudienceMatch`, `placementNotFound`, `noPresenter`, `noConfig`, `subscriptionStatusTimeout`); the old values are kept but deprecated, as they were never sent. `transactionComplete`'s `type` (iOS only) and `paywallProductsLoadComplete`'s `paywallInfo` (Android only) are now optional, and `subscriptionStatusDidChange`'s `subscriptionStatus`, which neither platform sends, is optional and deprecated.
  - Compat: `triggerFire` events now have the placement's name in `placementName`, rather than `"triggerFire"`; `integrationAttributes` events now have the attributes in `audienceFilterParams`; `transactionRestore` events now have their `restoreType`; `paywallResponseLoadComplete`, `paywallProductsLoadStart`, `paywallProductsLoadFail` and (Android) `paywallProductsLoadComplete` events now have their `paywallInfo`. The `customerInfoDidChange`, `permissionRequested`, `permissionGranted`, `permissionDenied` and `attributionMatch` events, which used to arrive with an undefined `type`, now have their own `EventType`, with `permissionName`, `paywallIdentifier` and `attributionMatchInfo`. Adds `singularDeviceId` to the compat `IntegrationAttribute` type.

- 6ed4be4: Adds the details the native SDKs have for entitlements, paywalls, products and transactions, on both the hooks and compat SDKs.

  - `Entitlement` now has `isActive`, `productIds`, `latestProductId`, `store`, `startsAt`, `renewedAt`, `expiresAt`, `isLifetime`, `willRenew`, `renewsAt`, `isRevoked` (iOS only), `isInGracePeriod`, `state` and `offerType`, wherever entitlements appear: `getEntitlements()`, `CustomerInfo`, `subscriptionStatus`, products and redemption results. A detail the SDK doesn't know is left out.
  - `getEntitlements()` now includes `web`, the active entitlements redeemed through web checkout. Adds `getEntitlementsByProductIds(productIds)`, which returns the entitlements that products unlock.
  - `PaywallInfo` now has `cacheKey`, `buildId`, `shimmerLoadStartTime`, `shimmerLoadCompleteTime`, `presentation` (a `PaywallPresentationInfo` with the style, delay and drawer or popup dimensions) and `isScrollEnabled`, plus the iOS-only `isLocal` and `introOfferEligibility`.
  - Products from `products()` and in transaction events now have `attributes`, plus the iOS-only `subscriptionPeriod`, `introductoryDiscount`, `discounts`, `billingPlanType`, `isBillingPlanAvailable` and `entitlements`, and the Android-only `productType`, `storeFrontCountryCode`, `isCustomProduct` and `customTransactionId`. The App Store products in `PaywallInfo.products` now have `billingPlanType` (iOS).
  - `StoreTransaction` now has `state` and `payment`.
  - `CustomerInfo` now has `activeSubscriptionProductIds`.
  - `transactionFail` events now have `transactionError`, which says whether the transaction is pending or failed and, for a failure, the product. Android `customerInfoDidChange` events now have the `from` and `to` customer info. The compat `SuperwallEvent` has them as `transactionError`, `fromCustomerInfo` and `toCustomerInfo`, plus `transactionType` for `transactionComplete` (iOS).
  - iOS: a redeemed web checkout's `redemptionInfo` now has `userAttributes`. Android: an unknown store's details are now included in a redemption's `storeIdentifiers`, as on iOS.
  - Compat: the entitlements in `getEntitlements()` are now `Entitlement` instances, and a list the bridge doesn't send is empty rather than `undefined`. The compat `Entitlement` and `EntitlementState` are now exported.

- 2993d0d: **Behaviour change:** the `shouldPreload` and `shouldShowWebPurchaseConfirmationAlert` paywall options now default to `true`, as in the native SDKs. Paywalls are preloaded after configuring, and on iOS a confirmation alert is shown after a web purchase. Set them to `false` in the `paywalls` options to keep the previous behaviour.
- a3fc1f6: Updates the native iOS SDK to 4.19.1, now installed from Swift Package Manager, and adds the remaining native SDK API. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.19.1).

  **Breaking install change on iOS: SuperwallKit now comes from Swift Package Manager.** SuperwallKit is no longer published to CocoaPods, so this package no longer depends on the `SuperwallKit` pod. `pod install` adds the Swift package to the Pods project instead. You don't need a config plugin, Podfile changes or anything in Xcode, but:

  - You need Xcode 26 or later and React Native 0.75 or later (any Expo SDK this package supports, 53 and up). `pod install` fails with a message saying so on an older React Native.
  - Run `pod install` again after upgrading, or `npx expo prebuild --clean`.
  - Nothing else in the app may install the `SuperwallKit` pod or add the `Superwall-iOS` package to the app target, or the build fails with duplicate symbols.
  - React Native warns during `pod install` that the pod uses a Swift package with static linking. That's expected.

  With SuperwallKit 4.19.1:

  - Adds `refreshCustomerInfo()`, which fetches the user's latest entitlements from Superwall. On Android, where the SDK can't force a refresh, it returns the customer info the SDK already has.
  - iOS: products include `customTransactionId`.
  - iOS: `getCustomerInfo()` no longer waits forever when the SDK can't load its configuration.

  **New methods**, on the hooks store and on the compat `Superwall.shared`:

  - `setIntegrationAttribute(attribute, value)` sets one integration attribute and leaves the others.
  - `purchase()` also takes a product returned by `products()`, or a compat `StoreProduct`. On Android it's bought with its own base plan and offer. Compat `StoreProduct` gains `fullIdentifier`.
  - iOS only: `getGrantedEntitlements()` and `setGrantedEntitlements()`, for entitlements your own backend grants, and `removeAllPendingNonSuperwallNotificationRequests()`, `removeAllDeliveredSuperwallNotifications()` and `removeAllDeliveredNonSuperwallNotifications()`. They do nothing on Android.
  - Android only: `showAlert()`, `openRestoreOnWeb()`, `getExternalAccountId()`, `dismissForNextPaywall()`, `teardown()` and `observe()`, which reports purchases made outside of Superwall in observer mode. They do nothing on iOS. After `teardown()`, `SuperwallProvider` leaves the SDK unconfigured until you call `configure` with the API key to use.

  **Configuration status changes.** The hooks store has a `configurationStatus` state and `useSuperwallEvents` an `onConfigurationStatusChange` callback. Compat has `Superwall.shared.addConfigurationStatusListener()`.

  **Embedded views.**

  - `PaywallView` gains `paywallOverrides` (products by name), `feature`, and on iOS `onCustomCallback` and `onLoadingStateChange`.
  - Adds `CustomerCenterView`, which embeds the Customer Center on iOS. On Android it renders its fallback, as the Android SDK can only present the Customer Center.
  - Both are now exported from `expo-superwall/compat` too.

  **Options.**

  - `networkEnvironment` accepts `"local"` (iOS) and a custom environment, such as `{ custom: "example.com" }`.
  - iOS: `devServer` connects to a running `superwall dev` server.
  - Android: `paywalls.preloadDeviceOverrides` and `paywalls.loadingColor`, the name of a color resource.
  - A redeemed web checkout's result includes `stripeSubscriptionIds` for Stripe purchases.

  **Behaviour changes.**

  - iOS: an option that's missing or has an unexpected value now keeps its native default. Previously the native module discarded every option if a single required one was missing, which only affected apps calling `SuperwallExpoModule.configure` directly.
  - Android: `getCustomerInfo()` no longer waits forever when the SDK can't load the customer info. After 5 seconds it resolves with what the SDK has.
  - Compat: the static `Superwall.purchase()` and `Superwall.products()` now wait for `configure` to finish, like the other methods, instead of failing when called early.

- 1140b7c: Adds the native SDK methods, callbacks and options that were missing from the hooks and compat SDKs.

  - Hooks: `useSuperwall()` now has `getAssignments`, `confirmAllAssignments`, `setInterfaceStyle`, `getConfigurationStatus` and `handleDeepLink`, which were only on the compat SDK.
  - Android: `getConfigurationStatus()` now returns `PENDING` before `configure` has been called, as on iOS, instead of rejecting.
  - Adds `refreshConfiguration()`, and the getters `getUserId()`, `getIsLoggedIn()`, `getIsPaywallPresented()`, `getLatestPaywallInfo()`, `getEventTrackingBehavior()`, `getAdConsent()`, `getLocaleIdentifier()` and `getLogLevel()`, on both SDKs.
  - Adds `overrideProductsByName`, which replaces products on every paywall by product name, as a paywall option and at runtime with `setOverrideProductsByName()` and `getOverrideProductsByName()`.
  - Adds the `shouldShowWebRestorationAlert` and `notificationPermissionsDenied` (iOS only) and `optimisticLoading` and `timeoutAfter` (Android only) paywall options.
  - Adds `cancelAllScheduledNotifications()`, which cancels the local notifications Superwall scheduled.
  - Android: adds `setPushToken()`, `optOutOfNotifications()`, `optInToNotifications()` and `handleNotificationOpen()` for the push notifications Superwall sends. They do nothing on iOS.
  - Android: when a paywall's purchase replaces the user's existing subscription, `onPurchase` now has a `replacement` (`ProductReplacement`, with the replacement `mode` and the old product's ID and purchase token). A compat purchase controller still gets it as the fourth argument of `purchaseFromGooglePlay()`, as in 1.8.0, now followed by `store`.
  - Adds the `userAttributesDidChange` and, on iOS, `handleSuperwallDeepLink` delegate callbacks: `onUserAttributesChange` and `onSuperwallDeepLink` in `useSuperwallEvents`, and methods of the compat `SuperwallDelegate`.
  - iOS: adds `onWillDismiss` to `usePlacement` and to the compat `PaywallPresentationHandler`, called when a paywall is about to be dismissed.
  - Compat: adds `getDeviceAttributes()` and the `localResources` configure option, which the hooks SDK already had.
  - Adds the `firebaseInstallationId` (iOS only) and `meta`, `amplitude`, `mixpanel`, `googleAds`, `googleAppSetId` and `custom` (Android only) integration attributes. A `null` value passed to `setIntegrationAttributes()` now removes the attribute.
  - Adds the `analytics`, `grantedEntitlements` (iOS only), `transactions`, `webEntitlements` and `customerCenter`, and `customerInfo`, `jsEvaluator`, `nativePurchaseController` and `deepLinks` (Android only) log scopes. The compat `LogScope` also gains `billing`.
  - **Behaviour change:** on Android, `setIntegrationAttributes()` now keeps the attributes you leave out, as on iOS. It used to replace them all.

### Patch Changes

- 48dc32b: Fixes the `debugViewController`, `localizationViewController` and `paywallViewController` log scopes being ignored on Android.
- a5597a2: Fixes purchase controllers and two compat SDK methods.

  - Android: paywall purchases of custom products now reach your purchase controller's `onPurchase`, with `store: "CUSTOM"`, instead of failing in the native SDK. `onPurchase` now has `store` on Android too (`"PLAY_STORE"` or `"CUSTOM"`).
  - Compat: `PurchaseController.purchaseFromAppStore` and `purchaseFromGooglePlay` now receive the product's `store` as a last argument, so a compat purchase controller can tell custom products from store ones.
  - Compat: a presentation handler's `onPresent` is now called once per presentation. It used to be called twice.
  - **Behaviour change:** compat `getPresentationResult()` now returns a `PresentationResult` instance, as typed, such as `PresentationResultPaywall`, instead of the raw native object.
  - Compat: `getEntitlements()` now fills in `status` from the subscription status. It used to always be `UNKNOWN`.

- d16ea56: Attach the native delegate as soon as `configure()` creates the SDK instance instead of in its completion, which only runs after the first config fetch. Events the SDK reports before then (app launch, session start, the first subscription status, a paywall for an early placement) no longer go missing from `useSuperwallEvents` and the compat `SuperwallDelegate`. In the compat SDK, `Superwall.shared.setDelegate()` no longer waits for `configure()`, so a delegate set before `configure()` receives those events too. Fixes #186.
- 09dbcd9: - iOS: an embedded `PaywallView` or `CustomerCenterView` is no longer torn down when its screen is only covered, such as by a pushed screen or a full-screen modal. The paywall isn't reloaded when the screen comes back, and a custom callback or restore confirmation that was waiting on your handler can still be answered.
  - Hooks SDK: `undefined` values nested inside the configure options (for example in `logging`, `paywalls.restoreFailed` or `paywalls.preloadDeviceOverrides`) and inside `PaywallView`'s `params` and `paywallOverrides` no longer reach the native module. An option left `undefined` falls back to its default.
- 1b7c910: `onPurchase` now has `customTransactionId` for custom products, on iOS and Android. It's the transaction ID Superwall generates for each purchase of a custom product. Pass it to your checkout and have your server send it back as `custom_transaction_id` when it reports the purchase, so Superwall attributes the revenue to the paywall. Compat purchase controllers receive it as a new last argument of `purchaseFromAppStore` and `purchaseFromGooglePlay`.

## 1.8.0

### Minor Changes

- f954094: Update native Android SDK to 2.10.0. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.10.0).

  - Adds the `billing` log scope (`LogScope.Billing` in `expo-superwall/compat`) for Google Play Billing logs. On Android, billing logs passed to `onLog` / `handleLog` now have the scope `"billing"` instead of `"storeKitManager"`, so update any log filter that matches `"storeKitManager"`. Setting `storeKitManager` in `logging.scopes` still enables the billing logs on Android. On iOS, `billing` enables the StoreKit (`storeKitManager`) logs.
  - Android: custom store product transaction events now report `store: "CUSTOM"` instead of `"PLAY_STORE"`, and their entitlements are refreshed in the background after a successful purchase.
  - Android: fixes `register()` failing with "Paywall Already Presented" for the rest of the session after the paywall activity was finished in the background (e.g. by opening a `singleTask` activity from a deep link or notification). The paywall is now dismissed and `onDismiss` is called.
  - Android: observer mode (`shouldObservePurchases`) now tracks `transaction_complete` / `transaction_abandon` for single in-progress purchases, and no longer stops tracking after Play reports a cancelled or failed purchase that wasn't being observed. Observer-mode charts may show more transactions.
  - Android: for Google Play subscriptions with several base plans, `CustomerInfo` and entitlements now use the base plan that was bought. When the plan can't be known (e.g. after a reinstall, or for purchases made before this release), `productId` / `latestProductId` are the Play subscription ID and expiry dates are `null`. Those users keep their access.
  - Android: preloaded paywalls are paused while off screen, and a misleading `Error Evaluating JS` log after paywall messages has been removed.

- d0b016f: Update native Android SDK to 2.9.0. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.9.0).

  - Android: The `adConsent` configure option and `setAdConsent()` (hooks and compat SDKs) now work on Android, not just iOS. The consent is sent as the `adUserDataConsent` and `adPersonalizationConsent` device attributes and forwarded with the conversions Superwall uploads to Google Ads and Meta. If you don't set it, the SDK uses the consent stored by an IAB TCF consent banner when GDPR applies, and otherwise defaults to granted. Where the values came from is reported in the new `adConsentSource` device attribute.
  - Android: Adds subscription replacement. When a paywall's Purchase action is set to replace an existing subscription, the purchase upgrades, downgrades or switches the user's active Google Play subscription instead of buying a second one. With a custom purchase controller, the Android `onPurchase` params now include an optional `replacement` (`{ mode, oldProductId, oldPurchaseToken }`), and the compat `PurchaseController.purchaseFromGooglePlay` gets it as a new optional fourth argument. Pass it to your billing library to perform the replacement.
  - Android: Adds install attribution matching. The new `attributionMatch` Superwall event (with `info: AttributionMatchInfo`) is emitted when an install is matched, or fails to match, to the ad click that led to it. The resulting `acquisition_*` attributes are added to user attributes.
  - Android: Adds best-effort public IPv4 and IPv6 device attributes for apps using the Superwall MMP, and the IPv4 attribute for apps that set an AppsFlyer ID. These apps should declare IP address collection in their Play Console data safety form.
  - Android: Web checkout codes passed through the Play install referrer are now redeemed, once, on the first launch after install.
  - Android: Paywalls now run post-purchase actions after a one-time product purchase.
  - Android: Fixes a band of the host window showing beside the display cutout around in-window (`presentationHost: "inWindow"`) paywalls.
  - Android: Fixes `getProducts()` failing with `NetworkOnMainThreadException` when it fell back to the network on the main thread.

### Patch Changes

- aee5c8b: Update native Android SDK to 2.10.1. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.10.1).

  - Android: products using `:sw-none` are no longer bought with a free trial or discount offer when you don't use a custom purchase controller.
  - Android: if you use a custom `PurchaseController`, an absent `offerId` in `onPurchase` / `purchaseFromGooglePlay` means buy the base plan with no offer. Don't pick a free trial or other offer yourself.
  - Android: paywall content stays clear of side navigation bars in landscape, and test mode now keeps entitlements bought during the session.

- df8371a: Update native Android SDK to 2.10.2. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.10.2).
- 147d4d3: Update native iOS SDK to 4.18.3. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.18.3).

  - iOS: Entitlements now stay active while an App Store subscription is in a billing grace period when using StoreKit 2. During the grace period, `SubscriptionTransaction.isActive` is `true` and `expirationDate` is the date the grace period ends.
  - iOS: The native SDK's database moves out of the root of Application Support into its own folder. Existing data is migrated automatically on first launch.

## 1.7.0

### Minor Changes

- 11fd2c7: Update native Android SDK to 2.8.8. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.8.8).

  Adds `airbridgeId` as an integration attribute for the Airbridge Device ID (from `Airbridge.fetchDeviceUUID`). Pass it to `setIntegrationAttributes()` in the hooks SDK or `Superwall.shared.setIntegrationAttributes()` in the compat SDK.

- 11fd2c7: Update native iOS SDK to 4.18.2. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.18.2).

  `airbridgeId` integration attributes passed to `setIntegrationAttributes()` are now forwarded on iOS as well as Android (previously iOS ignored the key). On iOS, the Airbridge Device ID is kept when you reset or identify a different user.

### Patch Changes

- 11fd2c7: Update native iOS SDK to 4.18.1. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.18.1).

## 1.6.0

### Minor Changes

- 141adb5: Update native Android SDK to 2.8.5. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.8.5).

  - Add the Customer Center on Android: a self-service screen where users can view and restore their purchases, cancel or change a Google Play subscription, request a refund, manage a web subscription and contact support. Present it with `presentCustomerCenter()` and dismiss it with `dismissCustomerCenter()`, available on `useSuperwall()` and on the compat `Superwall.shared`. `presentCustomerCenter()` resolves once the Customer Center is dismissed, and takes an optional per-presentation `configuration` plus `onAction`, `onSurveyComplete`, `onRefundRequestComplete` and `shouldRestorePurchases` callbacks. Set the default configuration with the new `customerCenter` option. Android only: on iOS, `presentCustomerCenter()` rejects and `dismissCustomerCenter()` does nothing.
  - Add the `customerCenterOpen`, `customerCenterClose`, `customerCenterAction`, `customerCenterSurveyResponse` and `customerCenterRefundRequest` Superwall events (Android only).
  - Android fixes from the native SDK: subscribers are no longer reported as inactive when Google Play fails to answer a purchase query or a product no longer maps to an entitlement; unacknowledged purchases are now acknowledged on every subscription sync, so Google Play no longer refunds them; `register()` no longer stalls when a product query at launch is dropped; and a paywall whose webview can't load is now dismissed as declined, so the placement's `onDismiss` fires and then the feature block runs (non-gated) or `onError` fires (gated).

- fc926b0: Update native Android SDK to 2.8.7. [View Android SDK release notes](https://github.com/superwall/Superwall-Android/releases/tag/2.8.7).

  - Add the experimental `paywalls.presentationHost` option (`PresentationHost` in the compat SDK). Set it to `"inWindow"` to show paywalls as an overlay in the presenting activity's own window instead of launching a separate paywall activity. All presentation styles, back handling, surveys, trial reminder notifications, permission requests and web checkout work in this mode. The default stays `"activity"`. Android only: it's ignored on iOS.
  - Android fix from the native SDK: prioritized preloading now works. The first preload batch holds only the prioritized campaign's paywalls, and the rest load afterwards.

- 8dc6d36: Update native iOS SDK to 4.18.0. [View iOS SDK release notes](https://github.com/superwall/Superwall-iOS/releases/tag/4.18.0).

  - SuperwallKit 4.18.0 needs Xcode 26 (Swift 6.2) or later to build, and iOS 15 or later. Expo SDK 53+ already targets iOS 15.1, so the deployment target doesn't change.
  - The Customer Center now works on iOS too. `presentCustomerCenter()` and `dismissCustomerCenter()` (on `useSuperwall()` and the compat `Superwall.shared`), the `customerCenter` configure option, the per-presentation callbacks, and the `customerCenterOpen`, `customerCenterClose`, `customerCenterAction`, `customerCenterSurveyResponse` and `customerCenterRefundRequest` events behave the same on both platforms. iOS only: `support.checksAppStoreForUpdates` looks the latest app version up on the App Store, `customerCenterOpen` reports how it was shown (`presentation`), and refund requests can report `"userCancelled"`. `presentCustomerCenter()` resolves straight away if the Customer Center can't be presented.
  - Add `adConsent` (`adUserData` and `adPersonalization`, each `"granted"` or `"denied"`) to report a user's ad consent, which Superwall passes on with the conversions it uploads to Google Ads and Meta. Set it with the new `adConsent` configure option or at runtime with `setAdConsent()` (on `useSuperwall()` and the compat `Superwall.shared`). If it's never set, the SDK uses a TCF consent banner's stored answer when GDPR applies, and otherwise defaults to granted. Apps with users in the EEA, UK or Switzerland that don't use a TCF banner should set it from their consent flow. iOS only: `setAdConsent()` does nothing on Android.
  - Add the `teleportOpen` event, tracked when a paywall sends the user to a web flow such as its checkout page, and the `teleportReturn` event, tracked instead of `deepLink` when a return link (`yourscheme://superwall/return` or `https://<subdomain>.superwall.link/app-link/superwall/return`) brings the user back. `SuperwallProvider` already passes incoming links to Superwall, so return links work without changes. To open the app from a web flow without the Open in App alert, add `applinks:<subdomain>.superwall.link` to your app's associated domains. iOS only.
  - A web purchase from a paywall's checkout page now finishes like an App Store purchase: the paywall runs the purchase button's after-purchase actions, and the paywall is dismissed as purchased only if those actions close it.
  - Apps that use the Superwall MMP or set an AppsFlyer ID now send the device's public IP address, so declare IP address collection in your privacy manifest.
  - iOS fixes from the native SDK: paywalls closed by an after-purchase action list now report `purchased`, not `declined`. The SDK no longer gets stuck in test mode after the dashboard setting is corrected. A preloaded paywall now tracks every page view. On first launch, paywalls wait up to 2 seconds for install attribution before checking audience filters. Fixes for web checkout, the test mode sheet in multi-window apps, and blank paywalls after the web content process is killed.

## 1.5.0

### Minor Changes

- c112c7c: Update native SDKs to iOS 4.17.0 and Android 2.8.4.

  ⚠️ **Android: Google Play Billing Library is updated from 8.0.0 to 9.1.0.** See the [Play Billing Library 9 migration guide](https://developer.android.com/google/play/billing/migrate-gpblv9) for the full list of changes.

  - **Minimum Android SDK is now 23** (previously 21), as required by Billing Library 9.
  - If your app still calls Billing Library APIs removed in 9 (`SkuDetails`, `SkuDetailsParams`, `querySkuDetailsAsync`, `queryPurchaseHistoryAsync`, `BillingClient.SkuType`, or the no-arg `enablePendingPurchases()`), it will no longer compile. Migrate those call sites to the `ProductDetails` APIs before upgrading.
  - **Please test your billing and purchasing flows before shipping this upgrade.** The Billing Library resolves to a single version across your app, so upgrading Superwall also upgrades Billing for everything else that depends on it. If you use Google Play Billing directly, or another subscription provider such as RevenueCat, Adapty or Purchasely, make sure that provider's SDK supports Billing 9 and run through purchase, restore and subscription-status flows end to end.
  - **If another subscription library you use does not support Play Billing 9**, you can pin the Billing Client to 8. Add this to your app module's `android/app/build.gradle`, outside the `android { }` block (for managed Expo projects, apply it via a config plugin):

    ```groovy
    configurations.all {
        resolutionStrategy.force 'com.android.billingclient:billing:8.3.0'
    }
    ```

    Confirm the resolved version with `./gradlew :app:dependencies --configuration releaseRuntimeClasspath` — look for `com.android.billingclient:billing:9.1.0 -> 8.3.0`. Billing 8 still satisfies Google's August 31, 2026 requirement, and the Superwall SDK works on both 8.x and 9.x. Note that a `-dontwarn com.android.billingclient.api.QueryPurchaseHistoryParams` ProGuard rule is **not** a fix: it lets the build through but throws at runtime.

  Android: system back presses are now forwarded into the paywall instead of dismissing it directly. Multi-page paywalls navigate back one page; single-page paywalls dismiss as before.

- 0e564f1: Expose `setLocaleIdentifier(string | null)` in the hooks and compat APIs to change the native locale override after configuration, or restore the device locale with `null`.
- 38b8b76: Add Android-only `queryInAppPurchases()` to the hooks and compat APIs. It returns the one-time products the user owns in the `PURCHASED` state, with their product IDs and purchase tokens, so the app can grant the benefit and then call `consume()`. `consume()` is now also available from `useSuperwall()`.

  Fix `products()` and `purchase()` result handling:

  - `products()` returns products in the requested order and omits unknown identifiers. On Android, an identifier the store failed to return earlier no longer makes later calls reject.
  - `purchase()` resolves with `{ type: "failed", error }` instead of rejecting when the product can't be found or the native purchase call fails.
  - `consume()` on iOS resolves with the given token instead of `null`.

## 1.4.0

### Minor Changes

- e14e857: Bridge `getCustomerInfo()` and the `customerInfoDidChange` event from the native SDKs.

  - `getCustomerInfo()` resolves with the customer's subscription transactions, non-subscription transactions and entitlements, waiting until real data has loaded on both platforms.
  - New `customerInfoDidChange` native event with `{ from, to }` snapshots, exposed as `onCustomerInfoChange` in `useSuperwallEvents` and as a `SuperwallDelegate` method in the compat SDK.
  - Reactive `customerInfo` state on `useSuperwall`/`useUser`, seeded after configuration, cleared and reseeded across `identify`/`reset`, and kept in sync via the change event.

### Patch Changes

- bc3ac15: Bridge `togglePaywallSpinner` to Expo. Both native SDKs expose it as the companion to `handleCustomPaywallAction`, but it was never wired up, so there was no way to show the paywall's spinner while a custom action did async work. Available on the `useSuperwall` store and on the compat `Superwall` class.
- e98f19d: Bump expo version, ensure react view controller doesn't break, ensure Android uses safe message sending

## 1.3.0

### Minor Changes

- f75ec4b: Add a native `PaywallView` component for inline, overlay, and React Native modal layouts, including declarative loading, skipped, error, and dismissed fallbacks.

### Patch Changes

- 9f3133f: Update Android SDK to 2.7.24

## 1.2.0

### Minor Changes

- 694c1b1: Update native SDKs (iOS 4.16.1, Android 2.7.20) and add `eventTrackingBehavior` (deprecates `isExternalDataCollectionEnabled`), the `singularDeviceId` integration attribute, a runtime `setEventTrackingBehavior`, and `getStoreFrontCountryCode()`.

## 1.1.6

### Patch Changes

- 063189f: Update android version to 2.7.17

## 1.1.5

### Patch Changes

- 45be124: Fix purchase events being dropped on cold start when using a custom purchase controller, which left the paywall spinner stuck forever. The native module emitted events through a single static reference that was overwritten by every module instance, so when more than one app context exists (e.g. expo-dev-client's launcher plus the app) the reference could point at an instance whose JS runtime never subscribed and `onPurchase`/`onPurchaseRestore` were silently dropped. Native events are now emitted to every live module instance (tracked weakly) instead of only the most recently created one.

## 1.1.4

### Patch Changes

- b23c170: Ensure that methods await for config finish before triggering
- 0aa884e: Update podspec to pick proper iOS target

## 1.1.3

### Patch Changes

- a8ba5af: Add localResources resolving for expo

## 1.1.2

### Patch Changes

- a03889a: Ensure register callbacks resolve properly in all cases
- 09f7538: Bump Android & iOS versions

## 1.1.1

### Patch Changes

- b136375: Update Android version, resolve ANR when used without provider

## 1.1.0

### Minor Changes

- 0c3396d: Bump native SDKs and expose new APIs.

  **iOS — SuperwallKit 4.14.1 → 4.15.1**

  - New `paywallPageView` event for multi-page paywall navigation tracking (with `PageViewData` payload).
  - `PaywallInfo.presentationId` is now bridged so events within a single presentation can be correlated.
  - Custom store products are fully bridged: `Product` now carries `store` (`APP_STORE` | `STRIPE` | `PADDLE` | `PLAY_STORE` | `SUPERWALL` | `CUSTOM` | `OTHER`) plus per-store identifier objects (`appStoreProduct`, `stripeProduct`, `paddleProduct`, `customProduct`). `onPurchase` also receives `store` so JS can route `CUSTOM` products to its own purchase logic instead of StoreKit.

  **Android — Superwall-Android 2.7.11 → 2.7.12**

  - Bridges the new `customerInfo` field on `PaywallInfo` (subscriptions, non-subscriptions, entitlements, userId).
  - Picks up new intro-offer eligibility logic for Stripe/Paddle products and bottom-sheet dismiss fix on newer Samsung devices.

## 1.0.11

### Patch Changes

- 975de31: Add android 'consume' method
- 2204ee8: Bump Android version

## 1.0.10

### Patch Changes

- 9d23138: Replace any in getPresentation result, improve chaining on delegate

## 1.0.9

### Patch Changes

- 836249d: Fix `useSuperwallEvents` so non-interactive Superwall callbacks are not dropped on first app launch before React listeners mount.

## 1.0.8

### Patch Changes

- d0f5d72: Bump Android SDK version
- 9c51c45: Bump iOS SDK to 4.14.1

## 1.0.7

### Patch Changes

- 6a8fea6: Fix compat event decoding for `paywallPreloadStart`.

## 1.0.6

### Patch Changes

- a343340: Prevent `configure()` from settling its Expo promise more than once during
  native setup on iOS and Android. This avoids crashes such as
  `PromiseAlreadySettledException` if the native SDK completion handler is
  invoked more than once.

## 1.0.5

### Patch Changes

- 49ef4ff: Add `appstackId` integration attribute to `setIntegrationAttributes()` for Appstack integration support.
- 49ef4ff: Fix `setUserAttributes` silently failing when JavaScript attribute values are
  `null` by making the bridge value types nullable on iOS and Android, and update
  TypeScript signatures to explicitly allow nullable user attribute values.
- 7c53e77: Update Android, add appstack integration id

## 1.0.4

### Patch Changes

- 7d5cbe5: Update Android & iOS SDK, add TestMode support, fix undefined in attributes

## 1.0.3

### Patch Changes

- aa03f4e: Update Android & iOS SDK's, add Custom callbacks
- 2ac9da1: Update Android to 2.7.2, fixing experimental properties option

## 1.0.2

### Patch Changes

- Bump SuperwallKit iOS to 4.12.9
- Bump Superwall Android SDK to 2.6.8
- Add `introOfferToken` property to `StoreProduct`.
- Add missing SuperwallEvents: `paywallWebviewProcessTerminated`, `paywallProductsLoadMissingProducts`, `networkDecodingFail`, `customerInfoDidChange`, `integrationAttributes`, `reviewRequested`, `permissionRequested`, `permissionGranted`, `permissionDenied`, `paywallPreloadStart`, `paywallPreloadComplete`.

## 1.0.1

### Patch Changes

- a165d76: Bump superwall-android to 2.6.7
- a165d76: Bump SuperwallKit iOS to 4.12.3
- d96b449: Bridged android back button reroute handler

## 1.0.0

### Major Changes

- 197c0c8: Add missing SDK configuration options from native iOS and Android SDKs:

  - `shouldObservePurchases` (iOS & Android): Observe purchases made outside of Superwall
  - `shouldBypassAppTransactionCheck` (iOS only): Disables app transaction check on SDK launch
  - `maxConfigRetryCount` (iOS only): Number of retry attempts for config fetch (default: 6)
  - `useMockReviews` (Android only): Enable mock review functionality

  Also fixes `enableExperimentalDeviceVariables` not being passed to the Android native SDK.

  **Breaking change**: Removed deprecated `collectAdServicesAttribution` option (AdServices attribution is now collected automatically by the native iOS SDK).

## 0.8.1

### Patch Changes

- ec326e8: bump ios to 4.10.6

## 0.8.0

### Minor Changes

- 0fcbf57: hotfix web2app redemption by disabling shouldShowWebPurchaseConfirmationAlert per default

### Patch Changes

- 5768d51: expose shouldShowWebPurchaseConfirmationAlert option

## 0.7.2

### Patch Changes

- 5e2491a: improve event listens to always subscribe no matter what

## 0.7.1

### Patch Changes

- bab902d: fix compat android serialziaiton

## 0.7.0

### Minor Changes

- 183a7d2: feat: comprehensive error handling for SDK configuration failures

  Added robust error handling to prevent apps from hanging indefinitely when SDK configuration fails (e.g., during offline scenarios). This introduces three new ways for developers to handle configuration errors:

  **New Features:**

  - Added `configurationError` state to store for programmatic error access
  - Added `onConfigurationError` callback prop to `SuperwallProvider` for error tracking/analytics
  - Added `SuperwallError` component for declarative error UI rendering
  - Listen to native `configFail` events to capture configuration failures
  - Improved `SuperwallLoading` and `SuperwallLoaded` to respect error states

  **Breaking Changes:** None - all changes are backward compatible

  **Fixes:**

  - Fixed app hanging in loading state when offline or configuration fails
  - Fixed unhandled promise rejections in deep link initialization
  - Fixed loading state not resetting on configuration failure

  Developers can now gracefully handle offline scenarios and provide better UX when SDK initialization fails.

### Patch Changes

- 4e246c9: fix: resolve Android handleDeepLink promise consistently with iOS

  Fixed Android crash on app launch caused by "Not a superwall link" error. The Android implementation now resolves the handleDeepLink promise with a boolean value (matching iOS behavior) instead of rejecting it for non-Superwall links. This prevents unhandled promise rejections that were causing production app crashes.

  Additionally added error handling in TypeScript as a safety net for any future edge cases.

- 4e246c9: fix: filter our expo specific deeplinks

## 0.6.11

### Patch Changes

- ed77ab7: fix: filter our expo specific deeplinks

## 0.6.10

### Patch Changes

- 2e2fc96: fix: compat products when empty crashing

## 0.6.9

### Patch Changes

- 7f28aa0: bump kotlin to 2.6.4
- ec246be: Added integration attributes support for third-party platforms

## 0.6.8

### Patch Changes

- f70ebe4: Fix undefined being returned for PaywallResult

## 0.6.7

### Patch Changes

- 02a9d2d: add missing productIdentifier to RedmeptionPaywallInfo

## 0.6.6

### Patch Changes

- 9c5a9a5: bump ios to 4.10.1

## 0.6.5

### Patch Changes

- e4c6aec: add getEntitlements to useUser hook

## 0.6.4

### Patch Changes

- fedde41: fix: compat superwall options on android

## 0.6.3

### Patch Changes

- 0278ad4: bump ios to 4.10.0. This fixes missing localization for app2web restore flow

## 0.6.2

### Patch Changes

- 72519cd: remove unused expo plugin

## 0.6.1

### Patch Changes

- 7920773: fix(android): handle nullable properties in RedemptionResult JSON serialization

  Fixed a Kotlin compilation error where nullable properties (`variantId`, `experimentId`, `productIdentifier`) were being assigned directly to a Map<String, Any>. Now using the null-safe let operator to conditionally add these properties only when they have values.

## 0.6.0

### Minor Changes

- b816292: # Custom Purchase Controller API Improvement

  Changed `CustomPurchaseControllerContext` return types from `Promise<PurchaseResult | undefined>` to `Promise<PurchaseResult | void>` for cleaner success handling.

  Now you can simply not return anything for success instead of `return undefined`:

  ```tsx
  import Purchases, { PURCHASES_ERROR_CODE } from "react-native-purchases";

  <CustomPurchaseControllerProvider
    controller={{
      onPurchase: async (params) => {
        try {
          const products = await Purchases.getProducts([params.productId]);
          const product = products[0];

          if (!product) {
            return { type: "failed", error: "Product not found" };
          }

          await Purchases.purchaseStoreProduct(product);
          // Success - no return needed ✨
        } catch (error: any) {
          if (error.code === PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) {
            return { type: "cancelled" };
          }
          return { type: "failed", error: error.message };
        }
      },

      onPurchaseRestore: async () => {
        try {
          await Purchases.restorePurchases();
          // Success - no return needed ✨
        } catch (error: any) {
          return { type: "failed", error: error.message };
        }
      },
    }}
  >
    {/* Your app */}
  </CustomPurchaseControllerProvider>;
  ```

### Patch Changes

- acb9956: feature: add StoreProduct Type to exports

## 0.5.1

### Patch Changes

- 889aaf7: fix: improve custom purchase type handling
- 56a72c9: Bump Android version to 2.6.3
- 465a215: Exposes Product identifier in Redemption Info

## 0.5.0

### Minor Changes

- 8c2c14f: User identification and attribute operations are now non-blocking async calls, preventing UI freezes while ensuring proper state synchronization

  Thanks to @gursheyss for the PR #90

## 0.4.1

### Patch Changes

- 86a3b28: Update Android version to 2.6.1 adding app2web support
- 6df6cc4: Adds paddle store identifiers

## 0.4.0

### Minor Changes

- 6d3e625: bump ios to fix critical webview bug

## 0.3.2

### Patch Changes

- 5555e8e: make error handling more defensive

## 0.3.1

### Patch Changes

- 4a3f540: fix: compat typeissues

## 0.3.0

### Minor Changes

- 9ed73eb: feat: improve error handling of Custom Purchase Controller

## 0.2.9

### Patch Changes

- bd460a7: Expose signature in android StoreTransaction
- e9eeff8: Expose appAcounttoken and purchaseToken on Android StoreTransaction

## 0.2.8

### Patch Changes

- e0b57bc: fix(compat): none nullable access
- 314be3c: bump deps

## 0.2.7

### Patch Changes

- adccfe4: Update Android SDK to 2.5.4 and iOS to 4.8.2

## 0.2.6

### Patch Changes

- 10bb039: force release?

## 0.2.5

### Patch Changes

- 95636a6: Bump internal android sdk to 2.5.1

## 0.2.4

### Patch Changes

- c274e6a: Add typed SuperwallOptions and fix mispelled option name

## 0.2.3

### Patch Changes

- f9372f1: Exposes StoreTransaction in /compat

## 0.2.2

### Patch Changes

- 3f832c7: Updates Android SDK to 2.3.2

## 0.2.1

### Patch Changes

- 4327c59: expose internal types

## 0.2.0

### Minor Changes

- 3b58ea4: Updates Android SDK to 2.3.1 (with Google Play Billing library 7)

## 0.1.3

### Patch Changes

- d273d2a: bump expo module

## 0.1.2

### Patch Changes

- f243226: fix: type issues

## 0.1.1

### Patch Changes

- 707e513: temp fix swift types

## 0.1.0

### Minor Changes

- b39e98e: feat: Remove the export of the internal SuperwallExpoModule Class,
  this class should have not been used since it's an internal class and could break the state of the internal SuperwallStore.
  If you have used in prior for a usecase that the current SDK doesn't support, please open an issue.

### Patch Changes

- 32112a6: feat: handle deeplink automatically, no need for manual handling

## 0.0.18

### Patch Changes

- 3a93b2b: feat: fix inital loading state

## 0.0.17

### Patch Changes

- db980b6: fix missing types on native

## 0.0.16

### Patch Changes

- e19e626: require Expo 53+

## 0.0.15

### Patch Changes

- 020c22a: fix: old exports

## 0.0.14

### Patch Changes

- 6153163: mark things as internal
- 6fbaa94: add types to TransactionProductIdentifier

## 0.0.13

### Patch Changes

- 2ead245: feat: add getDeviceAttributes
- efbd9d5: feat: add getDeviceAttributes to ios

## 0.0.12

### Patch Changes

- 4751b75: Fixes issues with identify on Android, updates Android SDK to 2.2.3

## 0.0.11

### Patch Changes

- 9c053b3: feat: add experimentalDeviceVariables for ios

## 0.0.10

### Patch Changes

- d5beb70: fix(compat): subscription event emitter not firing

## 0.0.9

### Patch Changes

- 67edd16: feat: export internal SuperwallExpoModule for advance usage

## 0.0.8

### Patch Changes

- 0175478: feat: set subscription status to UNKNOWN on startup
- d8390ab: feat: bump ios SDK version

## 0.0.7

### Patch Changes

- f5a1d9a: fix: signout state changes
- 4df7557: fix: ios getSubscriptionStatus

## 0.0.6

### Patch Changes

- fc22062: fix: android getSubscriptionStatus returning undefined

## 0.0.5

### Patch Changes

- 8f4d758: fix compat subscriptionStatus access failing
- 9d98a30: fix: android sdk version not being passed correctly

## 0.0.4

### Patch Changes

- eb98aeb: feat: add ability to use CustomPurchaseController

  Just wrap your app with CustomPurchaseControllerProvider and pass your own handler functions to it.
  It will await the result of these handler functions to continue the purchase/restore flow.

  ```tsx
  <CustomPurchaseControllerProvider
    controller={{
      onPurchase: async (params) => {
        // Set stuff in ur system here
        if (params.platform === "ios") {
          console.log("onPurchase", params);
        } else {
          console.log("onPurchase", params.productId);
        }
        return;
      },
      onPurchaseRestore: async () => {
        console.log("onPurchaseRestore");
        // Set stuff in ur system here
        return;
      },
    }}
  >
    <SuperwallProvider apiKeys={{ ios: API_KEY }}>
      <SuperwallLoading>
        <ActivityIndicator style={{ flex: 1 }} />
      </SuperwallLoading>
      <SuperwallLoaded>
        <ScreenContent />
      </SuperwallLoaded>
    </SuperwallProvider>
  </CustomPurchaseControllerProvider>
  ```

## 0.0.3

### Patch Changes

- 72d9879: fix: adding ability to let superwall manage subscriptions

## 0.0.2

### Patch Changes

- 8914f05: Initialize new experimental Hook based SDK.

## 0.0.1

### Patch Changes

- 0cd5243: Inital Release
- 0cd5243: Change Delegate class to normal class from abstract

## Unpublished

### 🛠 Breaking changes

### 🎉 New features

### 🐛 Bug fixes

### 💡 Others
