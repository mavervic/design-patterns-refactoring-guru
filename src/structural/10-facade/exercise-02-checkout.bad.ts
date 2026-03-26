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

// 問題：呼叫端要知道所有子系統，且步驟順序容易搞錯
const inventory = new InventoryService();
const payment = new PaymentService();
const shipping = new ShippingService();
const notification = new NotificationService();

const productId = "PROD-001";
const orderId = "ORD-001";

if (inventory.checkStock(productId)) {
  const paid = payment.charge(1500, "credit-card");
  if (paid) {
    inventory.reduce(productId);
    shipping.schedule(orderId, "台北市信義區");
    notification.send("user@example.com", `訂單 ${orderId} 已成立`);
  }
}

console.log("\nTODO: 用 Facade 封裝結帳流程，讓呼叫端只需呼叫 checkout()。\n");
