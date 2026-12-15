import type { CustomerCenterConfiguration, PaywallInfo } from "./SuperwallExpoModule.types"

/**
 * @category Types
 * @since 0.0.15
 * Defines the log levels for the SDK.
 */
export type LogLevel = "debug" | "info" | "warn" | "error" | "none"

/**
 * @category Types
 * @since 0.0.15
 * Defines the scopes for logging within the SDK.
 *
 * `billing` covers Google Play Billing logs on Android (Android SDK 2.10.0+) and is
 * treated as `storeKitManager` on iOS. On Android, `storeKitManager` is a deprecated
 * alias that still enables the billing logs.
 */
export type LogScope =
  | "localizationManager"
  | "bounceButton"
  | "coreData"
  | "configManager"
  | "identityManager"
  | "debugManager"
  | "debugViewController"
  | "localizationViewController"
  | "gameControllerManager"
  | "device"
  | "network"
  | "paywallEvents"
  | "productsManager"
  | "storeKitManager"
  | "billing"
  | "placements"
  | "receipts"
  | "superwallCore"
  | "paywallPresentation"
  | "paywallTransactions"
  | "paywallViewController"
  | "cache"
  | "analytics"
  | "transactions"
  | "webEntitlements"
  | "grantedEntitlements"
  | "customerCenter"
  | "customerInfo"
  | "jsEvaluator"
  | "nativePurchaseController"
  | "deepLinks"
  | "all"

/**
 * @category Types
 * @since 0.0.15
 * Defines the network environment for Superwall.
 */
export type NetworkEnvironment =
  | "release"
  | "releaseCandidate"
  | "developer"
  /** iOS only: a Superwall backend running on `localhost`. Android keeps the release environment. */
  | "local"
  | CustomNetworkEnvironment

/**
 * @category Types
 * @since 1.8.0
 * A custom Superwall backend. Only use this if the Superwall team tells you to.
 *
 * Give `custom` a domain to derive every host from it, as the built-in environments do
 * (`api.<domain>`, `collector.<domain>`). On iOS it can also be a URL, whose scheme and port
 * are then used. On Android you can instead name the hosts one by one with `baseHost` and
 * `collectorHost`; iOS ignores those and needs `custom`.
 */
export interface CustomNetworkEnvironment {
  /** The domain every host is derived from, such as `"example.com"`. */
  custom?: string
  /** Android only. The API host. Needs `collectorHost` too. */
  baseHost?: string
  /** Android only. The events collector host. */
  collectorHost?: string
  /** Android only. `"https"` unless set. Used with `baseHost`. */
  scheme?: string
  /** Android only. Used with `baseHost`. */
  port?: number
  /** Android only. Used with `baseHost`. */
  subscriptionHost?: string
  /** Android only. Used with `baseHost`. */
  enrichmentHost?: string
  /** Android only. Used with `baseHost`. */
  mmpHost?: string
}

/**
 * @category Types
 * @since 1.8.0
 * How capable the device is, as classified by the Android SDK.
 */
export type DeviceTier = "ultra_low" | "low" | "mid" | "high" | "ultra_high" | "unknown"

/**
 * @category Types
 * @since 0.0.15
 * Defines the different types of views that can appear behind Apple's payment sheet during a transaction.
 */
export type TransactionBackgroundView = "spinner" | "none"

/**
 * @category Types
 * @since 1.6.0
 * Where a presented paywall is hosted on Android.
 * - `"activity"`: the paywall is shown in its own `SuperwallPaywallActivity` (default).
 * - `"inWindow"`: **Experimental.** the paywall is shown as an overlay in the presenting
 *   activity's own window, so that activity is never covered or stopped by the paywall.
 *
 * Android only.
 */
export type PresentationHost = "activity" | "inWindow"

/**
 * @category Types
 * @since 0.3.0
 * Controls when the SDK enters test mode.
 */
export type TestModeBehavior = "automatic" | "whenEnabledForUser" | "never" | "always"

/**
 * Controls which events Superwall collects, for GDPR/data-collection control.
 * - "all": collect all events (default)
 * - "superwallOnly": only Superwall-internal events
 * - "none": collect nothing
 */
export type EventTrackingBehavior = "all" | "superwallOnly" | "none"

/**
 * @category Types
 * @since 1.6.0
 * Whether a user has granted or denied consent for an advertising purpose.
 */
export type AdConsentStatus = "granted" | "denied"

/**
 * @category Types
 * @since 1.6.0
 * A user's consent for how their data is used for advertising, which Superwall passes on with
 * the conversions it uploads to Google Ads and Meta. A purpose left out is `"granted"`.
 *
 * If ad consent is never set, the SDK uses the consent stored by an IAB TCF consent banner when
 * GDPR applies, and otherwise defaults to granted. Apps with users in the EEA, UK or Switzerland
 * that don't use a TCF banner should set it from their consent flow. Both purposes are reported
 * as denied while `eventTrackingBehavior` is `"none"`. On iOS, personalization is also reported as
 * denied when the user hasn't allowed App Tracking Transparency, unless you set it yourself.
 *
 * Supported on iOS and, since 1.8.0, Android.
 */
export interface AdConsent {
  /** Consent to send user data to ad networks for advertising. */
  adUserData?: AdConsentStatus
  /** Consent for them to use that data for personalized advertising. */
  adPersonalization?: AdConsentStatus
}

/**
 * @category Types
 * @since 1.2.0
 * A local asset that can be registered with Superwall and served to the paywall webview
 * via the `swlocal://<id>` URL scheme.
 *
 * Accepts:
 * - A Metro `require()` result (e.g. `require("./hero.png")`) — resolved through `expo-asset`.
 * - A string URI: `file://`, `content://`, or an absolute path.
 * - An `{ uri: string }` object (matches `Image` source).
 */
export type LocalResource = number | string | { uri: string }

/**
 * @category Models
 * @since 0.0.15
 * Defines the messaging of the alert presented to the user when restoring a transaction fails.
 */
export interface RestoreFailed {
  title: string
  message: string
  closeButtonTitle: string
}

/**
 * @category Models
 * @since 1.8.0
 * Defines the messaging of the alert presented when a paywall asks for notification permissions
 * that the user has denied. A field left out keeps the native default.
 *
 * iOS only.
 */
export interface NotificationPermissionsDenied {
  /** Defaults to `"Notification Permissions Denied"`. */
  title?: string
  /** Defaults to a message asking the user to enable notifications in the Settings app. */
  message?: string
  /** The button that opens the Settings app. Defaults to `"Open Settings"`. */
  actionButtonTitle?: string
  /** Defaults to `"Not now"`. */
  closeButtonTitle?: string
}

/**
 * @category Models
 * @since 0.0.15
 * Options for configuring logging behavior.
 */
export interface LoggingOptions {
  /** The minimum level of logs to print. Defaults to `"warn"`, so only warnings and errors are printed. */
  level: LogLevel
  scopes: LogScope[]
}

/**
 * @category Models
 * @since 0.0.15
 * Options for configuring the appearance and behavior of paywalls.
 */
export interface PaywallOptions {
  isHapticFeedbackEnabled: boolean
  restoreFailed: RestoreFailed
  shouldShowPurchaseFailureAlert: boolean
  shouldPreload: boolean
  automaticallyDismiss: boolean
  transactionBackgroundView: TransactionBackgroundView
  shouldShowWebPurchaseConfirmationAlert: boolean
  onBackPressed?: (paywallInfo: PaywallInfo) => boolean
  /**
   * **Experimental.** Chooses how presented paywalls are hosted. Defaults to `"activity"`.
   * Set it to `"inWindow"` to show paywalls as an overlay in the presenting activity's own
   * window instead of launching `SuperwallPaywallActivity`. All presentation styles, back
   * handling, surveys, trial reminder notifications, permission requests and web checkout work
   * in this mode. If the host activity is destroyed while the paywall is shown, including by a
   * configuration change it doesn't handle itself, the paywall is dismissed. This may change or
   * be removed in a future native SDK release.
   *
   * Android only: ignored on iOS.
   * @since 1.6.0
   */
  presentationHost?: PresentationHost
  /**
   * Replaces products on every paywall by product name, such as `{ primary: "com.app.yearly" }`,
   * where the keys are the product names set in the paywall editor. Change it at runtime with
   * `setOverrideProductsByName()`.
   * @since 1.8.0
   */
  overrideProductsByName?: Record<string, string>
  /**
   * Whether to ask the user to check for subscriptions on the web when a restore from a paywall
   * succeeds without restoring what the paywall offers, if web checkout is set up on the
   * Superwall dashboard. Defaults to `true`. Supported on iOS and on Android.
   * @since 1.8.0
   */
  shouldShowWebRestorationAlert?: boolean
  /**
   * The alert shown when a paywall asks for notification permissions that the user has denied.
   * No alert is shown unless this is set.
   *
   * iOS only: ignored on Android.
   * @since 1.8.0
   */
  notificationPermissionsDenied?: NotificationPermissionsDenied
  /**
   * Shows the paywall without waiting for its loading shimmer to finish. Defaults to `false`.
   *
   * Android only: ignored on iOS.
   * @since 1.8.0
   */
  optimisticLoading?: boolean
  /**
   * How long, in milliseconds, a presented paywall may take to load before it's given up on. It's
   * then dismissed as declined with the `webViewFailedToLoad` close reason, so `onDismiss` is
   * followed by the feature for a non-gated placement or `onError` for a gated one. No timeout
   * unless this is set.
   *
   * Android only: ignored on iOS.
   * @since 1.8.0
   */
  timeoutAfter?: number
  /**
   * Overrides `shouldPreload` for devices of the given tiers, such as `{ low: false }` to skip
   * preloading on low-end devices.
   *
   * Android only: ignored on iOS.
   * @since 1.8.0
   */
  preloadDeviceOverrides?: Partial<Record<DeviceTier, boolean>>
  /**
   * The color of the paywall's loading indicator, as the name of a color resource in your
   * Android app, such as `"paywall_loading"` for `R.color.paywall_loading`. The native option
   * is a resource ID, so a hex string isn't accepted. An unknown name keeps the default color.
   *
   * Android only: ignored on iOS.
   * @since 1.8.0
   */
  loadingColor?: string
}

/**
 * @category Models
 * @since 0.0.15
 * Options for configuring the Superwall SDK.
 */
export interface SuperwallOptions {
  paywalls: PaywallOptions
  networkEnvironment: NetworkEnvironment
  /** @deprecated Use {@link eventTrackingBehavior} instead. */
  isExternalDataCollectionEnabled: boolean
  eventTrackingBehavior?: EventTrackingBehavior
  localeIdentifier?: string
  isGameControllerEnabled: boolean
  logging: LoggingOptions
  passIdentifiersToPlayStore: boolean
  storeKitVersion?: "STOREKIT1" | "STOREKIT2"
  enableExperimentalDeviceVariables: boolean
  manualPurchaseManagement: boolean
  /**
   * Observe purchases made outside of Superwall. When true, Superwall will observe
   * StoreKit/Play Store transactions and report them. Defaults to false.
   * @platform iOS and Android
   */
  shouldObservePurchases: boolean
  /**
   * Disables the app transaction check on SDK launch. Defaults to false.
   * @platform iOS only
   */
  shouldBypassAppTransactionCheck: boolean
  /**
   * Number of times the SDK will attempt to get the Superwall configuration after
   * a network failure before it times out. Defaults to 6. Lower it if you want `register`'s
   * `onError` handler to be called sooner when the configuration can't be fetched.
   * @platform iOS and Android
   */
  maxConfigRetryCount: number
  /**
   * Derives `user.seed` from the ID passed to `identify`, so the same user ID always gets the
   * same seed (0 to 99). Defaults to false. Users who are already identified keep their seed.
   *
   * Android only: ignored on iOS, where Superwall turns this on for your app from the dashboard.
   * @platform Android only
   */
  enableUserIdSeed: boolean
  /**
   * Enable mock review functionality. Defaults to false.
   * @platform Android only
   */
  useMockReviews: boolean
  /**
   * Controls when the SDK enters test mode. Defaults to "automatic".
   * @platform iOS and Android
   */
  testModeBehavior: TestModeBehavior
  /**
   * Configures the Customer Center presented with `presentCustomerCenter()`. Omit to use the
   * native default. Can be overridden for a single presentation.
   * @platform iOS and Android
   */
  customerCenter?: CustomerCenterConfiguration
  /**
   * The user's ad consent, passed on with the conversions Superwall uploads to Google Ads and
   * Meta. Omit to use a TCF consent banner's stored answer, or granted. Setting it, even to
   * the default, overrides the banner. Change it at runtime with `setAdConsent()`.
   * @platform iOS and Android (Android since 1.8.0)
   */
  adConsent?: AdConsent
  /**
   * Connects the SDK to a running `superwall dev` server, for development builds only, so
   * paywalls with a local counterpart render from your local paywall code. `true` finds the
   * server on `localhost`, which works on a simulator; on a device, pass the `Device` URL that
   * `superwall dev` prints, such as `"http://192.168.1.10:6100"`. Also turns on test mode and
   * turns off paywall preloading. The app must allow local networking in its `Info.plist`
   * (`NSAllowsLocalNetworking`).
   * @platform iOS only
   * @since 1.8.0
   */
  devServer?: boolean | string
}

/**
 * @category Types
 * @since 0.2.8
 * Deep partial type for SuperwallOptions, allowing partial configuration at any nesting level.
 */
export interface PartialSuperwallOptions {
  paywalls?: Partial<PaywallOptions> & {
    restoreFailed?: Partial<RestoreFailed>
  }
  networkEnvironment?: NetworkEnvironment
  /** @deprecated Use {@link eventTrackingBehavior} instead. */
  isExternalDataCollectionEnabled?: boolean
  eventTrackingBehavior?: EventTrackingBehavior
  localeIdentifier?: string
  isGameControllerEnabled?: boolean
  logging?: Partial<LoggingOptions>
  passIdentifiersToPlayStore?: boolean
  storeKitVersion?: "STOREKIT1" | "STOREKIT2"
  enableExperimentalDeviceVariables?: boolean
  manualPurchaseManagement?: boolean
  /**
   * Observe purchases made outside of Superwall. When true, Superwall will observe
   * StoreKit/Play Store transactions and report them. Defaults to false.
   * @platform iOS and Android
   */
  shouldObservePurchases?: boolean
  /**
   * Disables the app transaction check on SDK launch. Defaults to false.
   * @platform iOS only
   */
  shouldBypassAppTransactionCheck?: boolean
  /**
   * Number of times the SDK will attempt to get the Superwall configuration after
   * a network failure before it times out. Defaults to 6. Lower it if you want `register`'s
   * `onError` handler to be called sooner when the configuration can't be fetched.
   * @platform iOS and Android
   */
  maxConfigRetryCount?: number
  /**
   * Derives `user.seed` from the ID passed to `identify`, so the same user ID always gets the
   * same seed (0 to 99). Defaults to false. Users who are already identified keep their seed.
   *
   * Android only: ignored on iOS, where Superwall turns this on for your app from the dashboard.
   * @platform Android only
   */
  enableUserIdSeed?: boolean
  /**
   * Enable mock review functionality. Defaults to false.
   * @platform Android only
   */
  useMockReviews?: boolean
  /**
   * Controls when the SDK enters test mode. Defaults to "automatic".
   * @platform iOS and Android
   */
  testModeBehavior?: TestModeBehavior
  /**
   * Configures the Customer Center presented with `presentCustomerCenter()`. Omit to use the
   * native default. Can be overridden for a single presentation.
   * @platform iOS and Android
   */
  customerCenter?: CustomerCenterConfiguration
  /**
   * The user's ad consent, passed on with the conversions Superwall uploads to Google Ads and
   * Meta. Omit to use a TCF consent banner's stored answer, or granted. Setting it, even to
   * the default, overrides the banner. Change it at runtime with `setAdConsent()`.
   * @platform iOS and Android (Android since 1.8.0)
   */
  adConsent?: AdConsent
  /**
   * Connects the SDK to a running `superwall dev` server, for development builds only, so
   * paywalls with a local counterpart render from your local paywall code. `true` finds the
   * server on `localhost`, which works on a simulator; on a device, pass the `Device` URL that
   * `superwall dev` prints, such as `"http://192.168.1.10:6100"`. Also turns on test mode and
   * turns off paywall preloading. The app must allow local networking in its `Info.plist`
   * (`NSAllowsLocalNetworking`).
   * @platform iOS only
   * @since 1.8.0
   */
  devServer?: boolean | string
  /**
   * A mapping of local resource IDs to local assets. The paywall webview can reference
   * these via the `swlocal://<id>` URL scheme.
   *
   * Resolved at configure time. Pass a Metro `require()`, a file URI string, or `{ uri }`.
   *
   * ```ts
   * <SuperwallProvider
   *   apiKeys={...}
   *   options={{
   *     localResources: {
   *       "hero-image": require("./assets/hero.png"),
   *       "logo": { uri: FileSystem.documentDirectory + "logo.png" },
   *     }
   *   }}
   * />
   * ```
   *
   * @platform iOS and Android
   */
  localResources?: Record<string, LocalResource>
}

/**
 * @category Models
 * @since 0.0.15
 * Default options for the Superwall SDK.
 */
export const DefaultSuperwallOptions: SuperwallOptions = {
  paywalls: {
    isHapticFeedbackEnabled: true,
    restoreFailed: {
      title: "No Subscription Found",
      message: "We couldn't find an active subscription for your account.",
      closeButtonTitle: "Okay",
    },
    shouldShowPurchaseFailureAlert: true,
    shouldPreload: true,
    automaticallyDismiss: true,
    transactionBackgroundView: "spinner",
    shouldShowWebPurchaseConfirmationAlert: true,
  },
  networkEnvironment: "release",
  isExternalDataCollectionEnabled: true,
  isGameControllerEnabled: false,
  logging: {
    level: "warn",
    scopes: ["all"],
  },
  passIdentifiersToPlayStore: false,
  enableExperimentalDeviceVariables: false,
  manualPurchaseManagement: false,
  shouldObservePurchases: false,
  shouldBypassAppTransactionCheck: false,
  maxConfigRetryCount: 6,
  enableUserIdSeed: false,
  useMockReviews: false,
  testModeBehavior: "automatic",
}
