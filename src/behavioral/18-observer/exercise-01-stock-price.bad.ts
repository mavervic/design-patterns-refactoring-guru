export {};

// 問題：Stock 直接依賴每個訂閱者，新增訂閱者要改 Stock 本身

class PriceDisplay {
  update(price: number) {
    console.log(`[PriceDisplay] 目前股價: NT$${price}`);
  }
}

class PriceAlert {
  update(price: number) {
    if (price > 500) {
      console.log(`[PriceAlert] ⚠️ 股價超過 500！目前: NT$${price}`);
    }
  }
}

class Stock {
  private price = 0;
  private display = new PriceDisplay();
  private alert = new PriceAlert();

  setPrice(price: number) {
    this.price = price;
    // 問題：每次新增訂閱者，都要在這裡手動呼叫
    this.display.update(this.price);
    this.alert.update(this.price);
  }
}

const tsmc = new Stock();
tsmc.setPrice(480);
tsmc.setPrice(520);

console.log("\nTODO: 用 Observer 讓 Stock 不直接依賴訂閱者。\n");
