export {};

interface DiscountStrategy {
  apply(price: number): number;
}

class MemberDiscount implements DiscountStrategy {
  apply(price: number): number {
    const final = price * 0.9;
    console.log(`[MemberDiscount] 會員 9 折: NT$${price} → NT$${final}`);
    return final;
  }
}

class VipDiscount implements DiscountStrategy {
  apply(price: number): number {
    const final = price * 0.8;
    console.log(`[VipDiscount] VIP 8 折: NT$${price} → NT$${final}`);
    return final;
  }
}

class CouponDiscount implements DiscountStrategy {
  apply(price: number): number {
    const final = Math.max(0, price - 100);
    console.log(`[CouponDiscount] 折扣券 -100: NT$${price} → NT$${final}`);
    return final;
  }
}

class NoDiscount implements DiscountStrategy {
  apply(price: number): number {
    console.log(`[NoDiscount] 無折扣: NT$${price}`);
    return price;
  }
}

class Cart {
  constructor(private discountStrategy: DiscountStrategy) {}

  setStrategy(strategy: DiscountStrategy) {
    this.discountStrategy = strategy;
  }

  checkout(price: number): number {
    return this.discountStrategy.apply(price);
  }
}

const cart = new Cart(new MemberDiscount());
cart.checkout(1000);

cart.setStrategy(new VipDiscount());
cart.checkout(1000);

cart.setStrategy(new CouponDiscount());
cart.checkout(1000);

cart.setStrategy(new NoDiscount());
cart.checkout(1000);
