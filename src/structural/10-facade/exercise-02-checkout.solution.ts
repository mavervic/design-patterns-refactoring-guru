export {};

class InventoryService {
  checkStock(productId: string): boolean {
    console.log(`[Inventory] 檢查庫存: ${productId}`);
    return true;
  }
  reduce(productId: string) {
    console.log(`[Inventory] 扣除庫存: ${productId}`);
  }
}

class PaymentService {
  charge(amount: number, method: string): boolean {
    console.log(`[Payment] 以 ${method} 收款 NT$${amount}`);
    return true;
  }
}

class ShippingService {
  schedule(orderId: string, address: string) {
    console.log(`[Shipping] 訂單 ${orderId} 排程出貨至: ${address}`);
  }
}

class NotificationService {
  send(email: string, msg: string) {
    console.log(`[Notification] 寄信至 ${email}: ${msg}`);
  }
}

class CheckoutFacade {
  constructor(
    private inventory: InventoryService,
    private payment: PaymentService,
    private shipping: ShippingService,
    private notification: NotificationService,
  ) {}

  checkout(opts: {
    productId: string;
    orderId: string;
    amount: number;
    paymentMethod: string;
    address: string;
    email: string;
  }): boolean {
    if (!this.inventory.checkStock(opts.productId)) {
      console.log("[Checkout] 庫存不足，結帳失敗");
      return false;
    }

    if (!this.payment.charge(opts.amount, opts.paymentMethod)) {
      console.log("[Checkout] 付款失敗");
      return false;
    }

    this.inventory.reduce(opts.productId);
    this.shipping.schedule(opts.orderId, opts.address);
    this.notification.send(opts.email, `訂單 ${opts.orderId} 已成立`);
    console.log("[Checkout] 結帳成功！");
    return true;
  }
}

const facade = new CheckoutFacade(
  new InventoryService(),
  new PaymentService(),
  new ShippingService(),
  new NotificationService(),
);

facade.checkout({
  productId: "PROD-001",
  orderId: "ORD-001",
  amount: 1500,
  paymentMethod: "credit-card",
  address: "台北市信義區",
  email: "user@example.com",
});
