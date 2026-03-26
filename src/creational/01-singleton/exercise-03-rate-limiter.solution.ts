export {};

class RateLimiterStore {
  private static instance: RateLimiterStore | null = null;

  private readonly max: number;
  private readonly counts = new Map<string, number>();

  private constructor(maxPerUser: number) {
    this.max = maxPerUser;
  }

  public static getInstance(maxPerUser = 2): RateLimiterStore {
    if (RateLimiterStore.instance === null) {
      RateLimiterStore.instance = new RateLimiterStore(maxPerUser);
    }

    return RateLimiterStore.instance;
  }

  public allow(userId: string): boolean {
    const current = this.counts.get(userId) ?? 0;
    const next = current + 1;
    this.counts.set(userId, next);
    return next <= this.max;
  }
}

class ApiHandler {
  private readonly limiter = RateLimiterStore.getInstance(2);

  constructor(private readonly name: string) {}

  public handle(userId: string): void {
    const ok = this.limiter.allow(userId);
    console.log(`[${this.name}] user=${userId}, allowed=${ok}`);
  }
}

function main() {
  const profileApi = new ApiHandler("profile-api");
  const billingApi = new ApiHandler("billing-api");

  profileApi.handle("u1");
  profileApi.handle("u1");
  billingApi.handle("u1");
  billingApi.handle("u1");
}

main();
