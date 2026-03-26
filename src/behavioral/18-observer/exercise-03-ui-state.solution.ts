export {};

interface CartObserver {
  onCartChanged(count: number, total: number): void;
}

class Cart {
  private items: { name: string; price: number }[] = [];
  private observers: CartObserver[] = [];

  subscribe(observer: CartObserver) {
    this.observers.push(observer);
  }

  add(name: string, price: number) {
    this.items.push({ name, price });
    this.notify();
  }

  private notify() {
    const count = this.items.length;
    const total = this.items.reduce((s, i) => s + i.price, 0);
    for (const o of this.observers) {
      o.onCartChanged(count, total);
    }
  }
}

class CountBadge implements CartObserver {
  onCartChanged(count: number) {
    console.log(`[CountBadge] 購物車數量: ${count}`);
  }
}

class TotalLabel implements CartObserver {
  onCartChanged(_count: number, total: number) {
    console.log(`[TotalLabel] 合計: NT$${total}`);
  }
}

class CheckoutButton implements CartObserver {
  onCartChanged(count: number) {
    console.log(`[CheckoutButton] 結帳按鈕: ${count > 0 ? "啟用" : "停用"}`);
  }
}

const cart = new Cart();
cart.subscribe(new CountBadge());
cart.subscribe(new TotalLabel());
cart.subscribe(new CheckoutButton());

cart.add("耳機", 2000);
cart.add("鍵盤", 3500);
