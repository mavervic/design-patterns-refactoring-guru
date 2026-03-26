export {};

class ConsoleLogger {
  log(level: string, msg: string) {
    console.log(`[Console][${level}] ${msg}`);
  }
}

class FileLogger {
  log(level: string, msg: string) {
    console.log(`[File][${level}] 寫入 app.log: ${msg}`);
  }
}

class RemoteLogger {
  log(level: string, msg: string) {
    console.log(`[Remote][${level}] 傳送至 log server: ${msg}`);
  }
}

function createLogger(target: string) {
  if (target === "console") return new ConsoleLogger();
  if (target === "file") return new FileLogger();
  if (target === "remote") return new RemoteLogger();
  throw new Error(`不支援的 LOG_TARGET: ${target}`);
}

// 問題：每個 service 都自己呼叫 createLogger，沒有統一的抽象
const logTarget = "file";
const loggerA = createLogger(logTarget);
const loggerB = createLogger(logTarget);

loggerA.log("INFO", "UserService 啟動");
loggerB.log("WARN", "OrderService 記憶體偏高");

console.log(
  "\nTODO: 用 Factory Method 封裝 logger 的建立，讓各 service 只依賴介面。\n",
);
