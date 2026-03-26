export {};

interface Payment {
  charge(amount: number): void;
}

class CreditCardPayment implements Payment {
  charge(amount: number) {
    console.log(`[CreditCard] 刷卡 NT$${amount}`);
  }
}

class PayPalPayment implements Payment {
  charge(amount: number) {
    console.log(`[PayPal] 付款 NT$${amount}`);
  }
}

class CryptoPayment implements Payment {
  charge(amount: number) {
    console.log(`[Crypto] 加密貨幣付款 NT$${amount}`);
  }
}

abstract class PaymentProcessor {
  abstract createPayment(): Payment;

  checkout(amount: number) {
    const payment = this.createPayment();
    payment.charge(amount);
  }
}

class CreditCardProcessor extends PaymentProcessor {
  createPayment(): Payment {
    return new CreditCardPayment();
  }
}

class PayPalProcessor extends PaymentProcessor {
  createPayment(): Payment {
    return new PayPalPayment();
  }
}

class CryptoProcessor extends PaymentProcessor {
  createPayment(): Payment {
    return new CryptoPayment();
  }
}

const processors: Record<string, PaymentProcessor> = {
  "credit-card": new CreditCardProcessor(),
  paypal: new PayPalProcessor(),
  crypto: new CryptoProcessor(),
};

function checkout(paymentMethod: string, amount: number) {
  const processor = processors[paymentMethod];
  if (!processor) {
    console.log(`[Error] 不支援的付款方式: ${paymentMethod}`);
    return;
  }
  processor.checkout(amount);
}

checkout("credit-card", 1500);
checkout("paypal", 800);
checkout("crypto", 200);
