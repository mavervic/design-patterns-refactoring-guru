export {};

class HttpClient {
  private retries = 2;
  private authToken = "Bearer token123";

  async get(url: string): Promise<string> {
    // 問題：logging、retry、auth 全部混在一起，難以單獨開關其中一個
    console.log(`[Log] GET ${url}`);

    let response = "";
    for (let i = 0; i <= this.retries; i++) {
      try {
        // 模擬 HTTP 請求
        if (url.includes("fail") && i < 2) throw new Error("網路錯誤");
        response = `{ "data": "response from ${url}" }`;
        break;
      } catch (e) {
        console.log(`[Retry] 第 ${i + 1} 次重試...`);
        if (i === this.retries) throw e;
      }
    }

    console.log(`[Auth] 使用 token: ${this.authToken}`);
    console.log(`[Log] 回應: ${response}`);
    return response;
  }
}

const client = new HttpClient();
client
  .get("https://api.example.com/users")
  .then((r) => console.log("[Result]", r));

console.log(
  "\nTODO: 用 Decorator 讓 logging、retry、auth 可以單獨組合疊加。\n",
);
