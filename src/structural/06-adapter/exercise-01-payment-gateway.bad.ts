export {};

// 模擬 PayPal SDK（第三方 API，無法修改）
class PayPalSDK {
  makePayment(amountInCents: number, currency: string): void {
    console.log(`[PayPalSDK] 付款 ${amountInCents} cents (${currency})`);
  }
}

// 問題：OrderService 直接使用 PayPal SDK，換金流供應商要改很多地方
class OrderService {
  private paypal = new PayPalSDK();

  placeOrder(orderId: string, amountNTD: number) {
    console.log(`[Order] 訂單 ${orderId} 金額 NT$${amountNTD}`);
    // 直接呼叫 PayPal SDK，需自己換算金額單位
    this.paypal.makePayment(amountNTD * 100, "TWD");
  }
}

new OrderService().placeOrder("ORD-001", 500);

console.log(
  "\nTODO: 用 Adapter 讓 OrderService 依賴自定義 PaymentGateway 介面，並用 Adapter 包住 PayPalSDK。\n",
);
