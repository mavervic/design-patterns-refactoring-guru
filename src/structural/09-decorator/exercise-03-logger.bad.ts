export {};

class Logger {
  constructor(
    private withTimestamp: boolean,
    private prefix: string,
    private uppercase: boolean,
  ) {}

  log(message: string) {
    let msg = message;
    if (this.uppercase) msg = msg.toUpperCase();
    if (this.prefix) msg = `[${this.prefix}] ${msg}`;
    if (this.withTimestamp) msg = `${new Date().toISOString()} ${msg}`;
    console.log(msg);
  }
}

// 問題：新增功能就要加 constructor 參數，組合越多越難維護
const logger1 = new Logger(true, "APP", false);
logger1.log("服務啟動");

const logger2 = new Logger(false, "ERROR", true);
logger2.log("發生錯誤");

console.log("\nTODO: 用 Decorator 讓 logger 功能可以自由疊加。\n");
