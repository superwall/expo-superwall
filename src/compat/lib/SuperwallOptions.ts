import { customerCenterConfigurationToJson } from "../../internal/customerCenter"
import type { CustomerCenterConfiguration } from "../../SuperwallExpoModule.types"
import type { CustomNetworkEnvironment, LocalResource } from "../../SuperwallOptions"

export type { CustomNetworkEnvironment, DeviceTier } from "../../SuperwallOptions"

import { LogLevel } from "./LogLevel"
import { LogScope } from "./LogScope"
import { PaywallOptions } from "./PaywallOptions"

/**
 * Helper function to remove undefined values from an object.
 * This is necessary for Android compatibility as the Expo bridge
 * cannot convert undefined to Kotlin types.
 */
function filterUndefined<T extends Record<string, any>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== undefined),
  ) as Partial<T>
}

/**
 * @category Enums
 * @since 0.0.15
 * Defines the network environment for Superwall.
 */
export enum NetworkEnvironment {
  Release = "release",
  ReleaseCandidate = "releaseCandidate",
  Developer = "developer",
  /** iOS only: a Superwall backend running on `localhost`. Android keeps the release environment. */
  Local = "local",
}

/**
 * @category Enums
 * @since 0.3.0
 * Controls when the SDK enters test mode.
 */
export enum TestModeBehavior {
  Automatic = "automatic",
  WhenEnabledForUser = "whenEnabledForUser",
  Never = "never",
  Always = "always",
}

/**
 * @category Enums
 * @since 1.2.0
 * Controls which events Superwall collects, for GDPR/data-collection control.
 */
export enum EventTrackingBehavior {
  All = "all",
  SuperwallOnly = "superwallOnly",
  None = "none",
}

/**
 * @category Enums
 * @since 1.6.0
 * Whether a user has granted or denied consent for an advertising purpose.
 */
export enum AdConsentStatus {
  Granted = "granted",
  Denied = "denied",
}

/**
 * @category Types
 * @since 1.6.0
 * A user's consent for how their data is used for advertising, which Superwall passes on with
 * the conversions it uploads to Google Ads and Meta. A purpose left out is granted.
 *
 * If ad consent is never set, the SDK uses the consent stored by an IAB TCF consent banner when
 * GDPR applies, and otherwise defaults to granted. Apps with users in the EEA, UK or Switzerland
 * that don't use a TCF banner should set it from their consent flow.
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
 * @category Models
 * @since 0.0.15
 * Options for configuring logging behavior.
 */
export class LoggingOptions {
  /** The minimum level of logs to print. Defaults to {@link LogLevel.Warn}, so only warnings and errors are printed. */
  level: LogLevel = LogLevel.Warn
  scopes: LogScope[] = [LogScope.All]

  toJson(): object {
    return filterUndefined({
      level: this.level,
      scopes: this.scopes,
    })
  }
}

/**
 * @category Types
 * @since 0.0.15
 * Partial configuration options for the Superwall SDK.
 * Allows configuring only the options you want to override from defaults.
 */
export interface PartialSuperwallOptions {
  paywalls?: Partial<PaywallOptions>
  networkEnvironment?: NetworkEnvironment | CustomNetworkEnvironment
  /** @deprecated Use {@link eventTrackingBehavior} instead. */
  isExternalDataCollectionEnabled?: boolean
  eventTrackingBehavior?: EventTrackingBehavior
  localeIdentifier?: string
  isGameControllerEnabled?: boolean
  logging?: Partial<LoggingOptions>
  passIdentifiersToPlayStore?: boolean
  storeKitVersion?: "STOREKIT1" | "STOREKIT2"
  enableExperimentalDeviceVariables?: boolean
  shouldObservePurchases?: boolean
  shouldBypassAppTransactionCheck?: boolean
  maxConfigRetryCount?: number
  enableUserIdSeed?: boolean
  useMockReviews?: boolean
  testModeBehavior?: TestModeBehavior
  customerCenter?: CustomerCenterConfiguration
  adConsent?: AdConsent
  localResources?: Record<string, LocalResource>
  devServer?: boolean | string
}

/**
 * @category Models
 * @since 0.0.15
 * Options for configuring the Superwall SDK.
 */
export class SuperwallOptions {
  paywalls: PaywallOptions = new PaywallOptions()
  /**
   * The Superwall backend to use: a {@link NetworkEnvironment}, or a
   * {@link CustomNetworkEnvironment} such as `{ custom: "example.com" }`. Only change this if
   * the Superwall team tells you to.
   */
  networkEnvironment: NetworkEnvironment | CustomNetworkEnvironment = NetworkEnvironment.Release
  /** @deprecated Use {@link eventTrackingBehavior} instead. */
  isExternalDataCollectionEnabled = true
  eventTrackingBehavior?: EventTrackingBehavior
  localeIdentifier?: string
  isGameControllerEnabled = false
  logging: LoggingOptions = new LoggingOptions()
  passIdentifiersToPlayStore = false
  storeKitVersion?: "STOREKIT1" | "STOREKIT2"
  enableExperimentalDeviceVariables = false
  /**
   * Observe purchases made outside of Superwall. When true, Superwall will observe
   * StoreKit/Play Store transactions and report them. Defaults to false.
   * @platform iOS and Android
   */
  shouldObservePurchases = false
  /**
   * Disables the app transaction check on SDK launch. Defaults to false.
   * @platform iOS only
   */
  shouldBypassAppTransactionCheck = false
  /**
   * Number of times the SDK will attempt to get the Superwall configuration after
   * a network failure before it times out. Defaults to 6. Lower it if you want `register`'s
   * `onError` handler to be called sooner when the configuration can't be fetched.
   * @platform iOS and Android
   */
  maxConfigRetryCount = 6
  /**
   * Derives `user.seed` from the ID passed to `identify`, so the same user ID always gets the
   * same seed (0 to 99). Defaults to false. Users who are already identified keep their seed.
   *
   * Android only: ignored on iOS, where Superwall turns this on for your app from the dashboard.
   * @platform Android only
   */
  enableUserIdSeed = false
  /**
   * Enable mock review functionality. Defaults to false.
   * @platform Android only
   */
  useMockReviews = false
  /**
   * Controls when the SDK enters test mode. Defaults to automatic.
   * @platform iOS and Android
   */
  testModeBehavior: TestModeBehavior = TestModeBehavior.Automatic
  /**
   * Configures the Customer Center presented with `presentCustomerCenter()`. Undefined uses
   * the native default.
   * @platform iOS and Android
   */
  customerCenter?: CustomerCenterConfiguration
  /**
   * The user's ad consent, passed on with the conversions Superwall uploads to Google Ads and
   * Meta. Undefined uses a TCF consent banner's stored answer, or granted. Setting it, even to
   * the default, overrides the banner. Change it at runtime with `setAdConsent()`.
   * @platform iOS and Android (Android since 1.8.0)
   */
  adConsent?: AdConsent
  /**
   * Local files that paywalls can load instead of downloading them, keyed by the resource ID
   * set in the paywall editor and served to the paywall as `swlocal://<id>`. A value can be a
   * Metro `require()` result, a `file://` or `content://` URI or absolute path, or an
   * `{ uri }` object. They're resolved when you call `configure`, and entries that can't be
   * resolved are left out.
   * @platform iOS and Android
   * @since 1.8.0
   */
  localResources?: Record<string, LocalResource>
  /**
   * Connects the SDK to a running `superwall dev` server, for development builds only, so
   * paywalls with a local counterpart render from your local paywall code. `true` finds the
   * server on `localhost`, which works on a simulator; on a device, pass the `Device` URL that
   * `superwall dev` prints. The app must allow local networking in its `Info.plist`.
   * @platform iOS only
   * @since 1.8.0
   */
  devServer?: boolean | string

  constructor(init?: PartialSuperwallOptions) {
    if (init) {
      if (init.paywalls) {
        this.paywalls = new PaywallOptions(init.paywalls) // Pass init.paywalls to PaywallOptions constructor
      }
      if (init.logging) {
        // Ensure logging is always a LoggingOptions instance
        this.logging =
          init.logging instanceof LoggingOptions
            ? init.logging
            : Object.assign(new LoggingOptions(), init.logging)
      }
      // Assign other properties, excluding nested objects
      // biome-ignore lint/correctness/noUnusedVariables: Extracted to exclude from spread
      const { paywalls, logging, ...restInit } = init
      Object.assign(this, restInit)
      if (paywalls && !init.paywalls) {
        // if paywalls was in init but not used for constructor
        this.paywalls = new PaywallOptions(paywalls)
      }
    }
  }

  // You can add methods to this class if needed
  toJson(): object {
    // Method to serialize class instance to a plain object, useful when passing to native code
    // Filter out undefined values to prevent Android Expo bridge conversion errors
    return filterUndefined({
      paywalls: this.paywalls.toJson(),
      networkEnvironment:
        typeof this.networkEnvironment === "object"
          ? filterUndefined({ ...this.networkEnvironment })
          : this.networkEnvironment,
      devServer: this.devServer,
      isExternalDataCollectionEnabled: this.isExternalDataCollectionEnabled,
      eventTrackingBehavior: this.eventTrackingBehavior,
      localeIdentifier: this.localeIdentifier,
      isGameControllerEnabled: this.isGameControllerEnabled,
      logging: this.logging.toJson(),
      passIdentifiersToPlayStore: this.passIdentifiersToPlayStore,
      storeKitVersion: this.storeKitVersion,
      enableExperimentalDeviceVariables: this.enableExperimentalDeviceVariables,
      shouldObservePurchases: this.shouldObservePurchases,
      shouldBypassAppTransactionCheck: this.shouldBypassAppTransactionCheck,
      maxConfigRetryCount: this.maxConfigRetryCount,
      enableUserIdSeed: this.enableUserIdSeed,
      useMockReviews: this.useMockReviews,
      testModeBehavior: this.testModeBehavior,
      customerCenter: this.customerCenter
        ? customerCenterConfigurationToJson(this.customerCenter)
        : undefined,
      adConsent: this.adConsent ? filterUndefined({ ...this.adConsent }) : undefined,
    })
  }
}
