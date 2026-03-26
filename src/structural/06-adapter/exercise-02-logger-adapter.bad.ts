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

// 問題：業務邏輯直接使用舊 Logger API（severity number），換 Logger 要改所有地方
class UserService {
  private logger = new LegacyLogger();

  createUser(name: string) {
    this.logger.writeLog(1, `創建使用者: ${name}`);
  }

  deleteUser(name: string) {
    this.logger.writeLog(2, `刪除使用者: ${name}`);
  }
}

const svc = new UserService();
svc.createUser("Alice");
svc.deleteUser("Bob");

console.log(
  "\nTODO: 定義統一 Logger 介面，用 Adapter 包住 LegacyLogger，讓 UserService 不直接依賴舊 API。\n",
);
