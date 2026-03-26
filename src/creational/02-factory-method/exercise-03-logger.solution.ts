export {};

interface Logger {
  log(level: string, msg: string): void;
}

class ConsoleLogger implements Logger {
  log(level: string, msg: string) {
    console.log(`[Console][${level}] ${msg}`);
  }
}

class FileLogger implements Logger {
  log(level: string, msg: string) {
    console.log(`[File][${level}] 寫入 app.log: ${msg}`);
  }
}

class RemoteLogger implements Logger {
  log(level: string, msg: string) {
    console.log(`[Remote][${level}] 傳送至 log server: ${msg}`);
  }
}

abstract class LoggerFactory {
  abstract createLogger(): Logger;

  getLogger(): Logger {
    return this.createLogger();
  }
}

class ConsoleLoggerFactory extends LoggerFactory {
  createLogger(): Logger {
    return new ConsoleLogger();
  }
}

class FileLoggerFactory extends LoggerFactory {
  createLogger(): Logger {
    return new FileLogger();
  }
}

class RemoteLoggerFactory extends LoggerFactory {
  createLogger(): Logger {
    return new RemoteLogger();
  }
}

function resolveFactory(target: string): LoggerFactory {
  if (target === "console") return new ConsoleLoggerFactory();
  if (target === "file") return new FileLoggerFactory();
  if (target === "remote") return new RemoteLoggerFactory();
  throw new Error(`不支援的 LOG_TARGET: ${target}`);
}

const factory = resolveFactory("file");
const loggerA = factory.getLogger();
const loggerB = factory.getLogger();

loggerA.log("INFO", "UserService 啟動");
loggerB.log("WARN", "OrderService 記憶體偏高");
