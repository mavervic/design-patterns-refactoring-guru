export {};

interface Beverage {
  cost(): number;
  description(): string;
}

class Coffee implements Beverage {
  cost(): number {
    return 50;
  }
  description(): string {
    return "黑咖啡";
  }
}

abstract class BeverageDecorator implements Beverage {
  constructor(protected beverage: Beverage) {}
  abstract cost(): number;
  abstract description(): string;
}

class MilkDecorator extends BeverageDecorator {
  cost(): number {
    return this.beverage.cost() + 20;
  }
  description(): string {
    return this.beverage.description() + " + 牛奶";
  }
}

class SugarDecorator extends BeverageDecorator {
  cost(): number {
    return this.beverage.cost() + 10;
  }
  description(): string {
    return this.beverage.description() + " + 糖";
  }
}

class WhipDecorator extends BeverageDecorator {
  cost(): number {
    return this.beverage.cost() + 15;
  }
  description(): string {
    return this.beverage.description() + " + 奶泡";
  }
}

let drink: Beverage = new Coffee();
console.log(`[Order] ${drink.description()} = NT$${drink.cost()}`);

drink = new MilkDecorator(drink);
console.log(`[Order] ${drink.description()} = NT$${drink.cost()}`);

drink = new SugarDecorator(drink);
console.log(`[Order] ${drink.description()} = NT$${drink.cost()}`);

drink = new WhipDecorator(drink);
console.log(`[Order] ${drink.description()} = NT$${drink.cost()}`);
