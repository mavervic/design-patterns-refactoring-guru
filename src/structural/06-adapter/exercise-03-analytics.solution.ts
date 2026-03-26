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

// 自定義介面
interface AnalyticsAdapter {
  trackSignUp(userId: string): void;
  trackPurchase(userId: string, amount: string): void;
}

class GoogleAnalyticsAdapter implements AnalyticsAdapter {
  private ga = new GoogleAnalytics();

  trackSignUp(userId: string) {
    this.ga.trackEvent("User", "SignUp", userId);
  }

  trackPurchase(userId: string, amount: string) {
    this.ga.trackEvent("Ecommerce", "Purchase", amount);
  }
}

class MixpanelAdapter implements AnalyticsAdapter {
  private mp = new Mixpanel();

  trackSignUp(userId: string) {
    this.mp.track("user_sign_up", { userId });
  }

  trackPurchase(userId: string, amount: string) {
    this.mp.track("purchase", { userId, amount });
  }
}

// 同時送到兩個 analytics 平台
class MultiAnalyticsAdapter implements AnalyticsAdapter {
  constructor(private adapters: AnalyticsAdapter[]) {}

  trackSignUp(userId: string) {
    this.adapters.forEach((a) => a.trackSignUp(userId));
  }

  trackPurchase(userId: string, amount: string) {
    this.adapters.forEach((a) => a.trackPurchase(userId, amount));
  }
}

class UserTracker {
  constructor(private analytics: AnalyticsAdapter) {}

  trackSignUp(userId: string) {
    this.analytics.trackSignUp(userId);
  }
  trackPurchase(userId: string, amount: string) {
    this.analytics.trackPurchase(userId, amount);
  }
}

const tracker = new UserTracker(
  new MultiAnalyticsAdapter([
    new GoogleAnalyticsAdapter(),
    new MixpanelAdapter(),
  ]),
);

tracker.trackSignUp("u001");
tracker.trackPurchase("u001", "1500");
