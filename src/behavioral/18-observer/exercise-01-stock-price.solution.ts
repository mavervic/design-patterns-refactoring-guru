export {};

interface Observer {
  update(price: number): void;
}

interface Subject {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(): void;
}

class Stock implements Subject {
  private observers: Observer[] = [];
  private price = 0;

  subscribe(observer: Observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer) {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify() {
    for (const o of this.observers) {
      o.update(this.price);
    }
  }

  setPrice(price: number) {
    this.price = price;
    this.notify();
  }
}

class PriceDisplay implements Observer {
  update(price: number) {
    console.log(`[PriceDisplay] 目前股價: NT$${price}`);
  }
}

class PriceAlert implements Observer {
  update(price: number) {
    if (price > 500) {
      console.log(`[PriceAlert] ⚠️ 股價超過 500！目前: NT$${price}`);
    }
  }
}

const tsmc = new Stock();
tsmc.subscribe(new PriceDisplay());
tsmc.subscribe(new PriceAlert());

tsmc.setPrice(480);
tsmc.setPrice(520);
