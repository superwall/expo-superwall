import { Assignment } from "./lib/Assigments"
import { ConfigurationStatus } from "./lib/ConfigurationStatus"
import { CustomerInfo } from "./lib/CustomerInfo"
import { Entitlement } from "./lib/Entitlement"
import { EntitlementsInfo } from "./lib/EntitlementsInfo"
import { IdentityOptions } from "./lib/IdentityOptions"
import type { IntegrationAttribute, IntegrationAttributes } from "./lib/IntegrationAttributes"
import type { InterfaceStyle } from "./lib/InterfaceStyle"
import { LogLevel } from "./lib/LogLevel"
import { PaywallInfo } from "./lib/PaywallInfo"
import type { PaywallPresentationHandler } from "./lib/PaywallPresentationHandler"
import { fromJson as paywallResultFromJson } from "./lib/PaywallResult"
import { PaywallSkippedReason } from "./lib/PaywallSkippedReason"
import { PresentationResult } from "./lib/PresentationResult"
import type { ProductStore } from "./lib/Product"
import type { PurchaseController } from "./lib/PurchaseController"
import { RedemptionResults } from "./lib/RedemptionResults"
import type { StoreProduct } from "./lib/StoreProduct"
import { SubscriptionStatus } from "./lib/SubscriptionStatus"
import type { SuperwallDelegate } from "./lib/SuperwallDelegate"
import { SuperwallEventInfo } from "./lib/SuperwallEventInfo"
import {
  type AdConsent,
  type EventTrackingBehavior,
  type PartialSuperwallOptions,
  SuperwallOptions,
} from "./lib/SuperwallOptions"

export type { PaywallResult } from "./lib/PaywallResult"
export {
  PresentationResult,
  PresentationResultHoldout,
  PresentationResultNoAudienceMatch,
  PresentationResultPaywall,
  PresentationResultPaywallNotAvailable,
  PresentationResultPlacementNotFound,
  PresentationResultUserIsSubscribed,
} from "./lib/PresentationResult"

import { EventEmitter } from "expo"
import { version } from "../../package.json"
import {
  dismissCustomerCenter,
  type PresentCustomerCenterOptions,
  presentCustomerCenter,
} from "../internal/customerCenter"
import { resolveLocalResources } from "../localResources"
import SuperwallExpoModule from "../SuperwallExpoModule"
import type {
  OwnedInAppPurchase,
  ProductResponse,
  PurchaseResultResponse,
  PurchasingObserverState,
  RestorationResultResponse,
  ShowAlertOptions,
} from "../SuperwallExpoModule.types"
import { filterUndefined } from "../utils/filterUndefined"
import { productIdentifierForPurchase } from "../utils/productIdentifier"
import { purchasingObserverStateToJson } from "../utils/purchasingObserverState"

export {
  CustomerCenterView,
  type CustomerCenterViewProps,
} from "../components/CustomerCenterView"
export {
  type PaywallFallbackState,
  PaywallView,
  type PaywallViewProps,
} from "../components/PaywallView"

export type { PresentCustomerCenterOptions } from "../internal/customerCenter"
export type {
  AttributionMatchInfo,
  CustomerCenterAction,
  CustomerCenterConfiguration,
  CustomerCenterPresentationStyle,
  CustomerCenterPurchase,
  CustomerCenterRefundStatus,
  CustomerCenterScreenType,
  IntroOfferEligibility,
  OwnedInAppPurchase,
  PaywallLoadingState,
  PaywallOverrides,
  PaywallPresentationInfo,
  PaywallPresentationStyle,
  ProductReplacement,
  ProductReplacementMode,
  ProductResponse,
  PurchaseResultResponse,
  PurchasingObserverState,
  RestorationResultResponse,
  ShowAlertOptions,
  StorePayment,
  StoreProductDiscount,
  StoreProductPaymentMode,
  StoreProductPlatformDetails,
  StoreTransactionState,
} from "../SuperwallExpoModule.types"
export { ComputedPropertyRequest } from "./lib/ComputedPropertyRequest"
export { ConfigurationStatus } from "./lib/ConfigurationStatus"
export {
  CustomerInfo,
  type NonSubscriptionTransaction,
  type SubscriptionOfferType,
  type SubscriptionTransaction,
} from "./lib/CustomerInfo"
export { Entitlement, type EntitlementState } from "./lib/Entitlement"
export { EntitlementsInfo } from "./lib/EntitlementsInfo"
export { Experiment } from "./lib/Experiment"
export { FeatureGatingBehavior } from "./lib/FeatureGatingBehavior"
export { IdentityOptions } from "./lib/IdentityOptions"
export { InterfaceStyle } from "./lib/InterfaceStyle"
export { LocalNotification } from "./lib/LocalNotification"
export { LogLevel } from "./lib/LogLevel"
export { LogScope } from "./lib/LogScope"
export { PaywallCloseReason } from "./lib/PaywallCloseReason"
export { PaywallInfo } from "./lib/PaywallInfo"
export {
  type NotificationPermissionsDenied,
  PaywallOptions,
  PresentationHost,
  TransactionBackgroundView,
} from "./lib/PaywallOptions"
export { PaywallPresentationHandler } from "./lib/PaywallPresentationHandler"
export { PaywallPresentationRequestStatus } from "./lib/PaywallPresentationRequestStatus"
export {
  PaywallSkippedReason,
  PaywallSkippedReasonHoldout,
  PaywallSkippedReasonNoAudienceMatch,
  PaywallSkippedReasonPlacementNotFound,
  PaywallSkippedReasonUserIsSubscribed,
} from "./lib/PaywallSkippedReason"
export {
  type AppStoreProductIdentifier,
  type CustomStoreProductIdentifier,
  type PaddleProductIdentifier,
  Product,
  ProductStore,
  type StripeProductIdentifier,
} from "./lib/Product"
export { PurchaseController } from "./lib/PurchaseController"
export {
  PurchaseResult,
  PurchaseResultCancelled,
  PurchaseResultFailed,
  PurchaseResultPending,
  PurchaseResultPurchased,
} from "./lib/PurchaseResult"
export * from "./lib/RedemptionResults"
export { RestorationResult } from "./lib/RestorationResult"
export { RestoreType } from "./lib/RestoreType"
export { StoreProduct } from "./lib/StoreProduct"
export { StoreTransaction } from "./lib/StoreTransaction"
export { SubscriptionStatus } from "./lib/SubscriptionStatus"
export { SuperwallDelegate } from "./lib/SuperwallDelegate"
export { EventType, SuperwallEventInfo } from "./lib/SuperwallEventInfo"
export {
  type AdConsent,
  AdConsentStatus,
  type CustomNetworkEnvironment,
  type DeviceTier,
  EventTrackingBehavior,
  NetworkEnvironment,
  type PartialSuperwallOptions,
  SuperwallOptions,
  TestModeBehavior,
} from "./lib/SuperwallOptions"
export { Survey } from "./lib/Survey"
export { TriggerResult } from "./lib/TriggerResult"

interface UserAttributes {
  [key: string]: any | null
}

export default class Superwall {
  static purchaseController?: PurchaseController
  private static delegate?: SuperwallDelegate
  private static onBackPressedCallback?: (paywallInfo: PaywallInfo) => boolean
  private static _superwall = new Superwall()

  private static configEmitter = new EventEmitter<{
    configured: (isConfigured: boolean) => void
  }>()
  private static didConfigure = false
  private presentationHandlers: Map<string, PaywallPresentationHandler> = new Map()
  subscriptionStatusEmitter = new EventEmitter<{
    change: (status: SubscriptionStatus) => void
  }>()
  /**
   * Emits `change` when the native SDK's configuration status changes, and once with the
   * current status when {@link Superwall.configure} is called. See
   * {@link addConfigurationStatusListener}.
   */
  configurationStatusEmitter = new EventEmitter<{
    change: (status: ConfigurationStatus) => void
  }>()

  private static setDidConfigure(didConfigure: boolean) {
    Superwall.didConfigure = didConfigure
    // Emit an event when the bridged state is true
    if (didConfigure) {
      Superwall.configEmitter.emit("configured", didConfigure)
    }
  }

  private async awaitConfig(): Promise<void> {
    if (Superwall.didConfigure) {
      return
    }

    await new Promise<void>((resolve) => {
      Superwall.configEmitter.addListener("configured", () => {
        resolve()
      })
    })
  }

  private constructor() {
    SuperwallExpoModule.addListener("onPurchase", async (data) => {
      if (data.platform === "ios") {
        const purchaseResult = await Superwall.purchaseController?.purchaseFromAppStore(
          data.productId,
          data.store as ProductStore | undefined,
          data.customTransactionId,
        )
        if (purchaseResult == null) {
          return
        }
        await SuperwallExpoModule.didPurchase(purchaseResult.toJSON())
        return
      }

      if (data.platform === "android") {
        const purchaseResult = await Superwall.purchaseController?.purchaseFromGooglePlay(
          data.productId,
          data.basePlanId,
          data.offerId,
          data.replacement,
          data.store as ProductStore | undefined,
          data.customTransactionId,
        )
        if (purchaseResult == null) {
          return
        }
        await SuperwallExpoModule.didPurchase(purchaseResult.toJSON())
      }
    })

    SuperwallExpoModule.addListener("onPurchaseRestore", async () => {
      const restorationResult = await Superwall.purchaseController?.restorePurchases()
      if (restorationResult == null) {
        return
      }
      await SuperwallExpoModule.didRestore(restorationResult.toJson())
    })

    SuperwallExpoModule.addListener("onPaywallPresent", (data) => {
      const handler = this.presentationHandlers.get(data.handlerId)
      if (!handler || !handler.onPresentHandler) {
        return
      }

      const paywallInfo = PaywallInfo.fromJson(data.paywallInfoJson)
      handler.onPresentHandler(paywallInfo)
    })
    SuperwallExpoModule.addListener("onPaywallDismiss", (data) => {
      const handler = this.presentationHandlers.get(data.handlerId)

      if (!handler || !handler.onDismissHandler) {
        return
      }

      const info = PaywallInfo.fromJson(data.paywallInfoJson)
      const result = paywallResultFromJson(data.result)
      handler.onDismissHandler(info, result)
    })

    SuperwallExpoModule.addListener("onPaywallWillDismiss", (data) => {
      const handler = this.presentationHandlers.get(data.handlerId)

      if (!handler || !handler.onWillDismissHandler) {
        return
      }

      const info = PaywallInfo.fromJson(data.paywallInfoJson)
      const result = paywallResultFromJson(data.result)
      handler.onWillDismissHandler(info, result)
    })

    SuperwallExpoModule.addListener("onPaywallError", (data) => {
      const handler = this.presentationHandlers.get(data.handlerId)

      if (!handler || !handler.onErrorHandler) {
        return
      }

      handler.onErrorHandler(data.errorString)
    })

    SuperwallExpoModule.addListener("onPaywallSkip", (data) => {
      const handler = this.presentationHandlers.get(data.handlerId)

      if (!handler || !handler.onSkipHandler) {
        return
      }

      const skippedReason = PaywallSkippedReason.fromJson(data.skippedReason)
      handler.onSkipHandler(skippedReason)
    })

    SuperwallExpoModule.addListener("onCustomCallback", (data) => {
      const handler = this.presentationHandlers.get(data.handlerId)

      // Only respond if this handlerId belongs to the compat layer.
      // If not, another listener (e.g. hooks SDK) will handle it.
      if (!handler) return

      if (!handler.onCustomCallbackHandler) {
        SuperwallExpoModule.didHandleCustomCallback(data.callbackId, "failure", undefined)
        return
      }

      Promise.resolve(
        handler.onCustomCallbackHandler({ name: data.name, variables: data.variables }),
      ).then(
        (result) => {
          SuperwallExpoModule.didHandleCustomCallback(data.callbackId, result.status, result.data)
        },
        () => {
          SuperwallExpoModule.didHandleCustomCallback(data.callbackId, "failure", undefined)
        },
      )
    })

    // MARK: - SuperwallDelegate Listeners
    SuperwallExpoModule.addListener("subscriptionStatusDidChange", async (data) => {
      Superwall.delegate?.subscriptionStatusDidChange?.(data.from, data.to)
    })

    SuperwallExpoModule.addListener("customerInfoDidChange", async (data) => {
      Superwall.delegate?.customerInfoDidChange?.(
        CustomerInfo.fromJson(data.from),
        CustomerInfo.fromJson(data.to),
      )
    })

    SuperwallExpoModule.addListener("configurationStatusDidChange", async (data) => {
      const status = ConfigurationStatus.fromString(data.status)
      this.configurationStatusEmitter.emit("change", status)
    })

    SuperwallExpoModule.addListener("handleSuperwallEvent", async (data) => {
      const eventInfo = SuperwallEventInfo.fromJson(data.eventInfo)
      Superwall.delegate?.handleSuperwallEvent?.(eventInfo)
    })

    SuperwallExpoModule.addListener("handleCustomPaywallAction", async (data) => {
      const name = data.name
      Superwall.delegate?.handleCustomPaywallAction?.(name)
    })

    SuperwallExpoModule.addListener("willDismissPaywall", async (data) => {
      const info = PaywallInfo.fromJson(data.info)
      Superwall.delegate?.willDismissPaywall?.(info)
    })

    SuperwallExpoModule.addListener("willPresentPaywall", async (data) => {
      const info = PaywallInfo.fromJson(data.info)
      Superwall.delegate?.willPresentPaywall?.(info)
    })

    SuperwallExpoModule.addListener("didDismissPaywall", async (data) => {
      const info = PaywallInfo.fromJson(data.info)
      Superwall.delegate?.didDismissPaywall?.(info)
    })

    SuperwallExpoModule.addListener("didPresentPaywall", async (data) => {
      const info = PaywallInfo.fromJson(data.info)
      Superwall.delegate?.didPresentPaywall?.(info)
    })

    SuperwallExpoModule.addListener("handleLog", async (data) => {
      Superwall.delegate?.handleLog?.(
        data.level,
        data.scope,
        data.message || undefined,
        data.info,
        data.error,
      )
    })

    SuperwallExpoModule.addListener("paywallWillOpenDeepLink", async (data) => {
      const url = new URL(data.url)
      Superwall.delegate?.paywallWillOpenDeepLink?.(url)
    })

    SuperwallExpoModule.addListener("paywallWillOpenURL", async (data) => {
      const url = new URL(data.url)
      Superwall.delegate?.paywallWillOpenURL?.(url)
    })

    SuperwallExpoModule.addListener("willRedeemLink", async () => {
      Superwall.delegate?.willRedeemLink?.()
    })

    SuperwallExpoModule.addListener("didRedeemLink", async (data) => {
      const result = RedemptionResults.fromJson(data)
      Superwall.delegate?.didRedeemLink?.(result)
    })

    SuperwallExpoModule.addListener("userAttributesDidChange", async (data) => {
      Superwall.delegate?.userAttributesDidChange?.(data.newAttributes)
    })

    SuperwallExpoModule.addListener("handleSuperwallDeepLink", async (data) => {
      Superwall.delegate?.handleSuperwallDeepLink?.(
        new URL(data.fullURL),
        data.pathComponents,
        data.queryParameters,
      )
    })

    SuperwallExpoModule.addListener("subscriptionStatusDidChange", async (data) => {
      this.subscriptionStatusEmitter.emit("change", data.to)
    })

    SuperwallExpoModule.addListener("onBackPressed", ({ paywallInfo }) => {
      const info = PaywallInfo.fromJson(paywallInfo)
      const shouldConsume = Superwall.onBackPressedCallback?.(info) ?? false
      SuperwallExpoModule.didHandleBackPressed(shouldConsume)
    })
  }

  /**
   * Returns the configured shared instance of `Superwall`.
   *
   * **Warning:** You must call {@link Superwall.configure} to initialize `Superwall`
   * before accessing this shared instance.
   *
   * @returns {Superwall} The shared `Superwall` instance.
   */
  static get shared(): Superwall {
    return Superwall._superwall
  }

  /**
   * Configures a shared instance of `Superwall` for use throughout your app.
   *
   * Call this as soon as your app starts to initialize the Superwall SDK.
   * Check out [Configuring the SDK](https://docs.superwall.com/docs/configuring-the-sdk) for information about how to configure the SDK.
   *
   * @param {object} config - Configuration object.
   * @param {string} config.apiKey - Your lib API Key that you can get from the Superwall dashboard settings.
   *   If you don't have an account, you can [sign up for free](https://superwall.com/sign-up).
   * @param {PartialSuperwallOptions} [config.options] - An optional partial configuration object which allows you to customize
   *   the appearance and behavior of the paywall. You can provide only the options you want to override from the defaults.
   * @param {PurchaseController} [config.purchaseController] - An optional object that conforms to `PurchaseController`.
   *   Implement this if you'd like to handle all subscription-related logic yourself. You'll need to also set the `subscriptionStatus`
   *   every time the user's entitlements change. You can read more about that in [Purchases and Subscription Status](https://docs.superwall.com/docs/advanced-configuration).
   *   If omitted, Superwall will handle all subscription-related logic itself.
   * @param {() => void} [config.completion] - An optional completion handler that lets you know when Superwall has finished configuring.
   *
   * @returns {Promise<Superwall>} The configured `Superwall` instance.
   */
  static async configure({
    apiKey,
    options,
    purchaseController,
    completion,
  }: {
    apiKey: string
    options?: PartialSuperwallOptions
    purchaseController?: PurchaseController
    completion?: () => void
  }): Promise<Superwall> {
    Superwall.purchaseController = purchaseController

    // Ensure options is always a SuperwallOptions instance with defaults
    const superwallOptions =
      options instanceof SuperwallOptions ? options : new SuperwallOptions(options)

    // Store the onBackPressed callback if provided
    if (superwallOptions.paywalls.onBackPressed) {
      Superwall.onBackPressedCallback = superwallOptions.paywalls.onBackPressed
    }

    // Resolved here rather than in `toJson`, since resolving a bundled asset is asynchronous.
    const localResources = await resolveLocalResources(superwallOptions.localResources)

    await SuperwallExpoModule.configure(
      apiKey,
      { ...superwallOptions.toJson(), ...(localResources ? { localResources } : {}) },
      !!purchaseController,
      `${version}compat`,
    )

    completion?.()

    Superwall.setDidConfigure(true)

    return Superwall._superwall
  }

  /**
   * Creates an account with Superwall by linking the provided `userId` to Superwall's automatically generated alias.
   *
   * Call this function as soon as you have a valid `userId`.
   *
   * @param {Object} config - The identification configuration object.
   * @param {string} config.userId - Your user's unique identifier as defined by your backend system.
   * @param {IdentityOptions} [config.options] - An optional {@link IdentityOptions} object. You can set the
   *   {@link IdentityOptions.restorePaywallAssignments} property to `true` to instruct the SDK to wait to restore paywall assignments
   *   from the server before presenting any paywalls. This option should be used only in advanced cases
   *   (e.g., when users frequently switch accounts or reinstall the app).
   *
   * @returns {Promise<void>} A promise that resolves once the identification process is complete.
   */
  async identify({
    userId,
    options,
  }: {
    userId: string
    options?: IdentityOptions
  }): Promise<void> {
    await this.awaitConfig()
    const serializedOptions = options ? options.toJson() : new IdentityOptions().toJson()
    await SuperwallExpoModule.identify(userId, serializedOptions)
  }

  /**
   * Resets the `userId`, on-device paywall assignments, and data stored by Superwall.
   *
   * @returns {Promise<void>} A promise that resolves once reset is complete.
   */
  async reset(): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.reset()
  }

  /**
   * Handles a deep link.
   *
   * @param {string} url - The deep link to handle.
   * @returns {Promise<Boolean>} A promise that resolves to a boolean indicating whether the deep link was handled.
   */
  async handleDeepLink(url: string): Promise<boolean> {
    await this.awaitConfig()
    return await SuperwallExpoModule.handleDeepLink(url)
  }

  /**
   * Registers a placement to access a feature.
   *
   * When the placement is added to a campaign on the [Superwall Dashboard](https://superwall.com/dashboard),
   * it can trigger a paywall if the following conditions are met:
   * - The provided placement is included in a campaign on the Superwall Dashboard.
   * - The user matches an audience filter defined in the campaign.
   * - The user does not have an active subscription.
   *
   * Before using this method, ensure you have created a campaign and added the placement on the
   * [Superwall Dashboard](https://superwall.com/dashboard).
   *
   * The displayed paywall is determined by the audience filters set in the campaign.
   * Once a user is assigned a paywall within an audience, that paywall will continue to be shown unless
   * you remove it from the audience or reset the paywall assignments.
   *
   * @param {string} [params.placement] - The name of the placement to register.
   * @param {Map<string, any> | Record<string, any>} [params.params] - Optional parameters to pass with your placement.
   *   These parameters can be referenced within the audience filters of your campaign. Keys beginning with `$`
   *   are reserved for Superwall and will be omitted. Values can be any JSON-encodable value, URL, or Date.
   *   Arrays and dictionaries are not supported and will be dropped.
   * @param {PaywallPresentationHandler} [params.handler] - An optional handler that receives status updates
   *   about the paywall presentation.
   * @param {() => void} [params.feature] - An optional callback that will be executed after registration completes.
   *   If provided, this callback will be executed after the registration process completes successfully.
   *   If not provided, you can chain a `.then()` block to the returned promise to execute your feature logic.
   *
   * @returns {Promise<void>} if [feature] is provided this promise resolves when register is executed, otherwise a promise that resolves when register completes successfully after which you can chain a `.then()` block to execute your feature logic.
   *
   * @remarks
   * This behavior is remotely configurable via the [Superwall Dashboard](https://superwall.com/dashboard):
   *
   * - For _Non Gated_ paywalls, the feature block is executed when the paywall is dismissed or if the user is already paying.
   * - For _Gated_ paywalls, the feature block is executed only if the user is already paying or if they begin paying.
   * - If no paywall is configured, the feature block is executed immediately.
   * - If no feature block is provided, the returned promise will resolve when registration completes.
   * - If a feature block is provided, the returned promise will always resolve after the feature block is executed.
   * Note: The feature block will not be executed if an error occurs during registration. Such errors can be detected via the
   * `handler`.
   *
   * @example
   * // Using the feature callback:
   * Superwall.register({
   *   placement: "somePlacement",
   *   feature: () => {
   *     console.log("Feature logic executed after registration");
   *   }
   * });
   *
   * // Alternatively, chaining feature logic after registration:
   * Superwall.register({ placement: "somePlacement" })
   *   .then(() => {
   *     // Execute your feature logic here after registration.
   *     console.log("Placement registered, now executing feature logic.");
   *   })
   */
  async register(params: {
    placement: string
    params?: Map<string, any> | Record<string, any>
    handler?: PaywallPresentationHandler
    feature?: () => void
  }): Promise<void> {
    await this.awaitConfig()
    let handlerId: string | null = null

    if (params.handler) {
      const uuid = (+new Date() * Math.random()).toString(36)
      this.presentationHandlers.set(uuid, params.handler)
      handlerId = uuid
    }

    let paramsObject = {}
    if (params.params) {
      paramsObject =
        params.params instanceof Map ? Object.fromEntries(params.params) : params.params
    }

    if (params.feature) {
      return await SuperwallExpoModule.registerPlacement(
        params.placement,
        paramsObject,
        handlerId,
      ).then(() => {
        params.feature!() //TODO: This is wrong, the feature should be executed only if the native SDK calls the feature block
        // not after awaiting the promise
      })
    }

    return SuperwallExpoModule.registerPlacement(params.placement, paramsObject, handlerId)
  }

  /**
   * Confirms all experiment assignments and returns them in an array.
   *
   * Note that the assignments may differ when a placement is registered due to changes
   * in user, placement, or device parameters used in audience filters.
   *
   * @returns {Promise<Assignment[]>} A promise that resolves to an array of {@link Assignment} objects.
   */
  async confirmAllAssignments(): Promise<Assignment[]> {
    await this.awaitConfig()
    const assignments = await SuperwallExpoModule.confirmAllAssignments()
    return assignments.map((assignment: any) => Assignment.fromJson(assignment))
  }

  /**
   * Gets all the experiment assignments and returns them in an array.
   *
   * This method tracks the {@link SuperwallEvent.getAssignments} event in the delegate.
   *
   * Note that the assignments may differ when a placement is registered due to changes
   * in user, placement, or device parameters used in audience filters.
   *
   * @returns {Promise<Assignment[]>} A promise that resolves to an array of {@link Assignment} objects.
   */
  async getAssignments(): Promise<Assignment[]> {
    await this.awaitConfig()
    const assignments = await SuperwallExpoModule.getAssignments()
    return assignments.map((assignment: any) => Assignment.fromJson(assignment))
  }

  /**
   * Preemptively gets the result of registering a placement.
   *
   * This helps you determine whether a particular placement will present a paywall in the future.
   * Note that this method does not present a paywall. To present a paywall, use the `register` function.
   *
   * @param {Object} options - Options for obtaining the presentation result.
   * @param {string} options.placement - The name of the placement you want to register.
   * @param {Map<string, any>} [options.params] - Optional parameters to pass with your placement.
   *
   * @returns {Promise<PresentationResult>} A promise that resolves to a {@link PresentationResult} indicating the result of registering the placement.
   */
  async getPresentationResult({
    placement,
    params,
  }: {
    placement: string
    params?: Map<string, any>
  }): Promise<PresentationResult> {
    await this.awaitConfig()
    let paramsObject = {}
    if (params) {
      paramsObject = Object.fromEntries(params)
    }
    const resultJson = await SuperwallExpoModule.getPresentationResult(placement, paramsObject)
    return PresentationResult.fromJson(resultJson)
  }

  /**
   * Retrieves the current configuration status of the Superwall SDK.
   *
   * This function returns a promise that resolves to the current configuration status,
   * indicating whether the SDK has finished configuring. Initially, the status is
   * {@link ConfigurationStatus.PENDING}. Once the configuration completes successfully, it
   * changes to {@link ConfigurationStatus.CONFIGURED}. If the configuration fails, the status
   * will be {@link ConfigurationStatus.FAILED}.
   *
   * @returns {Promise<ConfigurationStatus>} A promise that resolves with the current configuration status.
   */
  async getConfigurationStatus(): Promise<ConfigurationStatus> {
    const configurationStatusString = await SuperwallExpoModule.getConfigurationStatus()
    return ConfigurationStatus.fromString(configurationStatusString)
  }

  /**
   * Calls `listener` whenever the native SDK's configuration status changes, and once with the
   * current status when {@link Superwall.configure} is called. It can be added before
   * configuring.
   *
   * @param listener - Called with the new {@link ConfigurationStatus}.
   * @returns A subscription; call `remove()` to stop listening.
   */
  addConfigurationStatusListener(listener: (status: ConfigurationStatus) => void): {
    remove: () => void
  } {
    this.configurationStatusEmitter.addListener("change", listener)
    return {
      remove: () => this.configurationStatusEmitter.removeListener("change", listener),
    }
  }

  /**
   * Retrieves the entitlements tied to the device.
   *
   * @returns {Promise<EntitlementsInfo>} A promise that resolves to an {@link EntitlementsInfo} object.
   */
  async getEntitlements(): Promise<EntitlementsInfo> {
    await this.awaitConfig()
    // Neither native module includes the subscription status with the entitlements.
    const [entitlementsJson, subscriptionStatusJson] = await Promise.all([
      SuperwallExpoModule.getEntitlements(),
      SuperwallExpoModule.getSubscriptionStatus(),
    ])
    return EntitlementsInfo.fromObject({
      ...entitlementsJson,
      status: subscriptionStatusJson?.status,
    })
  }

  /**
   * Returns the entitlements that the given products unlock.
   *
   * @param {string[]} productIds - The product identifiers.
   * @returns {Promise<Entitlement[]>} A promise that resolves with the entitlements, without duplicates.
   */
  async getEntitlementsByProductIds(productIds: string[]): Promise<Entitlement[]> {
    await this.awaitConfig()
    const entitlements = await SuperwallExpoModule.getEntitlementsByProductIds(productIds)
    return entitlements.map((entitlement: any) => Entitlement.fromJson(entitlement))
  }

  /**
   * Sets the subscription status of the user.
   *
   * When using a PurchaseController, you must call this method to update the user's subscription status.
   * Alternatively, you can implement the {@link SuperwallDelegate.subscriptionStatusDidChange} delegate callback to receive notifications
   * whenever the subscription status changes.
   *
   * @param {SubscriptionStatus} status - The new subscription status.
   *
   * @returns {Promise<void>} A promise that resolves once the subscription status has been updated.
   */
  async setSubscriptionStatus(status: SubscriptionStatus): Promise<void> {
    await this.awaitConfig()
    // The native modules read only each entitlement's `id`. Sending just `id` and `type` keeps
    // the details' unset (`undefined`) fields off the bridge, which Android can't convert.
    const json =
      status.status === "ACTIVE"
        ? {
            status: status.status,
            entitlements: status.entitlements.map(({ id, type }) => ({ id, type })),
          }
        : status
    await SuperwallExpoModule.setSubscriptionStatus(json)
  }

  async getSubscriptionStatus(): Promise<SubscriptionStatus> {
    await this.awaitConfig()
    const subscriptionStatusData = await SuperwallExpoModule.getSubscriptionStatus()
    return SubscriptionStatus.fromJson(subscriptionStatusData)
  }

  /**
   * Retrieves the latest customer purchase and subscription info, including
   * subscription transactions, non-subscription transactions and entitlements.
   *
   * Waits until the SDK has loaded real customer data, so the resolved
   * snapshot is never an unloaded placeholder. Implement
   * {@link SuperwallDelegate.customerInfoDidChange} to be notified of
   * subsequent changes.
   *
   * @returns {Promise<CustomerInfo>} A promise that resolves with a {@link CustomerInfo} snapshot.
   */
  async getCustomerInfo(): Promise<CustomerInfo> {
    await this.awaitConfig()
    const customerInfoJson = await SuperwallExpoModule.getCustomerInfo()
    return CustomerInfo.fromJson(customerInfoJson)
  }
  /**
   * Sets the user interface style, which overrides the system setting.
   *
   * Provide a value of type {@link InterfaceStyle} to explicitly set the interface style.
   * Pass `null` to revert back to the system's default interface style.
   *
   * @param {InterfaceStyle | null} style - The desired interface style, or `null` to use the system setting.
   *
   * @returns {Promise<void>} A promise that resolves once the interface style has been updated.
   */
  async setInterfaceStyle(style: InterfaceStyle | null): Promise<void> {
    await SuperwallExpoModule.setInterfaceStyle(style?.toString())
  }

  /**
   * Sets the delegate that handles Superwall lifecycle events.
   *
   * @param {SuperwallDelegate | undefined} delegate - An object implementing the {@link SuperwallDelegate} interface,
   * or `undefined` to remove the current delegate.
   *
   * @returns {Promise<void>} A promise that resolves once the delegate has been updated.
   */
  async setDelegate(delegate: SuperwallDelegate | undefined): Promise<void> {
    // The delegate lives on the JS side, so it does not need a configured SDK. Setting it before
    // `configure()` is what lets it receive the events the SDK reports while it is configuring.
    Superwall.delegate = delegate
  }

  /**
   * Retrieves the user attributes, set using {@link setUserAttributes}.
   *
   * @returns {Promise<UserAttributes>} A promise that resolves with an object representing the user's attributes.
   */
  async getUserAttributes(): Promise<UserAttributes> {
    await this.awaitConfig()
    const userAttributes: UserAttributes = await SuperwallExpoModule.getUserAttributes()
    return userAttributes
  }

  /**
   * Retrieves the device attributes Superwall uses in audience filters and paywalls.
   *
   * @returns {Promise<Record<string, any>>} A promise that resolves with the device attributes.
   */
  async getDeviceAttributes(): Promise<Record<string, any>> {
    await this.awaitConfig()
    return SuperwallExpoModule.getDeviceAttributes()
  }

  /**
   * Returns the current user's ID: the one passed to {@link identify}, or an anonymous ID.
   *
   * @returns {Promise<string>} A promise that resolves with the user ID.
   */
  async getUserId(): Promise<string> {
    await this.awaitConfig()
    return SuperwallExpoModule.getUserId()
  }

  /**
   * Returns whether the user has been identified with {@link identify}.
   *
   * @returns {Promise<boolean>} A promise that resolves with `true` if the user is logged in.
   */
  async getIsLoggedIn(): Promise<boolean> {
    await this.awaitConfig()
    return SuperwallExpoModule.getIsLoggedIn()
  }

  /**
   * Returns whether a paywall is presented.
   *
   * @returns {Promise<boolean>} A promise that resolves with `true` if a paywall is on screen.
   */
  async getIsPaywallPresented(): Promise<boolean> {
    await this.awaitConfig()
    return SuperwallExpoModule.getIsPaywallPresented()
  }

  /**
   * Returns the info of the paywall on screen, or else the most recently presented one.
   *
   * @returns {Promise<PaywallInfo | null>} A promise that resolves with the paywall info, or `null` if none.
   */
  async getLatestPaywallInfo(): Promise<PaywallInfo | null> {
    await this.awaitConfig()
    const json = await SuperwallExpoModule.getLatestPaywallInfo()
    return json ? PaywallInfo.fromJson(json) : null
  }

  /**
   * Fetches the Superwall configuration again, so changes made on the dashboard show without
   * restarting the app. Intended for development. On Android the promise resolves once the
   * refresh has started, on iOS once it has finished.
   *
   * @returns {Promise<void>} A promise that resolves as described.
   */
  async refreshConfiguration(): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.refreshConfiguration()
  }

  /**
   * Replaces products on every paywall by product name, overriding the
   * {@link PaywallOptions.overrideProductsByName} option.
   *
   * @param overrides - Product identifiers keyed by the product names set in the paywall editor,
   *   such as `{ primary: "com.app.yearly" }`.
   */
  async setOverrideProductsByName(overrides: Record<string, string>): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.setOverrideProductsByName(overrides)
  }

  /**
   * Returns the products that replace paywall products by name.
   *
   * @returns {Promise<Record<string, string>>} The product identifiers keyed by product name.
   */
  async getOverrideProductsByName(): Promise<Record<string, string>> {
    await this.awaitConfig()
    return SuperwallExpoModule.getOverrideProductsByName()
  }

  /**
   * Cancels the local notifications Superwall has scheduled, such as free trial reminders.
   */
  async cancelAllScheduledNotifications(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.cancelAllScheduledNotifications()
  }

  /**
   * Gives Superwall the device's push token, so it can send push notifications to this device.
   * Call it on launch and whenever the token changes; an unchanged token isn't sent again.
   *
   * - Android: pass the Firebase Cloud Messaging registration token.
   * - iOS: pass the APNs device token as a hex string, such as the `data` of expo-notifications'
   *   `getDevicePushTokenAsync()` (not an Expo push token). The promise rejects if it isn't hex.
   *
   * The SDK doesn't ask for notification permission or register for remote notifications itself.
   *
   * @param token - The FCM registration token on Android, or the hex APNs device token on iOS.
   */
  async setPushToken(token: string): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.setPushToken(token)
  }

  /**
   * Stops Superwall sending push notifications to this device, until
   * {@link optInToNotifications} is called. Remembered across launches, {@link reset} and
   * {@link identify}. Doesn't change the system's notification permission.
   */
  async optOutOfNotifications(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.optOutOfNotifications()
  }

  /**
   * Lets Superwall send push notifications to this device again after
   * {@link optOutOfNotifications}. Devices are opted in by default.
   */
  async optInToNotifications(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.optInToNotifications()
  }

  /**
   * Android only. Tells Superwall the user opened a notification, so it can measure the
   * notifications it sends. Pass the data of a notification the user tapped; never call it when
   * a message is merely delivered. Notifications Superwall didn't send are ignored. Does nothing
   * on iOS, where SuperwallKit only counts opens it receives as a native `UNNotificationResponse`.
   *
   * @param data - The notification's data.
   */
  async handleNotificationOpen(data: Record<string, string>): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.handleNotificationOpen(data)
  }

  /**
   * Preloads all paywalls that the user may see based on campaigns and placements in your Superwall dashboard.
   *
   * To use this, first set `PaywallOptions.shouldPreload` to `false` when configuring the SDK.
   * Then call this function when you want preloading to begin.
   *
   * Note: This method will not reload any paywalls that have already been preloaded via {@link preloadPaywalls}.
   *
   * @returns {Promise<void>} A promise that resolves once the preloading process has been initiated.
   */
  async preloadAllPaywalls(): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.preloadAllPaywalls()
  }

  /**
   * Preloads paywalls for specific placements.
   *
   * To use this method, first ensure that {@link PaywallOptions.shouldPreload} is set to `false` when configuring the SDK.
   * Then call this function when you want to initiate preloading for selected placements.
   *
   * Note: This will not reload any paywalls you've already preloaded.
   *
   * @param {Set<string>} placementNames - A set of placement names whose paywalls you want to preload.
   *
   * @returns {Promise<void>} A promise that resolves once the preloading process has been initiated.
   */
  async preloadPaywalls(placementNames: Set<string>): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.preloadPaywalls(Array.from(placementNames))
  }

  /**
   * iOS only. Unloads the paywalls for specific placements, freeing the memory they use. Does
   * nothing on Android.
   *
   * Use this for paywalls you preloaded with {@link preloadPaywalls} that the user no longer
   * needs. An unloaded paywall loads again the next time it's preloaded or presented. Preloading
   * and unloading happen in the order you call them. A paywall is unloaded even if another
   * placement also shows it, so to swap one set of paywalls for another, unload the old
   * placements and then preload the new ones. A paywall on screen stays loaded.
   *
   * Note: While {@link PaywallOptions.shouldPreload} is `true`, the SDK loads them again the next
   * time it preloads by itself, such as when the config refreshes or after {@link reset}.
   *
   * @param {Set<string>} placementNames - A set of placement names whose paywalls you want to unload.
   *
   * @returns {Promise<void>} A promise that resolves once the native SDK has been told.
   */
  async unloadPaywalls(placementNames: Set<string>): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.unloadPaywalls(Array.from(placementNames))
  }

  /**
   * iOS only. Unloads all paywalls, freeing the memory they use. Does nothing on Android.
   *
   * An unloaded paywall loads again the next time it's preloaded or presented. A paywall on
   * screen stays loaded.
   *
   * Note: While {@link PaywallOptions.shouldPreload} is `true`, the SDK loads them again the next
   * time it preloads by itself, such as when the config refreshes or after {@link reset}.
   *
   * @returns {Promise<void>} A promise that resolves once the native SDK has been told.
   */
  async unloadAllPaywalls(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.unloadAllPaywalls()
  }

  /**
   * Sets user attributes for use in paywalls and on the Superwall dashboard.
   *
   * If an attribute already exists, its value will be overwritten while other attributes remain unchanged.
   * This is useful for analytics and campaign audience filters you may define in the Superwall Dashboard.
   *
   * **Note:** These attributes should not be used as a source of truth for sensitive information.
   *
   * For example, after retrieving your user's data:
   *
   * ```ts
   * const attributes: UserAttributes = {
   *   name: user.name,
   *   apnsToken: user.apnsTokenString,
   *   email: user.email,
   *   username: user.username,
   *   profilePic: user.profilePicUrl,
   * }
   * await Superwall.setUserAttributes(attributes)
   * ```
   *
   * See [Setting User Attributes](https://docs.superwall.com/docs/setting-user-properties) for more information.
   *
   * @param {UserAttributes} userAttributes - An object containing custom attributes to store for the user.
   *   Values can be any JSON-encodable value, URLs, or Dates. Keys beginning with `$` are reserved for Superwall and will be dropped.
   *   Arrays and dictionaries as values are not supported and will be omitted.
   *
   * @returns {Promise<void>} A promise that resolves once the user attributes have been updated.
   */
  async setUserAttributes(userAttributes: UserAttributes): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.setUserAttributes(filterUndefined(userAttributes))
  }

  /**
   * Programmatically restores purchases.
   *
   * Use this to trigger a restore from outside a paywall context,
   * e.g. from a "Restore Purchases" button in app settings.
   *
   * @returns {Promise<RestorationResultResponse>} A promise that resolves with the restoration result.
   */
  async restorePurchases(): Promise<RestorationResultResponse> {
    await this.awaitConfig()
    return await SuperwallExpoModule.restorePurchases()
  }

  /**
   * Initiates a purchase for a given product identifier.
   *
   * **Note:** When using a custom `PurchaseController`, calling this method triggers
   * a double round-trip between JS and native (JS → native → JS → native). The native
   * SDK calls the purchase controller's `purchaseFromAppStore` or `purchaseFromGooglePlay`
   * method, which must then call `didPurchase()` back to the native module. This is an
   * inherent limitation of the bridge architecture and cannot be bypassed without
   * significant complexity.
   *
   * Waits for {@link Superwall.configure} to finish before calling the native SDK.
   *
   * @param product - The product identifier, or a product: one returned by
   * {@link Superwall.products} or a {@link StoreProduct}. On Android a product object is
   * purchased with its own base plan and offer (its `fullIdentifier`); an identifier can also
   * be a full one, `productId:basePlanId:offerId`.
   * @returns {Promise<PurchaseResultResponse>} A promise that resolves with the purchase result.
   * If the product can't be found or the purchase fails, it resolves with a `failed` result
   * containing the native error message rather than rejecting.
   */
  static async purchase(
    product: string | ProductResponse | StoreProduct,
  ): Promise<PurchaseResultResponse> {
    await Superwall._superwall.awaitConfig()
    return SuperwallExpoModule.purchase(productIdentifierForPurchase(product))
  }

  /**
   * Fetches product details for an array of product identifiers.
   *
   * @param {string[]} productIds - An array of product identifiers.
   * @returns {Promise<ProductResponse[]>} A promise that resolves with an array of product objects,
   * in the order requested. Identifiers the store doesn't recognize are omitted.
   * Waits for {@link Superwall.configure} to finish before calling the native SDK.
   */
  static async products(productIds: string[]): Promise<ProductResponse[]> {
    await Superwall._superwall.awaitConfig()
    return SuperwallExpoModule.products(productIds)
  }

  /**
   * Dismisses the presented paywall, if one exists.
   *
   * @returns {Promise<void>} A promise that resolves once the paywall has been dismissed,
   * or immediately if no paywall was active.
   */
  async dismiss(): Promise<void> {
    await SuperwallExpoModule.dismiss()
  }

  /**
   * Shows or hides the loading spinner on the presented paywall.
   *
   * Useful when a custom paywall action starts asynchronous work and you want the paywall
   * to look busy until it finishes. Does nothing if no paywall is currently presented.
   *
   * @param isHidden - `false` to show the spinner, `true` to hide it again.
   * @returns {Promise<void>} A promise that resolves once the native SDK has been told.
   */
  async togglePaywallSpinner(isHidden: boolean): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.togglePaywallSpinner(isHidden)
  }

  async setLogLevel(level: LogLevel): Promise<void> {
    await SuperwallExpoModule.setLogLevel(level.toString())
  }

  async setEventTrackingBehavior(behavior: EventTrackingBehavior): Promise<void> {
    await SuperwallExpoModule.setEventTrackingBehavior(behavior.toString())
  }

  /**
   * Returns which events Superwall tracks.
   *
   * @returns {Promise<EventTrackingBehavior>} The current event tracking behavior.
   */
  async getEventTrackingBehavior(): Promise<EventTrackingBehavior> {
    await this.awaitConfig()
    return (await SuperwallExpoModule.getEventTrackingBehavior()) as EventTrackingBehavior
  }

  /**
   * Returns the SDK's log level.
   *
   * @returns {Promise<LogLevel>} The current log level.
   */
  async getLogLevel(): Promise<LogLevel> {
    await this.awaitConfig()
    return LogLevel.fromJson(await SuperwallExpoModule.getLogLevel())
  }

  /**
   * Returns the locale identifier set with {@link setLocaleIdentifier} or the `localeIdentifier` option.
   *
   * @returns {Promise<string | null>} The locale identifier, or `null` for the device locale.
   */
  async getLocaleIdentifier(): Promise<string | null> {
    await this.awaitConfig()
    return (await SuperwallExpoModule.getLocaleIdentifier()) ?? null
  }

  /**
   * Returns the ad consent Superwall passes on with the conversions it uploads. If it was never
   * set, both purposes are granted.
   *
   * @returns {Promise<Required<AdConsent>>} The current ad consent.
   */
  async getAdConsent(): Promise<Required<AdConsent>> {
    await this.awaitConfig()
    return (await SuperwallExpoModule.getAdConsent()) as Required<AdConsent>
  }

  /**
   * Sets the user's ad consent at runtime, which Superwall passes on with the
   * conversions it uploads to Google Ads and Meta. Overrides the `adConsent` option and any
   * TCF consent banner's stored answer. Supported on iOS and, since 1.8.0, Android.
   *
   * @param consent - The consent for each purpose. A purpose left out is granted.
   */
  async setAdConsent(consent: AdConsent): Promise<void> {
    await this.awaitConfig()
    if (typeof SuperwallExpoModule.setAdConsent !== "function") return
    SuperwallExpoModule.setAdConsent(filterUndefined({ ...consent }) as Record<string, string>)
  }

  /**
   * Sets the locale identifier for the Superwall SDK.
   * This determines the language used when presenting paywalls.
   * Can be changed at runtime without needing to reconfigure.
   *
   * @param localeIdentifier - The locale identifier (e.g., "en_US", "es_ES"), or `null` to reset to the device locale.
   */
  async setLocaleIdentifier(localeIdentifier: string | null): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.setLocaleIdentifier(localeIdentifier)
  }

  /**
   * Sets attributes for third-party integrations.
   * @param attributes - Object mapping IntegrationAttribute string values to their IDs
   */
  async setIntegrationAttributes(attributes: IntegrationAttributes): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.setIntegrationAttributes(attributes)
  }

  /**
   * Sets a single attribute for a third-party integration, leaving the others as they are.
   * @param attribute - The integration attribute.
   * @param value - The ID, or `null` to remove the attribute.
   */
  async setIntegrationAttribute(
    attribute: IntegrationAttribute,
    value: string | null,
  ): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.setIntegrationAttribute(attribute, value)
  }

  /**
   * Gets the currently set integration attributes.
   * @returns Object mapping IntegrationAttribute string values to their IDs
   */
  async getIntegrationAttributes(): Promise<Record<string, string>> {
    await this.awaitConfig()
    return SuperwallExpoModule.getIntegrationAttributes()
  }

  /**
   * Consumes a Google Play purchase token so the item can be purchased again.
   * On iOS this is a no-op that resolves with the given token.
   * @param purchaseToken - The Google Play purchase token to consume.
   * @returns The consumed purchase token on success.
   */
  async consume(purchaseToken: string): Promise<string> {
    await this.awaitConfig()
    return SuperwallExpoModule.consume(purchaseToken)
  }

  /**
   * Android only. Returns the one-time (in-app) products the user currently owns in the
   * `PURCHASED` state, as reported by Google Play Billing.
   *
   * Use this to find consumables that still need to be granted, then call {@link consume}
   * with each `purchaseToken` once the benefit has been granted. Rejects on iOS.
   *
   * @returns {Promise<OwnedInAppPurchase[]>} The owned, purchased one-time products.
   */
  async queryInAppPurchases(): Promise<OwnedInAppPurchase[]> {
    await this.awaitConfig()
    return SuperwallExpoModule.queryInAppPurchases()
  }

  /**
   * Presents the Customer Center, a self-service screen where users can view and restore their
   * purchases, manage, cancel or change a subscription, request a refund, manage a web
   * subscription and contact support.
   *
   * Only one Customer Center can be presented at a time; calling this while one is presented
   * does nothing and resolves straight away. It also resolves straight away if the Customer
   * Center couldn't be presented, for example on iOS when there's no view controller to
   * present it from.
   *
   * @param options - Optional per-presentation configuration and callbacks.
   * @returns {Promise<void>} A promise that resolves once the Customer Center is dismissed.
   */
  async presentCustomerCenter(options?: PresentCustomerCenterOptions): Promise<void> {
    await this.awaitConfig()
    await presentCustomerCenter(options)
  }

  /**
   * Dismisses the Customer Center presented with {@link presentCustomerCenter}.
   * Does nothing if none is presented.
   *
   * @returns {Promise<void>} A promise that resolves once the Customer Center has been dismissed.
   */
  async dismissCustomerCenter(): Promise<void> {
    await this.awaitConfig()
    await dismissCustomerCenter()
  }

  /**
   * Fetches the user's latest entitlements from Superwall and returns the updated customer
   * info. Call it once your server has reported a purchase Superwall can't see on the device,
   * such as a custom product's.
   *
   * iOS only. The Android SDK can't force a refresh, so there this resolves with the customer
   * info it already has, like {@link getCustomerInfo}.
   *
   * @returns {Promise<CustomerInfo>} A promise that resolves with a {@link CustomerInfo} snapshot.
   */
  async refreshCustomerInfo(): Promise<CustomerInfo> {
    await this.awaitConfig()
    return CustomerInfo.fromJson(await SuperwallExpoModule.refreshCustomerInfo())
  }

  /**
   * iOS only. Removes all of your app's pending local notifications except the ones Superwall
   * scheduled. Does nothing on Android.
   */
  async removeAllPendingNonSuperwallNotificationRequests(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.removeAllPendingNonSuperwallNotificationRequests()
  }

  /**
   * iOS only. Removes the notifications Superwall delivered from Notification Center. Doesn't
   * affect notifications that are scheduled but not yet delivered. Does nothing on Android.
   */
  async removeAllDeliveredSuperwallNotifications(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.removeAllDeliveredSuperwallNotifications()
  }

  /**
   * iOS only. Removes all of your app's delivered notifications from Notification Center except
   * Superwall's. Does nothing on Android.
   */
  async removeAllDeliveredNonSuperwallNotifications(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.removeAllDeliveredNonSuperwallNotifications()
  }

  /**
   * iOS only. Returns the entitlements granted with {@link setGrantedEntitlements}. Always an
   * empty array on Android.
   *
   * @returns {Promise<Entitlement[]>} The granted entitlements.
   */
  async getGrantedEntitlements(): Promise<Entitlement[]> {
    await this.awaitConfig()
    const entitlements = await SuperwallExpoModule.getGrantedEntitlements()
    return entitlements.map((entitlement: any) => Entitlement.fromJson(entitlement))
  }

  /**
   * iOS only. Grants entitlements that your own backend gives out and Superwall can't observe,
   * such as a promotional grant. The SDK merges them into the subscription status alongside
   * device and web entitlements. Don't use it if you set the full subscription status yourself
   * with a {@link PurchaseController}.
   *
   * Each call replaces the previous set; pass an empty array to revoke them. They persist
   * across app launches, {@link reset} and {@link identify}, so set them again after either if
   * the new user shouldn't inherit them. Does nothing on Android.
   *
   * @param entitlements - The entitlements to grant, or their identifiers.
   */
  async setGrantedEntitlements(entitlements: (string | { id: string })[]): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.setGrantedEntitlements(
      entitlements.map((entitlement) => ({
        id: typeof entitlement === "string" ? entitlement : entitlement.id,
      })),
    )
  }

  /**
   * Android only. Shows an alert over the presented paywall. Does nothing on iOS.
   *
   * @param options - The alert's title, message and button titles.
   * @returns {Promise<boolean>} `true` if the user tapped the action button, and `false` if
   * they closed the alert or there was no paywall to show it over (always the case on iOS).
   */
  async showAlert(options: ShowAlertOptions = {}): Promise<boolean> {
    await this.awaitConfig()
    return SuperwallExpoModule.showAlert(
      options.title ?? null,
      options.message ?? null,
      options.actionTitle ?? null,
      options.closeActionTitle ?? null,
    )
  }

  /**
   * Android only. Opens the web page where the user can restore purchases made on the web.
   * Does nothing on iOS.
   */
  async openRestoreOnWeb(): Promise<void> {
    await this.awaitConfig()
    SuperwallExpoModule.openRestoreOnWeb()
  }

  /**
   * Android only. Returns the account ID Superwall passes to Google Play with purchases: the
   * user ID when `passIdentifiersToPlayStore` is on, and a SHA-256 hash of it otherwise.
   *
   * @returns {Promise<string | null>} The ID, or `null` on iOS.
   */
  async getExternalAccountId(): Promise<string | null> {
    await this.awaitConfig()
    return (await SuperwallExpoModule.getExternalAccountId()) ?? null
  }

  /**
   * Android only. Reports a purchase made outside of Superwall, for observer mode
   * (`shouldObservePurchases`). Report `purchaseWillBegin` before launching the billing flow,
   * then `purchaseResult` with what Play Billing returned, or `purchaseError` if it failed
   * before that. Does nothing on iOS, where the SDK observes StoreKit itself.
   *
   * @param state - The stage of the purchase.
   * @returns {Promise<void>} Resolves once the SDK has been told. Rejects if the product can't
   * be found.
   */
  async observe(state: PurchasingObserverState): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.observe(purchasingObserverStateToJson(state))
  }

  /**
   * Android only. Dismisses the presented paywall with the "for next paywall" close reason,
   * which you use when another paywall is about to be presented: the feature block of a
   * non-gated placement doesn't run. Does nothing on iOS.
   */
  async dismissForNextPaywall(): Promise<void> {
    await this.awaitConfig()
    await SuperwallExpoModule.dismissForNextPaywall()
  }

  /**
   * Android only. Resets the native SDK and clears its instance, so
   * {@link Superwall.configure} can be called again, for example with another API key.
   * Afterwards, calls wait for the next `configure` again. The delegate and purchase controller
   * are kept. Does nothing on iOS, which has no way to tear the SDK down.
   *
   * @returns {Promise<boolean>} `true` if an SDK instance was torn down.
   */
  static async teardown(): Promise<boolean> {
    if (!Superwall.didConfigure) return false
    const didTearDown = await SuperwallExpoModule.teardown()
    if (didTearDown) {
      Superwall.didConfigure = false
    }
    return didTearDown
  }
}
