export {};

interface OrderObserver {
  onOrderPlaced(orderId: string): void;
}

class OrderService {
  private observers: OrderObserver[] = [];

  subscribe(observer: OrderObserver) {
    this.observers.push(observer);
  }

  placeOrder(orderId: string) {
    console.log(`[Order] 訂單 ${orderId} 成立`);
    for (const o of this.observers) {
      o.onOrderPlaced(orderId);
    }
  }
}

class EmailService implements OrderObserver {
  onOrderPlaced(orderId: string) {
    console.log(`[Email] 訂單確認信已寄出 (orderId: ${orderId})`);
  }
}

class InventoryService implements OrderObserver {
  onOrderPlaced(orderId: string) {
    console.log(`[Inventory] 訂單 ${orderId} 庫存已扣除`);
  }
}

class LogisticsService implements OrderObserver {
  onOrderPlaced(orderId: string) {
    console.log(`[Logistics] 訂單 ${orderId} 已排程出貨`);
  }
}

const orderService = new OrderService();
orderService.subscribe(new EmailService());
orderService.subscribe(new InventoryService());
orderService.subscribe(new LogisticsService());

orderService.placeOrder("ORD-001");
