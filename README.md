<p align="center">
  <br />
  <img src=https://user-images.githubusercontent.com/3296904/158817914-144c66d0-572d-43a4-9d47-d7d0b711c6d7.png alt="logo" height="100px" />
  <h3 style="font-size:25" align="center">In-App Paywalls Made Easy 💸</h3>
  <br />
</p>

> [!WARNING] 
> **Important: Expo SDK 53+ Required**
>
> This SDK is exclusively compatible with Expo SDK version 53 and newer.
> For projects using older Expo versions, please use our [legacy React Native SDK](https://github.com/superwall/react-native-superwall).

## Choosing the Right SDK

This repository contains two SDKs for integrating Superwall with your Expo app:

*   **For new projects:** We recommend using our new **Hooks-based SDK**. See the guide below.
*   **For migrating from the Superwall React Native SDK:** Get setup in minutes with the [legacy/compat SDK (`expo-superwall/compat`) guide](./COMPAT_SDK_GETTING_STARTED.md).
*   **For older Expo SDKs:** Please refer to our [legacy React Native SDK](https://github.com/superwall/react-native-superwall).

---

# Getting Started with Expo Superwall SDK

This guide will help you integrate the Expo Superwall Hooks SDK into your React Native application, allowing you to easily manage users and display paywalls.

**Warning**: This SDK only supports Expo SDK Version >= 53. If you'd like to use older versions, please use our [legacy react-native sdk](https://github.com/superwall/react-native-superwall).

## Installation

First, you need to install the `expo-superwall` package. You can do this using npm or yarn:

```bash
npx expo install expo-superwall
# or
bunx expo install expo-superwall
```

### iOS requirements

The iOS SDK, SuperwallKit, is only published as a Swift package, so `expo-superwall` gets it from Swift Package Manager rather than CocoaPods. `pod install` sets this up in the Pods project, and you don't need a config plugin, Podfile changes or anything in Xcode.

- Xcode 26 or later, which SuperwallKit needs.
- React Native 0.75 or later, which every supported Expo SDK (53 and later) has. The Podfile must call `react_native_post_install`, as the Expo and React Native templates do.
- Don't add the `Superwall-iOS` package to your app target yourself, and don't install the `SuperwallKit` CocoaPod through another dependency. Either puts the SDK in the app twice and the build fails with duplicate symbols.
- During `pod install`, React Native warns that the pod "is using swift package(s) SuperwallKit with static linking". That's expected and can be ignored.

## Setup

To use the Superwall SDK, you need to wrap your application (or the relevant part of it) with the `<SuperwallProvider />`. This provider initializes the SDK with your API key.

```tsx
import { SuperwallProvider } from "expo-superwall";

// Replace with your actual Superwall API key
export default function App() {
  return (
    <SuperwallProvider apiKeys={{ ios: "YOUR_SUPERWALL_API_KEY" /* android: API_KEY */ }}>
      {/* Your app content goes here */}
    </SuperwallProvider>
  );
}
```

**Note:** You can find your API key in your Superwall dashboard.

### SuperwallProvider Props

The `SuperwallProvider` component accepts the following props:

- **`apiKeys`** (required): An object containing your Superwall API keys
  - `ios?: string` - Your iOS API key
  - `android?: string` - Your Android API key
- **`options`** (optional): Configuration options for the SDK (see `SuperwallOptions` type)
- **`onConfigurationError`** (optional): Callback function invoked when SDK configuration fails
  - Useful for error tracking and analytics
  - Example: `(error: Error) => void`
- **`children`**: Your app content

## Basic Usage

The SDK provides hooks to interact with Superwall's features.

### Handling Loading States

While the SDK is initializing, you can display a loading indicator. The `<SuperwallLoading />` and `<SuperwallLoaded />` components help manage this.

```tsx
import {
  SuperwallProvider,
  SuperwallLoading,
  SuperwallLoaded,
} from "expo-superwall";
import { ActivityIndicator, View, Text } from "react-native";

const API_KEY = "YOUR_SUPERWALL_API_KEY";

export default function App() {
  return (
    <SuperwallProvider apiKeys={{ ios: API_KEY }}>
      <SuperwallLoading>
        <ActivityIndicator style={{ flex: 1 }} />
      </SuperwallLoading>
      <SuperwallLoaded>
        {/* Your main app screen or component */}
        <MainAppScreen />
      </SuperwallLoaded>
    </SuperwallProvider>
  );
}

function MainAppScreen() {
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>Superwall SDK is ready!</Text>
      {/* Rest of your app's UI */}
    </View>
  );
}
```

### Handling Configuration Errors

The SDK provides robust error handling for cases when configuration fails (e.g., during offline scenarios). You can handle errors in three ways:

#### 1. Using the `SuperwallError` Component

Display error UI declaratively when SDK initialization fails:

```tsx
import {
  SuperwallProvider,
  SuperwallLoading,
  SuperwallLoaded,
  SuperwallError,
} from "expo-superwall";
import { ActivityIndicator, View, Text, Button } from "react-native";

const API_KEY = "YOUR_SUPERWALL_API_KEY";

export default function App() {
  return (
    <SuperwallProvider apiKeys={{ ios: API_KEY }}>
      <SuperwallLoading>
        <ActivityIndicator style={{ flex: 1 }} />
      </SuperwallLoading>

      <SuperwallError>
        {(error) => (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
            <Text style={{ fontSize: 18, marginBottom: 10 }}>
              Failed to initialize Superwall
            </Text>
            <Text style={{ color: "gray", marginBottom: 20 }}>{error}</Text>
            <Button title="Retry" onPress={() => {/* retry logic */}} />
          </View>
        )}
      </SuperwallError>

      <SuperwallLoaded>
        <MainAppScreen />
      </SuperwallLoaded>
    </SuperwallProvider>
  );
}
```

#### 2. Using the `onConfigurationError` Callback

Handle errors with a callback for logging or analytics:

```tsx
import { SuperwallProvider } from "expo-superwall";

export default function App() {
  return (
    <SuperwallProvider
      apiKeys={{ ios: API_KEY }}
      onConfigurationError={(error) => {
        // Log to your error tracking service
        console.error("Superwall config failed:", error);
        // Sentry.captureException(error);
      }}
    >
      <YourApp />
    </SuperwallProvider>
  );
}
```

#### 3. Accessing Error State Directly

Access the error state programmatically using `useSuperwall`:


```tsx
import { useSuperwall } from "expo-superwall";

function ErrorHandler() {
  const configError = useSuperwall((state) => state.configurationError);

  if (configError) {
    return <Text>Configuration Error: {configError}</Text>;
  }

  return null;
}
```

**Note:** The SDK will gracefully handle offline scenarios and other configuration failures, ensuring your app doesn't hang indefinitely in a loading state.

### Managing Users with `useUser`

The `useUser` hook provides functions to identify users, sign them out, update their attributes, and access user and subscription status information.

```tsx
import { useUser } from "expo-superwall";
import { Button, Text, View } from "react-native";

function UserManagementScreen() {
  const { identify, user, signOut, update, subscriptionStatus } = useUser();

  const handleLogin = async () => {
    // Identify the user with a unique ID
    await identify(`user_${Date.now()}`);
  };

  const handleSignOut = async () => {
    await signOut();
  };

  const handleUpdateUserAttributes = async () => {
    // Update custom user attributes
    await update((oldAttributes) => ({
      ...oldAttributes,
      customProperty: "new_value",
      counter: (oldAttributes.counter || 0) + 1,
    }));
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Subscription Status: {subscriptionStatus?.status ?? "unknown"}</Text>
      {user && <Text>User ID: {user.appUserId}</Text>}
      {user && <Text>User Attributes: {JSON.stringify(user, null, 2)}</Text>}

      <Button title="Login" onPress={handleLogin} />
      <Button title="Sign Out" onPress={handleSignOut} />
      <Button title="Update Attributes" onPress={handleUpdateUserAttributes} />
    </View>
  );
}
```

Key functions from `useUser`:
- `identify(userId)`: Identifies the current user with Superwall. This is typically called when a user logs in.
- `signOut()`: Signs the current user out. Call this when a user logs out.
- `update(attributesUpdater)`: Updates the user's attributes. You can provide a function that receives the old attributes and returns the new ones.
- `user`: An object containing the user's `appUserId` and other attributes.
- `subscriptionStatus`: An object indicating the user's subscription status (e.g., `active`, `inactive`).

### Triggering Paywalls with `usePlacement`

The `usePlacement` hook allows you to register and trigger paywalls (placements) that you've configured in your Superwall dashboard.

```tsx
import { usePlacement, useUser } from "expo-superwall";
import { Alert, Button, Text, View } from "react-native";

function PaywallScreen() {
  const { registerPlacement, state: placementState } = usePlacement({
    onError: (err) => console.error("Placement Error:", err),
    onPresent: (info) => console.log("Paywall Presented:", info),
    onDismiss: (info, result) =>
      console.log("Paywall Dismissed:", info, "Result:", result),
  });

  const handleTriggerPlacement = async () => {
    await registerPlacement({
      placement: "your_placement_id", // Replace with your actual placement ID
      feature() {
        // This function is called if the user is already subscribed
        // or successfully subscribes through the paywall.
        console.log("Feature unlocked!");
        Alert.alert("Feature Unlocked!", "You can now access this feature.");
      },
    });
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Show Paywall for 'your_placement_id'" onPress={handleTriggerPlacement} />
      {placementState && (
        <Text>Last Paywall Result: {JSON.stringify(placementState)}</Text>
      )}
    </View>
  );
}
```

Key aspects of `usePlacement`:
- `registerPlacement(options)`: Registers and potentially presents a paywall.
    - `options.placement`: The ID of the placement you want to show (e.g., "fishing" from the example, or "onboarding_paywall").
    - `options.feature()`: A callback function that is executed if the user has access to the feature (either by already being subscribed or by purchasing through the presented paywall).
- Callbacks (passed as options to `usePlacement`):
    - `onError`: Handles errors during paywall presentation.
    - `onPresent`: Called when a paywall is presented.
    - `onDismiss`: Called when a paywall is dismissed.
- `state`: An object returned by the hook, containing information about the last paywall presentation attempt (e.g., `presented`, `purchased`, `cancelled`, `skipped`).

This covers the basic setup and usage of the `expo-superwall` Hooks SDK. For more advanced scenarios and detailed API information, refer to the official Superwall documentation.

---

## Hooks API Reference

This section provides a detailed reference for each hook available in the `expo-superwall` SDK.

### `useSuperwall`

**Purpose:**
The `useSuperwall` hook is the core hook that provides access to the Superwall store and underlying SDK functionality. It's generally used internally by other more specific hooks like `useUser` and `usePlacement`, but can be used directly for advanced scenarios. It ensures that native event listeners are set up on first use.

**Returned Values (Store State and Actions):**

The hook returns an object representing the Superwall store. If a `selector` function is provided, it returns the selected slice of the store.

-   **State:**
    -   `isConfigured: boolean`: True if the Superwall SDK has been configured with an API key.
    -   `isLoading: boolean`: True when the SDK is performing an asynchronous operation like configuration.
    -   `listenersInitialized: boolean`: True if native event listeners have been initialized.
    -   `configurationStatus: "PENDING" | "CONFIGURED" | "FAILED"`: The native SDK's configuration status, kept current as it changes. `onConfigurationStatusChange` in `useSuperwallEvents` is called on each change.
    -   `configurationError: string | null`: Contains error message if SDK configuration failed, `null` otherwise. When set, the SDK is not configured and app should show error UI.
    -   `user?: UserAttributes | null`: An object containing the current user's attributes.
        -   `UserAttributes`:
            -   `aliasId: string`: The alias ID of the user.
            -   `appUserId: string`: The application-specific user ID.
            -   `applicationInstalledAt: string`: ISO date string of when the application was installed.
            -   `seed: number`: A seed value for the user.
            -   `[key: string]: any`: Other custom user attributes.
    -   `subscriptionStatus?: SubscriptionStatus`: The current subscription status of the user.
        -   `SubscriptionStatus` (see `SuperwallExpoModule.types.ts` for full details):
            -   `status: "UNKNOWN" | "INACTIVE" | "ACTIVE"`
            -   `entitlements?: Entitlement[]` (if status is "ACTIVE")
                -   `Entitlement`: `{ id: string, type: EntitlementType }`, plus the details filled in from the user's transactions, such as `isActive`, `productIds`, `latestProductId`, `store`, `expiresAt`, `willRenew` and `state`

-   **Actions (Functions):**
    -   `identify: (userId: string, options?: IdentifyOptions) => Promise<void>`: Identifies the user with the given `userId`.
        -   `IdentifyOptions`:
            -   `restorePaywallAssignments?: boolean`: If true, restores paywall assignments from a previous session.
    -   `registerPlacement: (placement: string, params?: Record<string, any>, handlerId?: string | null) => Promise<void>`: Registers a placement. This may or may not present a paywall depending on campaign rules. `handlerId` is used internally by `usePlacement` to associate events.
    -   `getPresentationResult: (placement: string, params?: Record<string, any>) => Promise<PresentationResult>`: Gets the presentation result for a given placement.
    -   `dismiss: () => Promise<void>`: Dismisses any currently presented paywall.
    -   `presentCustomerCenter: (options?: PresentCustomerCenterOptions) => Promise<void>`: Presents the Customer Center, where users can view and restore purchases, manage, cancel or change a subscription, request a refund, manage a web subscription and contact support. Resolves once it is dismissed, or straight away if it couldn't be presented. `options` can override the `customerCenter` configure option for this presentation and take callbacks (`onAction`, `onSurveyComplete`, `onRefundRequestComplete`, `shouldRestorePurchases`).
    -   `dismissCustomerCenter: () => Promise<void>`: Dismisses the Customer Center.
    -   `togglePaywallSpinner: (isHidden: boolean) => Promise<void>`: Shows or hides the loading spinner on the currently presented paywall. Useful when a custom paywall action does asynchronous work. Does nothing if no paywall is presented.
    -   `preloadAllPaywalls: () => Promise<void>`: Preloads all paywalls.
    -   `preloadPaywalls: (placements: string[]) => Promise<void>`: Preloads paywalls for the specified placement IDs.
    -   `unloadPaywalls: (placements: string[]) => Promise<void>`: iOS only. Unloads the preloaded paywalls for the specified placement IDs to free their memory. A paywall on screen stays loaded. Does nothing on Android.
    -   `unloadAllPaywalls: () => Promise<void>`: iOS only. Unloads all preloaded paywalls to free their memory. A paywall on screen stays loaded. Does nothing on Android.
    -   `setUserAttributes: (attrs: Record<string, any>) => Promise<void>`: Sets custom attributes for the current user.
    -   `getUserAttributes: () => Promise<Record<string, any>>`: Retrieves the attributes of the current user.
    -   `setLogLevel: (level: string) => Promise<void>`: Sets the log level for the SDK. `level` can be one of: `"debug"`, `"info"`, `"warn"`, `"error"`, `"none"`.
    -   `setAdConsent: (consent: AdConsent) => Promise<void>`: Sets the user's ad consent (`adUserData` and `adPersonalization`, each `"granted"` or `"denied"`), which Superwall passes on with the conversions it uploads to Google Ads and Meta. Set the initial value with the `adConsent` configure option. Supported on iOS and, since 1.8.0, Android.
    -   `getEntitlementsByProductIds: (productIds: string[]) => Promise<Entitlement[]>`: Returns the entitlements that the given products unlock.
    -   `getAssignments: () => Promise<Assignment[]>` and `confirmAllAssignments: () => Promise<Assignment[]>`: Return the experiment assignments made so far, or confirm and return all of them.
    -   `setInterfaceStyle: (style: "LIGHT" | "DARK" | null) => Promise<void>`: Shows paywalls in light or dark mode instead of following the system. Pass `null` to follow the system again.
    -   `getConfigurationStatus: () => Promise<"PENDING" | "CONFIGURED" | "FAILED">`: Returns whether the native SDK has finished configuring.
    -   `handleDeepLink: (url: string) => Promise<boolean>`: Handles a Superwall deep link. `SuperwallProvider` already does this for the links your app opens.
    -   `refreshConfiguration: () => Promise<void>`: Fetches the Superwall configuration again, for development.
    -   `getUserId`, `getIsLoggedIn`, `getIsPaywallPresented`, `getLatestPaywallInfo`, `getEventTrackingBehavior`, `getAdConsent`, `getLocaleIdentifier` and `getLogLevel`: Return the native SDK's current value.
    -   `setOverrideProductsByName: (overrides: Record<string, string>) => Promise<void>` and `getOverrideProductsByName`: Replace products on every paywall by product name, like the `overrideProductsByName` paywall option.
    -   `cancelAllScheduledNotifications: () => Promise<void>`: Cancels the local notifications Superwall scheduled, such as free trial reminders.
    -   `setPushToken: (token: string) => Promise<void>`: Gives Superwall the device's push token so it can send push notifications: the FCM registration token on Android, or the APNs device token as a hex string on iOS (for example the `data` of expo-notifications' `getDevicePushTokenAsync()`). The SDK doesn't request notification permission itself.
    -   `optOutOfNotifications` and `optInToNotifications`: Opt the device out of, or back in to, Superwall's push notifications.
    -   `handleNotificationOpen: (data: Record<string, string>) => Promise<void>` (Android only, no-op on iOS): Reports that the user opened a notification Superwall sent.

    -   `purchase: (product: string | ProductResponse) => Promise<PurchaseResultResponse>`: Purchases a product, given its identifier or a product returned by `products()`. On Android a product object is bought with its own base plan and offer.
    -   `setIntegrationAttribute: (attribute: IntegrationAttribute, value: string | null) => Promise<void>`: Sets one integration attribute, leaving the others as they are. `null` removes it.
    -   `refreshCustomerInfo: () => Promise<CustomerInfo>`: Fetches the user's latest entitlements from Superwall. iOS only; on Android it returns what `getCustomerInfo()` does.
    -   `getGrantedEntitlements` and `setGrantedEntitlements: (entitlements: (string | { id: string })[]) => Promise<void>` (iOS only; an empty array and a no-op on Android): Entitlements your own backend grants, which the SDK merges into the subscription status. Each call replaces the previous set, and they persist across `reset` and `identify`.
    -   `removeAllPendingNonSuperwallNotificationRequests`, `removeAllDeliveredSuperwallNotifications` and `removeAllDeliveredNonSuperwallNotifications` (iOS only, no-ops on Android): Remove your app's pending notifications except Superwall's, Superwall's delivered notifications, or your app's delivered notifications except Superwall's.
    -   `showAlert: (options?: ShowAlertOptions) => Promise<boolean>` (Android only; resolves with `false` on iOS): Shows an alert over the presented paywall and resolves with whether the user tapped its action button.
    -   `openRestoreOnWeb`, `getExternalAccountId` and `dismissForNextPaywall` (Android only; no-ops on iOS, where `getExternalAccountId` resolves with `null`): Open the web page for restoring web purchases, return the account ID passed to Google Play, and dismiss the paywall to make way for another one.
    -   `observe: (state: PurchasingObserverState) => Promise<void>` (Android only, no-op on iOS): Reports a purchase made outside of Superwall, for observer mode (`shouldObservePurchases`).
    -   `teardown: () => Promise<boolean>` (Android only; resolves with `false` on iOS): Resets the native SDK and clears its instance so it can be configured again. `SuperwallProvider` then leaves it unconfigured until you call `configure` with the API key to use.

**Selector (Optional Parameter):**

-   `selector?: (state: SuperwallStore) => T`: A function that receives the entire `SuperwallStore` state and returns a selected part of it. Useful for performance optimization by only re-rendering components when the selected state changes. Uses `zustand/shallow` for shallow equality checking.

**Example (Direct Usage - Advanced):**

```tsx
import { useSuperwall } from 'expo-superwall';

function MyAdvancedComponent() {
  const { isConfigured, setUserAttributes } = useSuperwall();

  if (!isConfigured) {
    return <Text>SDK not configured yet.</Text>;
  }

  const handleSetCustomAttribute = () => {
    setUserAttributes({ myCustomFlag: true });
  };

  return <Button title="Set Custom Flag" onPress={handleSetCustomAttribute} />;
}
```

### `PaywallView`

`<PaywallView placement="..." />` embeds a paywall in your layout instead of presenting it. Besides `params`, `renderFallback`, `onPresent`, `onDismiss`, `onSkip` and `onError`, it takes:

-   `paywallOverrides?: { productsByName?: Record<string, string>; presentationStyle? }`: Replaces products on the paywall by name.
-   `feature?: () => void`: Called when the user gets access: after a purchase or restore, or when they decline a paywall that isn't gated.
-   `onCustomCallback?: (callback) => CustomCallbackResult | Promise<CustomCallbackResult>` (iOS only): Answers a custom callback from the paywall.
-   `onLoadingStateChange?: (state: PaywallLoadingState) => void` (iOS only): Called when the paywall's loading state changes.

### `CustomerCenterView`

`<CustomerCenterView />` (iOS only) embeds the Customer Center in your layout, with the same `configuration` and callbacks as `presentCustomerCenter()`. It has its own navigation bar and no close button; unmount it to close it. On Android it renders `renderFallback`, or nothing, because the Android SDK can only present the Customer Center as its own screen.

Both views are also exported from `expo-superwall/compat`.

### `useUser`

**Purpose:**
The `useUser` hook provides a convenient way to manage user identity and attributes, and access user-specific information like subscription status.

**Returned Values:**

An object containing:

-   `identify: (userId: string, options?: IdentifyOptions) => Promise<void>`: Identifies the user with Superwall.
    -   `userId: string`: The unique identifier for the user.
    -   `options?: IdentifyOptions`: Optional parameters for identification.
        -   `restorePaywallAssignments?: boolean`: If true, attempts to restore paywall assignments for this user.
-   `update: (attributes: Record<string, any> | ((old: Record<string, any>) => Record<string, any>)) => Promise<void>`: Updates the current user's attributes.
    -   `attributes`: Either an object of attributes to set/update, or a function that takes the old attributes and returns the new attributes.
-   `signOut: () => void`: Resets the user's identity, effectively signing them out from Superwall's perspective.
-   `refresh: () => Promise<Record<string, any>>`: Manually refreshes the user's attributes and subscription status from the Superwall servers. Returns the refreshed user attributes.
-   `subscriptionStatus?: SubscriptionStatus`: The current subscription status of the user.
    -   `SubscriptionStatus`: (As defined in `useSuperwall` and `SuperwallExpoModule.types.ts`)
        -   `status: "UNKNOWN" | "INACTIVE" | "ACTIVE"`
        -   `entitlements?: Entitlement[]` (if status is "ACTIVE")
-   `user?: UserAttributes | null`: An object containing the current user's attributes (e.g., `appUserId`, `aliasId`, custom attributes).
    -   `UserAttributes`: (As defined in `useSuperwall`)

**Example:**
(Covered in the Basic Usage section)

### `usePlacement`

**Purpose:**
The `usePlacement` hook is designed to handle the presentation of paywalls based on placements configured in your Superwall dashboard. It manages the state of paywall presentation and provides callbacks for various events.

**Parameters:**

-   `callbacks?: usePlacementCallbacks`: An optional object containing callback functions for different paywall events.
    -   `usePlacementCallbacks`:
        -   `onPresent?: (paywallInfo: PaywallInfo) => void`: Called when a paywall is presented.
            -   `paywallInfo: PaywallInfo`: Detailed information about the presented paywall (see `SuperwallExpoModule.types.ts`).
        -   `onDismiss?: (paywallInfo: PaywallInfo, result: PaywallResult) => void`: Called when a paywall is dismissed.
            -   `paywallInfo: PaywallInfo`: Information about the dismissed paywall.
            -   `result: PaywallResult`: The result of the paywall interaction (e.g., `purchased`, `declined`, `restored`). See `SuperwallExpoModule.types.ts`.
        -   `onWillDismiss?: (paywallInfo: PaywallInfo, result: PaywallResult) => void`: Called when a paywall is about to be dismissed, before `onDismiss`.
        -   `onSkip?: (reason: PaywallSkippedReason) => void`: Called when a paywall is skipped (e.g., due to holdout group, no audience match).
            -   `reason: PaywallSkippedReason`: The reason why the paywall was skipped. See `SuperwallExpoModule.types.ts`.
        -   `onError?: (error: string) => void`: Called when an error occurs during paywall presentation or other SDK operations related to this placement.
            -   `error: string`: The error message.

**Returned Values:**

An object containing:

-   `registerPlacement: (args: RegisterPlacementArgs) => Promise<void>`: A function to register a placement and potentially trigger a paywall.
    -   `RegisterPlacementArgs`:
        -   `placement: string`: The placement name as defined on the Superwall dashboard.
        -   `params?: Record<string, any>`: Optional parameters to pass to the placement.
        -   `feature?: () => void`: An optional function to execute if the placement does *not* result in a paywall presentation (i.e., the user is allowed through, or is already subscribed).
-   `state: PaywallState`: An object representing the current state of the paywall associated with this hook instance.
    -   `PaywallState`:
        -   `{ status: "idle" }`
        -   `{ status: "presented"; paywallInfo: PaywallInfo }`
        -   `{ status: "dismissed"; result: PaywallResult }`
        -   `{ status: "skipped"; reason: PaywallSkippedReason }`
        -   `{ status: "error"; error: string }`

**Example:**
(Covered in the Basic Usage section)

### `useSuperwallEvents`

**Purpose:**
The `useSuperwallEvents` hook provides a low-level way to subscribe to *any* native Superwall event. This is useful for advanced use cases or for events not covered by the more specific hooks. Listeners are automatically cleaned up when the component using this hook unmounts.

**Parameters:**

-   `callbacks?: SuperwallEventCallbacks`: An object where keys are event names and values are the corresponding callback functions.
    -   `SuperwallEventCallbacks`: (Refer to `src/useSuperwallEvents.ts` and `src/SuperwallExpoModule.types.ts` for a full list of subscribable events and their payload types. Common events include):
        -   `onPaywallPresent?: (info: PaywallInfo) => void`
        -   `onPaywallDismiss?: (info: PaywallInfo, result: PaywallResult) => void`
        -   `onPaywallSkip?: (reason: PaywallSkippedReason) => void`
        -   `onPaywallError?: (error: string) => void`
        -   `onSubscriptionStatusChange?: (status: SubscriptionStatus) => void`
        -   `onSuperwallEvent?: (eventInfo: SuperwallEventInfo) => void`: For generic Superwall events.
            -   `SuperwallEventInfo`: `{ event: SuperwallEvent, params: Record<string, any> }`
        -   `onCustomPaywallAction?: (name: string) => void`: When a custom action is triggered from a paywall.
        -   `willDismissPaywall?: (info: PaywallInfo) => void`
        -   `willPresentPaywall?: (info: PaywallInfo) => void`
        -   `didDismissPaywall?: (info: PaywallInfo) => void`
        -   `didPresentPaywall?: (info: PaywallInfo) => void`
        -   `onPaywallWillOpenURL?: (url: string) => void`
        -   `onPaywallWillOpenDeepLink?: (url: string) => void`
        -   `onLog?: (params: { level: LogLevel, scope: LogScope, message: string | null, info: Record<string, any> | null, error: string | null }) => void`
        -   `onUserAttributesChange?: (newAttributes: Record<string, any>) => void`: When the user's attributes change, whether you set them or a paywall did.
        -   `onSuperwallDeepLink?: (params: { fullURL: string, pathComponents: string[], queryParameters: Record<string, string> }) => void`: iOS only. When Superwall handles a deep link.
        -   `handlerId?: string`: (Optional) If provided, some events like `onPaywallPresent`, `onPaywallDismiss`, `onPaywallSkip` will only be triggered if the event originated from a `registerPlacement` call associated with the same `handlerId`. This is used internally by `usePlacement`.

**Returned Values:**

This hook does not return any values (`void`). Its purpose is to set up and tear down event listeners.

**Example:**

```tsx
import { useSuperwallEvents } from 'expo-superwall';

function EventLogger() {
  useSuperwallEvents({
    onSuperwallEvent: (eventInfo) => {
      console.log('Superwall Event:', eventInfo.event.event, eventInfo.params);
    },
    onSubscriptionStatusChange: (newStatus) => {
      console.log('Subscription Status Changed:', newStatus.status);
    },
    onPaywallPresent: (info) => {
      console.log('Paywall Presented (via useSuperwallEvents):', info.name);
    }
  });

}
```

For detailed type information on `PaywallInfo`, `PaywallResult`, `PaywallSkippedReason`, `SubscriptionStatus`, `SuperwallEventInfo`, and other types, please refer to the `SuperwallExpoModule.types.ts` file in the `expo-superwall` package.

## Resources

- 📖 [Full Documentation](https://superwall.com/docs/home)
- 🎮 [Example App](./example)
- 💬 [Discord Community](https://discord.gg/superwall)
- 📧 [Support](mailto:jake@superwall.com)
- 🐛 [Report Issues](https://github.com/superwall/superwall-expo/issues)


---

## Contributing

Please see the [CONTRIBUTING](.github/CONTRIBUTING.md) file for how to help.
