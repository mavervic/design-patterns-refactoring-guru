export {};

function calculateDiscount(price: number, discountType: string): number {
  let finalPrice = price;
  if (discountType === "member") {
    finalPrice = price * 0.9;
    console.log(`[MemberDiscount] 會員 9 折: NT$${price} → NT$${finalPrice}`);
  } else if (discountType === "vip") {
    finalPrice = price * 0.8;
    console.log(`[VipDiscount] VIP 8 折: NT$${price} → NT$${finalPrice}`);
  } else if (discountType === "coupon") {
    finalPrice = Math.max(0, price - 100);
    console.log(`[CouponDiscount] 折扣券 -100: NT$${price} → NT$${finalPrice}`);
  } else {
    console.log(`[NoDiscount] 無折扣: NT$${price}`);
  }
  return finalPrice;
}

calculateDiscount(1000, "member");
calculateDiscount(1000, "vip");
calculateDiscount(1000, "coupon");
calculateDiscount(1000, "none");

console.log("\nTODO: 用 Strategy 讓折扣策略可自由替換，且不修改 Cart 本體。\n");
