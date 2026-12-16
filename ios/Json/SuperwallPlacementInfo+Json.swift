import SuperwallKit

extension SuperwallEventInfo {
  func toJson() -> [String: Any] {
    return [
      "event": event.toJson(),
      "params": params,
    ]
  }
}

extension SuperwallEvent {
  func toJson() -> [String: Any] {
    switch self {
    case .firstSeen:
      return ["event": "firstSeen"]
    case .reset:
      return ["event": "reset"]
    case .configRefresh:
      return ["event": "configRefresh"]
    case .appOpen:
      return ["event": "appOpen"]
    case .appLaunch:
      return ["event": "appLaunch"]
    case .identityAlias:
      return ["event": "identityAlias"]
    case .appInstall:
      return ["event": "appInstall"]
    case .sessionStart:
      return ["event": "sessionStart"]
    case .deviceAttributes(let attributes):
      return ["event": "deviceAttributes", "attributes": attributes]
    case .subscriptionStatusDidChange:
      return ["event": "subscriptionStatusDidChange"]
    case .appClose:
      return ["event": "appClose"]
    case .deepLink(let url):
      return ["event": "deepLink", "url": url.absoluteString]
    case .triggerFire(let placementName, let result):
      return [
        "event": "triggerFire", "placementName": placementName, "result": result.toJson(),
      ]
    case .paywallOpen(let paywallInfo):
      return ["event": "paywallOpen", "paywallInfo": paywallInfo.toJson()]
    case .paywallClose(let paywallInfo):
      return ["event": "paywallClose", "paywallInfo": paywallInfo.toJson()]
    case .paywallDecline(let paywallInfo):
      return ["event": "paywallDecline", "paywallInfo": paywallInfo.toJson()]
    case .transactionStart(let product, let paywallInfo):
      return [
        "event": "transactionStart", "product": product.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .transactionFail(let error, let paywallInfo):
      return [
        "event": "transactionFail", "error": error.localizedDescription,
        "transactionError": error.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .transactionAbandon(let product, let paywallInfo):
      return [
        "event": "transactionAbandon", "product": product.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .transactionComplete(let transaction, let product, let type, let paywallInfo):
      var json: [String: Any] = [
        "event": "transactionComplete",
        "product": product.toJson(),
        "type": type.description,
        "paywallInfo": paywallInfo.toJson(),
      ]
      let transactionJson = transaction?.toJson()
      if let transactionJson {
        json["transaction"] = transactionJson
      }
      return json
    case .subscriptionStart(let product, let paywallInfo):
      return [
        "event": "subscriptionStart", "product": product.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .freeTrialStart(let product, let paywallInfo):
      return [
        "event": "freeTrialStart", "product": product.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .transactionRestore(let restoreType, let paywallInfo):
      return [
        "event": "transactionRestore", "restoreType": restoreType.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .transactionTimeout(let paywallInfo):
      return ["event": "transactionTimeout", "paywallInfo": paywallInfo.toJson()]
    case .userAttributes(let attributes):
      return ["event": "userAttributes", "attributes": attributes]
    case .attributionMatch(let info):
      return ["event": "attributionMatch", "info": info.toJson()]
    case .nonRecurringProductPurchase(let product, let paywallInfo):
      return [
        "event": "nonRecurringProductPurchase", "product": product.toJson(),
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .paywallResponseLoadStart(let triggeredEventName):
      return [
        "event": "paywallResponseLoadStart", "triggeredEventName": triggeredEventName ?? "",
      ]
    case .paywallResponseLoadNotFound(let triggeredEventName):
      return [
        "event": "paywallResponseLoadNotFound", "triggeredEventName": triggeredEventName ?? "",
      ]
    case .paywallResponseLoadFail(let triggeredEventName):
      return [
        "event": "paywallResponseLoadFail", "triggeredEventName": triggeredEventName ?? "",
      ]
    case .paywallResponseLoadComplete(let triggeredEventName, let paywallInfo):
      return [
        "event": "paywallResponseLoadComplete", "triggeredEventName": triggeredEventName ?? "",
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .paywallWebviewLoadStart(let paywallInfo):
      return ["event": "paywallWebviewLoadStart", "paywallInfo": paywallInfo.toJson()]
    case .paywallWebviewLoadFail(let paywallInfo):
      return ["event": "paywallWebviewLoadFail", "paywallInfo": paywallInfo.toJson()]
    case .paywallWebviewLoadComplete(let paywallInfo):
      return ["event": "paywallWebviewLoadComplete", "paywallInfo": paywallInfo.toJson()]
    case .paywallWebviewLoadTimeout(let paywallInfo):
      return ["event": "paywallWebviewLoadTimeout", "paywallInfo": paywallInfo.toJson()]
    case .paywallWebviewLoadFallback(let paywallInfo):
      return ["event": "paywallWebviewLoadFallback", "paywallInfo": paywallInfo.toJson()]
    case .paywallWebviewProcessTerminated(let paywallInfo):
      return ["event": "paywallWebviewProcessTerminated", "paywallInfo": paywallInfo.toJson()]
    case .paywallProductsLoadStart(let triggeredEventName, let paywallInfo):
      return [
        "event": "paywallProductsLoadStart", "triggeredEventName": triggeredEventName ?? "",
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .paywallProductsLoadFail(let triggeredEventName, let paywallInfo):
      return [
        "event": "paywallProductsLoadFail", "triggeredEventName": triggeredEventName ?? "",
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .paywallProductsLoadComplete(let triggeredEventName):
      return [
        "event": "paywallProductsLoadComplete", "triggeredEventName": triggeredEventName ?? "",
      ]
    case let .paywallProductsLoadRetry(triggeredEventName, paywallInfo, attempt):
      return [
        "event": "paywallProductsLoadRetry",
        "triggeredEventName": triggeredEventName ?? "",
        "paywallInfo": paywallInfo.toJson(),
        "attempt": attempt,
      ]
    case .surveyResponse(let survey, let selectedOption, let customResponse, let paywallInfo):
      return [
        "event": "surveyResponse", "survey": survey.toJson(),
        "selectedOption": selectedOption.toJson(), "customResponse": customResponse ?? "",
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .paywallPresentationRequest(let status, let reason):
      var json: [String: Any] = [
        "event": "paywallPresentationRequest", "status": status.toJson(),
      ]
      let reasonJson = reason?.toJson()
      if let reasonJson {
        json["reason"] = reasonJson
      }
      return json
    case .touchesBegan:
      return ["event": "touchesBegan"]
    case .surveyClose:
      return ["event": "surveyClose"]
    case .restoreStart:
      return ["event": "restoreStart"]
    case .restoreComplete:
      return ["event": "restoreComplete"]
    case .restoreFail(let message):
      return ["event": "restoreFail", "message": message]
    case .customPlacement(let name, let params, let paywallInfo):
      return [
        "event": "customPlacement",
        "name": name,
        "params": params,
        "paywallInfo": paywallInfo.toJson(),
      ]
    case .configAttributes:
      return ["event": "configAttributes"]
    case .confirmAllAssignments:
      return ["event": "confirmAllAssignments"]
    case .experimentAssignments:
      return ["event": "experimentAssignments"]
    case .configFail:
      return ["event": "configFail"]
    case .adServicesTokenRequestStart:
      return ["event": "adServicesTokenRequestStart"]
    case .adServicesTokenRequestFail(let error):
      return ["event": "adServicesTokenRequestFail", "error": error.localizedDescription]
    case .adServicesTokenRequestComplete(let token):
      return ["event": "adServicesTokenRequestComplete", "token": token]
    case .shimmerViewStart:
      return ["event": "shimmerViewStart"]
    case .shimmerViewComplete:
      return ["event": "shimmerViewComplete"]
    case .redemptionStart:
      return ["event": "redemptionStart"]
    case .redemptionComplete:
      return ["event": "redemptionComplete"]
    case .redemptionFail:
      return ["event": "redemptionFail"]
    case .enrichmentStart:
      return ["event": "enrichmentStart"]
    case .enrichmentComplete(let userEnrichment, let deviceEnrichment):
      var json: [String: Any] = ["event": "enrichmentComplete"]
      if let userEnrichment {
        json["userEnrichment"] = userEnrichment
      }
      if let deviceEnrichment {
        json["deviceEnrichment"] = deviceEnrichment
      }
      return json
    case .enrichmentFail:
      return ["event": "enrichmentFail"]
    case .paywallProductsLoadMissingProducts(let triggeredEventName, let paywallInfo, let identifiers):
      return [
        "event": "paywallProductsLoadMissingProducts",
        "triggeredEventName": triggeredEventName ?? "",
        "paywallInfo": paywallInfo.toJson(),
        "identifiers": Array(identifiers)
      ]
    case .networkDecodingFail:
      return ["event": "networkDecodingFail"]
    case .integrationAttributes(let attributes):
      return ["event": "integrationAttributes", "attributes": attributes]
    case .reviewRequested(let count):
      return ["event": "reviewRequested", "count": count]
    case .permissionRequested(let permissionName, let paywallIdentifier):
      return [
        "event": "permissionRequested",
        "permissionName": permissionName,
        "paywallIdentifier": paywallIdentifier
      ]
    case .permissionGranted(let permissionName, let paywallIdentifier):
      return [
        "event": "permissionGranted",
        "permissionName": permissionName,
        "paywallIdentifier": paywallIdentifier
      ]
    case .permissionDenied(let permissionName, let paywallIdentifier):
      return [
        "event": "permissionDenied",
        "permissionName": permissionName,
        "paywallIdentifier": paywallIdentifier
      ]
    case .paywallPreloadStart(let paywallCount):
      return ["event": "paywallPreloadStart", "paywallCount": paywallCount]
    case .paywallPreloadComplete(let paywallCount):
      return ["event": "paywallPreloadComplete", "paywallCount": paywallCount]
    case .customerInfoDidChange:
      return ["event": "customerInfoDidChange"]
    case .testModeModalOpen:
      return ["event": "testModeModalOpen"]
    case .testModeModalClose:
      return ["event": "testModeModalClose"]
    case .stripeCheckoutStart(let paywallInfo):
      return ["event": "stripeCheckoutStart", "paywallInfo": paywallInfo.toJson()]
    case .stripeCheckoutSubmit(let paywallInfo):
      return ["event": "stripeCheckoutSubmit", "paywallInfo": paywallInfo.toJson()]
    case .stripeCheckoutComplete(let paywallInfo):
      return ["event": "stripeCheckoutComplete", "paywallInfo": paywallInfo.toJson()]
    case .stripeCheckoutFail(let paywallInfo):
      return ["event": "stripeCheckoutFail", "paywallInfo": paywallInfo.toJson()]
    case .teleportOpen(let paywallInfo):
      return ["event": "teleportOpen", "paywallInfo": paywallInfo.toJson()]
    case .teleportReturn(let paywallInfo):
      var json: [String: Any] = ["event": "teleportReturn"]
      if let paywallInfo = paywallInfo {
        json["paywallInfo"] = paywallInfo.toJson()
      }
      return json
    case .customerCenterOpen(let screen, let presentation):
      return [
        "event": "customerCenterOpen",
        "screen": screen.toJson(),
        "presentation": presentation.toJson(),
      ]
    case .customerCenterClose:
      return ["event": "customerCenterClose"]
    case .customerCenterAction(let action, let pathId, let productId):
      var json: [String: Any] = [
        "event": "customerCenterAction",
        "action": action.toJson(),
        "pathId": pathId,
      ]
      if let productId = productId {
        json["productId"] = productId
      }
      return json
    case .customerCenterSurveyResponse(let surveyId, let optionId, let action, let pathId, let productId):
      var json: [String: Any] = [
        "event": "customerCenterSurveyResponse",
        "surveyId": surveyId,
        "optionId": optionId,
        "action": action.toJson(),
        "pathId": pathId,
      ]
      if let productId = productId {
        json["productId"] = productId
      }
      return json
    case .customerCenterRefundRequest(let productId, let status):
      return [
        "event": "customerCenterRefundRequest",
        "productId": productId,
        "status": status.toJson(),
      ]
    case .paywallPageView(let paywallInfo, let data):
      return [
        "event": "paywallPageView",
        "paywallInfo": paywallInfo.toJson(),
        "data": data.toJson()
      ]
    default:
      return ["event": "unknown"]
    }
  
}
}

extension AttributionMatchInfo {
  func toJson() -> [String: Any] {
    var json: [String: Any] = [
      "provider": provider.rawValue,
      "matched": matched,
    ]
    if let source = source {
      json["source"] = source
    }
    if let confidence = confidence {
      json["confidence"] = confidence.rawValue
    }
    if let matchScore = matchScore {
      json["matchScore"] = matchScore
    }
    if let reason = reason {
      json["reason"] = reason
    }
    return json
  }
}

extension TransactionError {
  // Same shape as the Android bridge.
  func toJson() -> [String: Any] {
    switch self {
    case .pending(let message):
      return ["type": "pending", "message": message]
    case .failure(let message, let product):
      return ["type": "failure", "message": message, "product": product.toJson()]
    }
  }
}
