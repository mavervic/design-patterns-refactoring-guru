export {};

class RateLimiterStore {
  private readonly max: number;
  private readonly counts = new Map<string, number>();

  constructor(maxPerUser: number) {
    this.max = maxPerUser;
  }

  public allow(userId: string): boolean {
    const current = this.counts.get(userId) ?? 0;
    const next = current + 1;
    this.counts.set(userId, next);
    return next <= this.max;
  }
}

class ApiHandler {
  private readonly limiter = new RateLimiterStore(2);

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

  console.log("\nTODO: 改成共用一個 limiter，讓全域限制真正生效。\n");
}

main();
