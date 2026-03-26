export {};

class Cart {
  private items: { name: string; price: number }[] = [];

  add(name: string, price: number) {
    this.items.push({ name, price });
  }

  getCount() {
    return this.items.length;
  }
  getTotal() {
    return this.items.reduce((s, i) => s + i.price, 0);
  }
}

class CountBadge {
  render(cart: Cart) {
    console.log(`[CountBadge] 購物車數量: ${cart.getCount()}`);
  }
}

class TotalLabel {
  render(cart: Cart) {
    console.log(`[TotalLabel] 合計: NT$${cart.getTotal()}`);
  }
}

class CheckoutButton {
  render(cart: Cart) {
    const enabled = cart.getCount() > 0;
    console.log(`[CheckoutButton] 結帳按鈕: ${enabled ? "啟用" : "停用"}`);
  }
}

// 問題：每次 cart 改變，都要手動呼叫每個元件的 render
const cart = new Cart();
const badge = new CountBadge();
const total = new TotalLabel();
const btn = new CheckoutButton();

cart.add("耳機", 2000);
badge.render(cart);
total.render(cart);
btn.render(cart);

cart.add("鍵盤", 3500);
badge.render(cart);
total.render(cart);
btn.render(cart);

console.log("\nTODO: 用 Observer 讓 cart 狀態改變時自動通知各 UI 元件。\n");
