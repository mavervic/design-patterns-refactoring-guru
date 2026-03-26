export {};

interface Notification {
  send(message: string): void;
}

class EmailNotification implements Notification {
  send(message: string) {
    console.log(`[Email] 寄送: ${message}`);
  }
}

class SmsNotification implements Notification {
  send(message: string) {
    console.log(`[SMS] 傳送: ${message}`);
  }
}

class PushNotification implements Notification {
  send(message: string) {
    console.log(`[Push] 推送: ${message}`);
  }
}

abstract class NotificationFactory {
  abstract createNotification(): Notification;

  send(message: string) {
    const notification = this.createNotification();
    notification.send(message);
  }
}

class EmailFactory extends NotificationFactory {
  createNotification(): Notification {
    return new EmailNotification();
  }
}

class SmsFactory extends NotificationFactory {
  createNotification(): Notification {
    return new SmsNotification();
  }
}

class PushFactory extends NotificationFactory {
  createNotification(): Notification {
    return new PushNotification();
  }
}

const factories: Record<string, NotificationFactory> = {
  email: new EmailFactory(),
  sms: new SmsFactory(),
  push: new PushFactory(),
};

function sendNotification(channel: string, message: string) {
  const factory = factories[channel];
  if (!factory) {
    console.log(`[Error] 不支援的 channel: ${channel}`);
    return;
  }
  factory.send(message);
}

sendNotification("email", "帳號已建立");
sendNotification("sms", "驗證碼：1234");
sendNotification("push", "您有新訊息");
