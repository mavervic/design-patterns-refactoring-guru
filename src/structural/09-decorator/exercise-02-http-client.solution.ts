export {};

interface HttpClient {
  get(url: string): Promise<string>;
}

class BaseHttpClient implements HttpClient {
  async get(url: string): Promise<string> {
    // 模擬 HTTP 請求
    if (url.includes("fail")) throw new Error("網路錯誤");
    return `{ "data": "response from ${url}" }`;
  }
}

abstract class HttpClientDecorator implements HttpClient {
  constructor(protected client: HttpClient) {}
  abstract get(url: string): Promise<string>;
}

class LoggingDecorator extends HttpClientDecorator {
  async get(url: string): Promise<string> {
    console.log(`[Log] GET ${url}`);
    const response = await this.client.get(url);
    console.log(`[Log] 回應: ${response}`);
    return response;
  }
}

class AuthDecorator extends HttpClientDecorator {
  private token = "Bearer token123";

  async get(url: string): Promise<string> {
    console.log(`[Auth] 使用 token: ${this.token}`);
    return this.client.get(url);
  }
}

class RetryDecorator extends HttpClientDecorator {
  constructor(
    client: HttpClient,
    private retries = 2,
  ) {
    super(client);
  }

  async get(url: string): Promise<string> {
    for (let i = 0; i <= this.retries; i++) {
      try {
        return await this.client.get(url);
      } catch (e) {
        if (i < this.retries) {
          console.log(`[Retry] 第 ${i + 1} 次重試...`);
        } else {
          throw e;
        }
      }
    }
    throw new Error("unreachable");
  }
}

let client: HttpClient = new BaseHttpClient();
client = new AuthDecorator(client);
client = new RetryDecorator(client, 2);
client = new LoggingDecorator(client);

client
  .get("https://api.example.com/users")
  .then((r) => console.log("[Result]", r));
