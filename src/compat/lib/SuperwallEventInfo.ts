import type {
  AttributionMatchInfo,
  CustomerCenterAction,
  CustomerCenterPresentationStyle,
  CustomerCenterRefundStatus,
  CustomerCenterScreenType,
  TransactionError,
} from "../../SuperwallExpoModule.types"
import { CustomerInfo } from "./CustomerInfo"
import type { Entitlement } from "./Entitlement"
import { PaywallInfo } from "./PaywallInfo"
import {
  PaywallPresentationRequestStatus,
  PaywallPresentationRequestStatusReason,
} from "./PaywallPresentationRequestStatus"
import { RestoreType } from "./RestoreType"
import { StoreProduct } from "./StoreProduct"
import { StoreTransaction } from "./StoreTransaction"
import type { SubscriptionStatus } from "./SubscriptionStatus"
import { Survey, SurveyOption } from "./Survey"
import { TriggerResult } from "./TriggerResult"

/**
 * @category Events
 * @since 0.0.15
 * Contains information about a Superwall event.
 */
export class SuperwallEventInfo {
  event: SuperwallEvent
  params?: Record<string, any>

  constructor(event: SuperwallEvent, params?: Record<string, any>) {
    this.event = event
    this.params = params
  }

  static fromJson(json: any): SuperwallEventInfo {
    return new SuperwallEventInfo(SuperwallEvent.fromJson(json.event), json.params)
  }
}

/**
 * @category Enums
 * @since 0.0.15
 * Enum representing the types of Superwall events.
 */
export enum EventType {
  firstSeen = "firstSeen",
  configRefresh = "configRefresh",
  appOpen = "appOpen",
  appLaunch = "appLaunch",
  identityAlias = "identityAlias",
  appInstall = "appInstall",
  sessionStart = "sessionStart",
  deviceAttributes = "deviceAttributes",
  subscriptionStatusDidChange = "subscriptionStatusDidChange",
  appClose = "appClose",
  deepLink = "deepLink",
  triggerFire = "triggerFire",
  paywallOpen = "paywallOpen",
  paywallClose = "paywallClose",
  paywallDecline = "paywallDecline",
  transactionStart = "transactionStart",
  transactionFail = "transactionFail",
  transactionAbandon = "transactionAbandon",
  transactionComplete = "transactionComplete",
  subscriptionStart = "subscriptionStart",
  freeTrialStart = "freeTrialStart",
  transactionRestore = "transactionRestore",
  transactionTimeout = "transactionTimeout",
  userAttributes = "userAttributes",
  nonRecurringProductPurchase = "nonRecurringProductPurchase",
  paywallResponseLoadStart = "paywallResponseLoadStart",
  paywallResponseLoadNotFound = "paywallResponseLoadNotFound",
  paywallResponseLoadFail = "paywallResponseLoadFail",
  paywallResponseLoadComplete = "paywallResponseLoadComplete",
  paywallWebviewLoadStart = "paywallWebviewLoadStart",
  paywallWebviewLoadFail = "paywallWebviewLoadFail",
  paywallWebviewLoadComplete = "paywallWebviewLoadComplete",
  paywallWebviewLoadTimeout = "paywallWebviewLoadTimeout",
  paywallWebviewLoadFallback = "paywallWebviewLoadFallback",
  paywallProductsLoadStart = "paywallProductsLoadStart",
  paywallProductsLoadFail = "paywallProductsLoadFail",
  paywallProductsLoadComplete = "paywallProductsLoadComplete",
  paywallWebviewProcessTerminated = "paywallWebviewProcessTerminated",
  paywallProductsLoadMissingProducts = "paywallProductsLoadMissingProducts",
  paywallPreloadStart = "paywallPreloadStart",
  paywallPreloadComplete = "paywallPreloadComplete",
  paywallProductsLoadRetry = "paywallProductsLoadRetry",
  surveyResponse = "surveyResponse",
  paywallPresentationRequest = "paywallPresentationRequest",
  touchesBegan = "touchesBegan",
  surveyClose = "surveyClose",
  reset = "reset",
  restoreStart = "restoreStart",
  restoreComplete = "restoreComplete",
  restoreFail = "restoreFail",
  configAttributes = "configAttributes",
  customPlacement = "customPlacement",
  errorThrown = "errorThrown",
  confirmAllAssignments = "confirmAllAssignments",
  /** iOS only. The experiment variants are in the event info's `params`. */
  experimentAssignments = "experimentAssignments",
  configFail = "configFail",
  adServicesTokenRequestStart = "adServicesTokenRequestStart",
  adServicesTokenRequestFail = "adServicesTokenRequestFail",
  adServicesTokenRequestComplete = "adServicesTokenRequestComplete",
  shimmerViewStart = "shimmerViewStart",
  shimmerViewComplete = "shimmerViewComplete",
  redemptionStart = "redemptionStart",
  redemptionComplete = "redemptionComplete",
  redemptionFail = "redemptionFail",
  enrichmentStart = "enrichmentStart",
  enrichmentComplete = "enrichmentComplete",
  enrichmentFail = "enrichmentFail",
  integrationAttributes = "integrationAttributes",
  expressionResult = "expressionResult",
  reviewRequested = "reviewRequested",
  reviewGranted = "reviewGranted",
  reviewDenied = "reviewDenied",
  paywallResourceLoadFail = "paywallResourceLoadFail",
  networkDecodingFail = "networkDecodingFail",
  handleLog = "handleLog",
  testModeModalOpen = "testModeModalOpen",
  testModeModalClose = "testModeModalClose",
  stripeCheckoutStart = "stripeCheckoutStart",
  stripeCheckoutSubmit = "stripeCheckoutSubmit",
  stripeCheckoutComplete = "stripeCheckoutComplete",
  stripeCheckoutFail = "stripeCheckoutFail",
  teleportOpen = "teleportOpen",
  teleportReturn = "teleportReturn",
  paywallPageView = "paywallPageView",
  customerCenterOpen = "customerCenterOpen",
  customerCenterClose = "customerCenterClose",
  customerCenterAction = "customerCenterAction",
  customerCenterSurveyResponse = "customerCenterSurveyResponse",
  customerCenterRefundRequest = "customerCenterRefundRequest",
  customerInfoDidChange = "customerInfoDidChange",
  permissionRequested = "permissionRequested",
  permissionGranted = "permissionGranted",
  permissionDenied = "permissionDenied",
  /** Android only. Install attribution was resolved or failed to resolve. */
  attributionMatch = "attributionMatch",
}

/**
 * @category Models
 * Page-specific details for a multi-page paywall page view.
 */
export interface PageViewData {
  pageNodeId: string
  flowPosition: number
  pageName: string
  navigationNodeId: string
  previousPageNodeId?: string
  previousFlowPosition?: number
  /** `"entry"` | `"forward"` | `"back"` | `"auto_transition"` */
  navigationType: string
  timeOnPreviousPageMs?: number
}

/**
 * @category Events
 * @since 0.0.15
 * Represents a Superwall event with its associated data.
 */
export class SuperwallEvent {
  type: EventType | undefined
  placementName?: string
  deviceAttributes?: Record<string, any>
  deepLinkUrl?: string
  result?: TriggerResult
  paywallInfo?: PaywallInfo
  transaction?: StoreTransaction
  product?: StoreProduct
  error?: string
  message?: string
  triggeredEventName?: string
  survey?: Survey
  selectedOption?: SurveyOption
  customResponse?: string
  status?: PaywallPresentationRequestStatus
  reason?: PaywallPresentationRequestStatusReason
  restoreType?: RestoreType
  userAttributes?: Record<string, any>
  audienceFilterParams?: Record<string, any>
  identifiers?: string[]
  paywallCount?: number
  count?: number
  duration?: number
  url?: string
  errorMessage?: string
  userEnrichment?: Record<string, any>
  deviceEnrichment?: Record<string, any>
  pageViewData?: PageViewData
  /** The Customer Center screen shown, for `customerCenterOpen`. */
  customerCenterScreen?: CustomerCenterScreenType
  /** iOS only. How the Customer Center was shown, for `customerCenterOpen`. */
  customerCenterPresentation?: CustomerCenterPresentationStyle
  /** The Customer Center action, for `customerCenterAction` and `customerCenterSurveyResponse`. */
  customerCenterAction?: CustomerCenterAction
  /** The tapped Customer Center path's ID. */
  pathId?: string
  /** The product a Customer Center event applies to, if any. */
  productId?: string
  /** The survey answered, for `customerCenterSurveyResponse`. */
  surveyId?: string
  /** The option chosen, for `customerCenterSurveyResponse`. */
  optionId?: string
  /** The refund request outcome, for `customerCenterRefundRequest`. */
  refundStatus?: CustomerCenterRefundStatus
  /** The permission asked for, for `permissionRequested`, `permissionGranted` and `permissionDenied`. */
  permissionName?: string
  /** The identifier of the paywall that asked for the permission, for the permission events. */
  paywallIdentifier?: string
  /** The result of matching the install to an ad click, for `attributionMatch`. */
  attributionMatchInfo?: AttributionMatchInfo
  /**
   * iOS only. How the transaction completed, for `transactionComplete`, such as
   * `"NON_RECURRING_PRODUCT_PURCHASE"`, `"FREE_TRIAL_START"` or `"SUBSCRIPTION_START"`.
   */
  transactionType?: string
  /** Whether the transaction is pending or failed, with its details, for `transactionFail`. */
  transactionError?: TransactionError
  /** Android only. The customer info before the change, for `customerInfoDidChange`. */
  fromCustomerInfo?: CustomerInfo
  /** Android only. The customer info after the change, for `customerInfoDidChange`. */
  toCustomerInfo?: CustomerInfo

  private constructor(options: {
    type: EventType
    placementName?: string
    deviceAttributes?: Record<string, any>
    deepLinkUrl?: string
    result?: TriggerResult
    paywallInfo?: PaywallInfo
    transaction?: StoreTransaction
    product?: StoreProduct
    error?: string
    message?: string
    triggeredEventName?: string
    survey?: Survey
    selectedOption?: SurveyOption
    customResponse?: string
    status?: PaywallPresentationRequestStatus
    reason?: PaywallPresentationRequestStatusReason
    restoreType?: RestoreType
    userAttributes?: Record<string, any>
    attempt?: number
    name?: string
    params?: Record<string, any>
    token?: string
    from?: { status: SubscriptionStatus; entitlements: Entitlement[] }
    to?: { status: SubscriptionStatus; entitlements: Entitlement[] }
    audienceFilterParams?: Record<string, any>
    identifiers?: string[]
    paywallCount?: number
    count?: number
    duration?: number
    url?: string
    errorMessage?: string
    userEnrichment?: Record<string, any>
    deviceEnrichment?: Record<string, any>
    pageViewData?: PageViewData
    customerCenterScreen?: CustomerCenterScreenType
    customerCenterPresentation?: CustomerCenterPresentationStyle
    customerCenterAction?: CustomerCenterAction
    pathId?: string
    productId?: string
    surveyId?: string
    optionId?: string
    refundStatus?: CustomerCenterRefundStatus
    permissionName?: string
    paywallIdentifier?: string
    attributionMatchInfo?: AttributionMatchInfo
    transactionType?: string
    transactionError?: TransactionError
    fromCustomerInfo?: CustomerInfo
    toCustomerInfo?: CustomerInfo
  }) {
    Object.assign(this, options)
  }

  static fromJson(json: any): SuperwallEvent {
    const eventType = EventType[json.event as keyof typeof EventType]

    // Example for one case, replicate logic for other cases as needed
    switch (eventType) {
      case EventType.configRefresh:
      case EventType.firstSeen:
      case EventType.appOpen:
      case EventType.appLaunch:
      case EventType.identityAlias:
      case EventType.appInstall:
      case EventType.sessionStart:
      case EventType.appClose:
      case EventType.touchesBegan:
      case EventType.surveyClose:
      case EventType.reset:
      case EventType.restoreStart:
      case EventType.restoreComplete:
      case EventType.configAttributes:
      case EventType.configFail:
      case EventType.adServicesTokenRequestStart:
      case EventType.errorThrown:
      case EventType.confirmAllAssignments:
      case EventType.experimentAssignments:
      case EventType.shimmerViewStart:
      case EventType.subscriptionStatusDidChange:
      case EventType.enrichmentFail:
      case EventType.networkDecodingFail:
      case EventType.expressionResult:
      case EventType.testModeModalOpen:
      case EventType.testModeModalClose:
      case EventType.customerCenterClose:
        return new SuperwallEvent({ type: eventType })
      case EventType.customerInfoDidChange:
        return new SuperwallEvent({
          type: eventType,
          fromCustomerInfo: json.from ? CustomerInfo.fromJson(json.from) : undefined,
          toCustomerInfo: json.to ? CustomerInfo.fromJson(json.to) : undefined,
        })
      case EventType.shimmerViewComplete:
        return new SuperwallEvent({
          type: eventType,
          duration: json.duration,
        })
      case EventType.restoreFail:
        return new SuperwallEvent({
          type: eventType,
          message: json.message,
        })
      case EventType.deviceAttributes:
        return new SuperwallEvent({
          type: eventType,
          deviceAttributes: json.attributes,
        })
      case EventType.deepLink:
        return new SuperwallEvent({
          type: eventType,
          deepLinkUrl: json.url,
        })
      case EventType.triggerFire:
        return new SuperwallEvent({
          type: eventType,
          placementName: json.placementName,
          result: TriggerResult.fromJson(json.result),
        })
      case EventType.paywallOpen:
      case EventType.paywallClose:
      case EventType.paywallDecline:
      case EventType.paywallWebviewLoadStart:
      case EventType.paywallWebviewLoadComplete:
      case EventType.paywallWebviewLoadTimeout:
      case EventType.paywallWebviewLoadFallback:
      case EventType.paywallWebviewProcessTerminated:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.paywallProductsLoadMissingProducts:
        return new SuperwallEvent({
          type: eventType,
          triggeredEventName: json.triggeredEventName,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
          identifiers: json.identifiers,
        })
      case EventType.paywallPreloadStart:
      case EventType.paywallPreloadComplete:
        return new SuperwallEvent({
          type: eventType,
          paywallCount: json.paywallCount,
        })
      case EventType.paywallWebviewLoadFail:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
          errorMessage: json.errorMessage,
        })
      case EventType.transactionStart:
      case EventType.transactionAbandon:
      case EventType.subscriptionStart:
      case EventType.freeTrialStart:
      case EventType.nonRecurringProductPurchase:
        return new SuperwallEvent({
          type: eventType,
          product: StoreProduct.fromJson(json.product),
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.transactionFail:
        return new SuperwallEvent({
          type: eventType,
          error: json.error,
          transactionError: json.transactionError,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.transactionComplete:
        return new SuperwallEvent({
          type: eventType,
          transaction: json.transaction ? StoreTransaction.fromJson(json.transaction) : undefined,
          transactionType: json.type,
          product: StoreProduct.fromJson(json.product),
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.transactionRestore:
        return new SuperwallEvent({
          type: eventType,
          restoreType: RestoreType.fromJson(json.restoreType),
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.userAttributes:
        return new SuperwallEvent({
          type: eventType,
          userAttributes: json.attributes,
        })
      case EventType.paywallResponseLoadStart:
      case EventType.paywallResponseLoadNotFound:
      case EventType.paywallResponseLoadFail:
        return new SuperwallEvent({
          type: eventType,
          triggeredEventName: json.triggeredEventName,
        })
      case EventType.paywallResponseLoadComplete:
      case EventType.paywallProductsLoadStart:
      case EventType.paywallProductsLoadComplete:
        return new SuperwallEvent({
          type: eventType,
          triggeredEventName: json.triggeredEventName,
          // Only Android sends it for `paywallProductsLoadComplete`.
          paywallInfo: json.paywallInfo ? PaywallInfo.fromJson(json.paywallInfo) : undefined,
        })
      case EventType.paywallProductsLoadFail:
        return new SuperwallEvent({
          type: eventType,
          triggeredEventName: json.triggeredEventName,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
          errorMessage: json.errorMessage,
        })
      case EventType.paywallProductsLoadRetry:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
          triggeredEventName: json.triggeredEventName,
          attempt: json.attempt,
        })
      case EventType.surveyResponse:
        return new SuperwallEvent({
          type: eventType,
          survey: Survey.fromJson(json.survey),
          selectedOption: SurveyOption.fromJson(json.selectedOption),
          customResponse: json.customResponse,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.paywallPresentationRequest:
        return new SuperwallEvent({
          type: eventType,
          status: PaywallPresentationRequestStatus.fromJson(json.status),
          reason: json.reason
            ? PaywallPresentationRequestStatusReason.fromJson(json.reason)
            : undefined,
        })
      case EventType.customPlacement:
        return new SuperwallEvent({
          type: eventType,
          name: json.name,
          params: json.params,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.adServicesTokenRequestFail:
        return new SuperwallEvent({
          type: eventType,
          error: json.error,
        })
      case EventType.adServicesTokenRequestComplete:
        return new SuperwallEvent({
          type: eventType,
          token: json.token,
        })
      case EventType.transactionTimeout:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      // case EventType.shimmerViewComplete: // Already handled
      //   return new SuperwallEvent({ type: eventType });
      case EventType.redemptionStart:
        return new SuperwallEvent({ type: eventType })
      case EventType.redemptionComplete:
        return new SuperwallEvent({ type: eventType }) // Potentially add redemption info
      case EventType.redemptionFail:
        return new SuperwallEvent({ type: eventType }) // Potentially add error info
      case EventType.enrichmentStart:
        return new SuperwallEvent({ type: eventType })
      case EventType.handleLog: // Consider adding log parameters
        return new SuperwallEvent({ type: eventType })
      case EventType.enrichmentComplete:
        return new SuperwallEvent({
          type: eventType,
          userEnrichment: json.userEnrichment,
          deviceEnrichment: json.deviceEnrichment,
        })
      case EventType.integrationAttributes:
        return new SuperwallEvent({
          type: eventType,
          audienceFilterParams: json.attributes,
        })
      case EventType.reviewRequested:
      case EventType.reviewGranted:
      case EventType.reviewDenied:
        return new SuperwallEvent({
          type: eventType,
          count: json.count,
        })
      case EventType.paywallResourceLoadFail:
        return new SuperwallEvent({
          type: eventType,
          url: json.url,
          error: json.error,
        })
      case EventType.stripeCheckoutStart:
      case EventType.stripeCheckoutSubmit:
      case EventType.stripeCheckoutComplete:
      case EventType.stripeCheckoutFail:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.teleportOpen:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
        })
      case EventType.teleportReturn:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: json.paywallInfo ? PaywallInfo.fromJson(json.paywallInfo) : undefined,
        })
      case EventType.paywallPageView:
        return new SuperwallEvent({
          type: eventType,
          paywallInfo: PaywallInfo.fromJson(json.paywallInfo),
          pageViewData: json.data,
        })
      case EventType.customerCenterOpen:
        return new SuperwallEvent({
          type: eventType,
          customerCenterScreen: json.screen,
          customerCenterPresentation: json.presentation,
        })
      case EventType.customerCenterAction:
        return new SuperwallEvent({
          type: eventType,
          customerCenterAction: json.action,
          pathId: json.pathId,
          productId: json.productId,
        })
      case EventType.customerCenterSurveyResponse:
        return new SuperwallEvent({
          type: eventType,
          surveyId: json.surveyId,
          optionId: json.optionId,
          customerCenterAction: json.action,
          pathId: json.pathId,
          productId: json.productId,
        })
      case EventType.customerCenterRefundRequest:
        return new SuperwallEvent({
          type: eventType,
          productId: json.productId,
          refundStatus: json.status,
        })
      case EventType.permissionRequested:
      case EventType.permissionGranted:
      case EventType.permissionDenied:
        return new SuperwallEvent({
          type: eventType,
          permissionName: json.permissionName,
          paywallIdentifier: json.paywallIdentifier,
        })
      case EventType.attributionMatch:
        return new SuperwallEvent({
          type: eventType,
          attributionMatchInfo: json.info,
        })
      default:
        console.warn(`[Superwall] Unhandled event type in SuperwallEvent.fromJson: ${json.event}`)
        return new SuperwallEvent({ type: eventType }) // Fallback for unhandled but known types
      // For truly unknown types, an error might be more appropriate:
      // throw new Error(`Invalid event type: ${json.event}`);
    }
  }
}

/**
 * @category Types
 * @since 0.0.15
 * Alias for SuperwallEventInfo, representing information about a Superwall placement.
 */
export type SuperwallPlacementInfo = SuperwallEventInfo
/**
 * @category Types
 * @since 0.0.15
 * Alias for SuperwallEvent, representing a Superwall placement event.
 */
export type SuperwallPlacement = SuperwallEvent
