export {};

// 舊版 Logger（舊系統遺留，API 不同）
class LegacyLogger {
  writeLog(severity: number, message: string): void {
    const levels: Record<number, string> = {
      0: "DEBUG",
      1: "INFO",
      2: "WARN",
      3: "ERROR",
    };
    console.log(`[LegacyLogger][${levels[severity] ?? "LOG"}] ${message}`);
  }
}

// 自定義 Logger 介面
interface Logger {
  info(msg: string): void;
  warn(msg: string): void;
  error(msg: string): void;
}

// Adapter
class LegacyLoggerAdapter implements Logger {
  private legacy = new LegacyLogger();

  info(msg: string) {
    this.legacy.writeLog(1, msg);
  }
  warn(msg: string) {
    this.legacy.writeLog(2, msg);
  }
  error(msg: string) {
    this.legacy.writeLog(3, msg);
  }
}

class UserService {
  constructor(private logger: Logger) {}

  createUser(name: string) {
    this.logger.info(`創建使用者: ${name}`);
  }

  deleteUser(name: string) {
    this.logger.warn(`刪除使用者: ${name}`);
  }
}

const svc = new UserService(new LegacyLoggerAdapter());
svc.createUser("Alice");
svc.deleteUser("Bob");
