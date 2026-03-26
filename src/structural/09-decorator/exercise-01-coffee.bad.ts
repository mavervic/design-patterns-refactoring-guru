export {};

// 問題：每加一種配料，就要多一堆子類別（繼承爆炸）
class Coffee {
  cost(): number {
    return 50;
  }
  description(): string {
    return "黑咖啡";
  }
}

class CoffeeWithMilk extends Coffee {
  cost(): number {
    return super.cost() + 20;
  }
  description(): string {
    return super.description() + " + 牛奶";
  }
}

class CoffeeWithSugar extends Coffee {
  cost(): number {
    return super.cost() + 10;
  }
  description(): string {
    return super.description() + " + 糖";
  }
}

class CoffeeWithMilkAndSugar extends Coffee {
  cost(): number {
    return super.cost() + 20 + 10;
  }
  description(): string {
    return super.description() + " + 牛奶 + 糖";
  }
}

const c1 = new Coffee();
console.log(`[Order] ${c1.description()} = NT$${c1.cost()}`);

const c2 = new CoffeeWithMilk();
console.log(`[Order] ${c2.description()} = NT$${c2.cost()}`);

const c3 = new CoffeeWithMilkAndSugar();
console.log(`[Order] ${c3.description()} = NT$${c3.cost()}`);

console.log("\nTODO: 用 Decorator 讓配料可以任意組合，不需要新增子類別。\n");
