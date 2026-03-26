export {};

interface AuthStrategy {
  authenticate(credential: string): boolean;
}

class PasswordAuth implements AuthStrategy {
  authenticate(credential: string): boolean {
    const valid = credential === "secret123";
    console.log(`[Password] 密碼驗證: ${valid ? "成功" : "失敗"}`);
    return valid;
  }
}

class TokenAuth implements AuthStrategy {
  authenticate(credential: string): boolean {
    const valid = credential.startsWith("tok_");
    console.log(`[Token] Token 驗證: ${valid ? "成功" : "失敗"}`);
    return valid;
  }
}

class OtpAuth implements AuthStrategy {
  authenticate(credential: string): boolean {
    const valid = /^\d{6}$/.test(credential);
    console.log(`[OTP] OTP 驗證: ${valid ? "成功" : "失敗"}`);
    return valid;
  }
}

class AuthService {
  constructor(private strategy: AuthStrategy) {}

  setStrategy(strategy: AuthStrategy) {
    this.strategy = strategy;
  }

  login(credential: string): boolean {
    return this.strategy.authenticate(credential);
  }
}

const auth = new AuthService(new PasswordAuth());
auth.login("secret123");

auth.setStrategy(new TokenAuth());
auth.login("tok_abc123");

auth.setStrategy(new OtpAuth());
auth.login("123456");
