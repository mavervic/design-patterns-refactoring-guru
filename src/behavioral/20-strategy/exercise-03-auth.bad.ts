export {};

function authenticate(method: string, credential: string): boolean {
  if (method === "password") {
    const valid = credential === "secret123";
    console.log(`[Password] 密碼驗證: ${valid ? "成功" : "失敗"}`);
    return valid;
  } else if (method === "token") {
    const valid = credential.startsWith("tok_");
    console.log(`[Token] Token 驗證: ${valid ? "成功" : "失敗"}`);
    return valid;
  } else if (method === "otp") {
    const valid = /^\d{6}$/.test(credential);
    console.log(`[OTP] OTP 驗證: ${valid ? "成功" : "失敗"}`);
    return valid;
  }
  console.log(`[Auth] 不支援的認證方式: ${method}`);
  return false;
}

authenticate("password", "secret123");
authenticate("token", "tok_abc123");
authenticate("otp", "123456");
authenticate("unknown", "???");

console.log("\nTODO: 用 Strategy 讓 AuthService 可以動態切換認證策略。\n");
