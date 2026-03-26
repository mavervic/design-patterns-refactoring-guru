export {};

interface Logger {
  log(message: string): void;
}

class ConsoleLogger implements Logger {
  log(message: string) {
    console.log(message);
  }
}

abstract class LoggerDecorator implements Logger {
  constructor(protected logger: Logger) {}
  abstract log(message: string): void;
}

class TimestampDecorator extends LoggerDecorator {
  log(message: string) {
    this.logger.log(`${new Date().toISOString()} ${message}`);
  }
}

class PrefixDecorator extends LoggerDecorator {
  constructor(
    logger: Logger,
    private prefix: string,
  ) {
    super(logger);
  }

  log(message: string) {
    this.logger.log(`[${this.prefix}] ${message}`);
  }
}

class UppercaseDecorator extends LoggerDecorator {
  log(message: string) {
    this.logger.log(message.toUpperCase());
  }
}

let logger1: Logger = new ConsoleLogger();
logger1 = new PrefixDecorator(logger1, "APP");
logger1 = new TimestampDecorator(logger1);
logger1.log("服務啟動");

let logger2: Logger = new ConsoleLogger();
logger2 = new UppercaseDecorator(logger2);
logger2 = new PrefixDecorator(logger2, "ERROR");
logger2.log("發生錯誤");
