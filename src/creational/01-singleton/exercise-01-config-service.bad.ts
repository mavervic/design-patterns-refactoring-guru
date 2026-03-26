class AppConfig {
  private readonly loadedAt: Date;
  private readonly values: Record<string, string>;

  constructor() {
    this.loadedAt = new Date();
    this.values = {
      API_BASE_URL: "https://api.example.com",
      LOG_LEVEL: "debug",
    };

    console.log("[AppConfig] load from source at", this.loadedAt.toISOString());
  }

  public get(key: string): string {
    return this.values[key] ?? "";
  }
}

class UserService {
  private readonly config = new AppConfig();

  public printConfig() {
    console.log("[UserService] baseUrl =", this.config.get("API_BASE_URL"));
  }
}

class OrderService {
  private readonly config = new AppConfig();

  public printConfig() {
    console.log("[OrderService] logLevel =", this.config.get("LOG_LEVEL"));
  }
}

function main() {
  const userService = new UserService();
  const orderService = new OrderService();

  userService.printConfig();
  orderService.printConfig();

  console.log("\nTODO: 將 AppConfig 改成 Singleton，避免重複載入。\n");
}

main();
