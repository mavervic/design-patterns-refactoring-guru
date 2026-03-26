export {};

// 問題：每次新增通知管道，都要改 sendNotification 函式的 if-else
// 違反開放封閉原則（OCP）

class EmailNotification {
  send(message: string) {
    console.log(`[Email] 寄送: ${message}`);
  }
}

class SmsNotification {
  send(message: string) {
    console.log(`[SMS] 傳送: ${message}`);
  }
}

class PushNotification {
  send(message: string) {
    console.log(`[Push] 推送: ${message}`);
  }
}

function sendNotification(channel: string, message: string) {
  if (channel === "email") {
    const n = new EmailNotification();
    n.send(message);
  } else if (channel === "sms") {
    const n = new SmsNotification();
    n.send(message);
  } else if (channel === "push") {
    const n = new PushNotification();
    n.send(message);
  } else {
    console.log(`[Error] 不支援的 channel: ${channel}`);
  }
}

// 模擬發送
sendNotification("email", "帳號已建立");
sendNotification("sms", "驗證碼：1234");
sendNotification("push", "您有新訊息");

console.log(
  "\nTODO: 用 Factory Method 重構，讓新增 channel 不需修改 sendNotification。\n",
);
