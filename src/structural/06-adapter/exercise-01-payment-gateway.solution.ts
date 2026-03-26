export {};

// 模擬 PayPal SDK（第三方 API，無法修改）
class PayPalSDK {
  makePayment(amountInCents: number, currency: string): void {
    console.log(`[PayPalSDK] 付款 ${amountInCents} cents (${currency})`);
  }
}

// 自定義介面（業務層依賴這個）
interface PaymentGateway {
  pay(amountNTD: number): void;
}

// Adapter：包住 PayPalSDK，實作 PaymentGateway
class PayPalAdapter implements PaymentGateway {
  private sdk = new PayPalSDK();

  pay(amountNTD: number): void {
    console.log(
      `[PayPalAdapter] 轉換 NT$${amountNTD} → ${amountNTD * 100} cents`,
    );
    this.sdk.makePayment(amountNTD * 100, "TWD");
  }
}

class OrderService {
  constructor(private gateway: PaymentGateway) {}

  placeOrder(orderId: string, amountNTD: number) {
    console.log(`[Order] 訂單 ${orderId} 金額 NT$${amountNTD}`);
    this.gateway.pay(amountNTD);
  }
}

const gateway = new PayPalAdapter();
new OrderService(gateway).placeOrder("ORD-001", 500);
