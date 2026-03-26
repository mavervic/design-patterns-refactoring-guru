export {};

class CreditCardPayment {
  charge(amount: number) {
    console.log(`[CreditCard] 刷卡 NT$${amount}`);
  }
}

class PayPalPayment {
  charge(amount: number) {
    console.log(`[PayPal] 付款 NT$${amount}`);
  }
}

class CryptoPayment {
  charge(amount: number) {
    console.log(`[Crypto] 加密貨幣付款 NT$${amount}`);
  }
}

function checkout(paymentMethod: string, amount: number) {
  if (paymentMethod === "credit-card") {
    new CreditCardPayment().charge(amount);
  } else if (paymentMethod === "paypal") {
    new PayPalPayment().charge(amount);
  } else if (paymentMethod === "crypto") {
    new CryptoPayment().charge(amount);
  } else {
    console.log(`[Error] 不支援的付款方式: ${paymentMethod}`);
  }
}

checkout("credit-card", 1500);
checkout("paypal", 800);
checkout("crypto", 200);

console.log("\nTODO: 用 Factory Method 讓 checkout 不依賴具體付款類別。\n");
