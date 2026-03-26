export {};

class EmailService {
  sendConfirmation(orderId: string) {
    console.log(`[Email] 訂單確認信已寄出 (orderId: ${orderId})`);
  }
}

class InventoryService {
  reduce(orderId: string) {
    console.log(`[Inventory] 訂單 ${orderId} 庫存已扣除`);
  }
}

class LogisticsService {
  schedule(orderId: string) {
    console.log(`[Logistics] 訂單 ${orderId} 已排程出貨`);
  }
}

class OrderService {
  private email = new EmailService();
  private inventory = new InventoryService();
  private logistics = new LogisticsService();

  placeOrder(orderId: string) {
    console.log(`[Order] 訂單 ${orderId} 成立`);
    // 問題：每加一個 side-effect，就要改 OrderService
    this.email.sendConfirmation(orderId);
    this.inventory.reduce(orderId);
    this.logistics.schedule(orderId);
  }
}

new OrderService().placeOrder("ORD-001");

console.log("\nTODO: 用 Observer 讓 OrderService 不直接依賴下游 service。\n");
