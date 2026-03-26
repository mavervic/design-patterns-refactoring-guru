export {};

interface Subject {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(): void;
}

interface Observer {
  update(orderId: string): void;
}

class EmailService implements Observer {
  update(orderId: string) {
    console.log(`[Email] 訂單確認信已寄出 (orderId: ${orderId})`);
  }
}

class InventoryService implements Observer {
  update(orderId: string) {
    console.log(`[Inventory] 訂單 ${orderId} 庫存已扣除`);
  }
}

class LogisticsService implements Observer {
  update(orderId: string) {
    console.log(`[Logistics] 訂單 ${orderId} 已排程出貨`);
  }
}

class OrderService implements Subject {
  private orderId: string = "";
  private observers = new Set<Observer>();
  subscribe(observer: Observer): void {
    this.observers.add(observer);
  }
  unsubscribe(observer: Observer): void {
    this.observers.delete(observer);
  }
  notify(): void {
    this.observers.forEach((o) => {
      o.update(this.orderId);
    });
  }

  placeOrder(orderId: string) {
    console.log(`[Order] 訂單 ${orderId} 成立`);
    this.orderId = orderId;
    // 問題：每加一個 side-effect，就要改 OrderService
    this.notify();
    // this.email.sendConfirmation(orderId);
    // this.inventory.reduce(orderId);
    // this.logistics.schedule(orderId);
  }
}

const order$ = new OrderService();
const email = new EmailService();
const inventory = new InventoryService();
const logistics = new LogisticsService();

order$.subscribe(email);
order$.subscribe(inventory);
order$.subscribe(logistics);

order$.placeOrder("ORD-001");

// console.log("\nTODO: 用 Observer 讓 OrderService 不直接依賴下游 service。\n");
