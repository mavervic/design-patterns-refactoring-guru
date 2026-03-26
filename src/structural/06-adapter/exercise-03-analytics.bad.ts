export {};

// 模擬 Google Analytics SDK
class GoogleAnalytics {
  trackEvent(category: string, action: string, label?: string): void {
    console.log(
      `[GA] category=${category}, action=${action}, label=${label ?? ""}`,
    );
  }
}

// 模擬 Mixpanel SDK
class Mixpanel {
  track(eventName: string, properties: Record<string, string>): void {
    console.log(
      `[Mixpanel] event=${eventName}, props=${JSON.stringify(properties)}`,
    );
  }
}

// 問題：業務邏輯知道每個 SDK 的介面細節，換 SDK 要改很多地方
class UserTracker {
  private ga = new GoogleAnalytics();
  private mp = new Mixpanel();

  trackSignUp(userId: string) {
    this.ga.trackEvent("User", "SignUp", userId);
    this.mp.track("user_sign_up", { userId });
  }

  trackPurchase(userId: string, amount: string) {
    this.ga.trackEvent("Ecommerce", "Purchase", amount);
    this.mp.track("purchase", { userId, amount });
  }
}

const tracker = new UserTracker();
tracker.trackSignUp("u001");
tracker.trackPurchase("u001", "1500");

console.log(
  "\nTODO: 定義統一 AnalyticsAdapter 介面，讓 UserTracker 不直接依賴 GA 或 Mixpanel。\n",
);
