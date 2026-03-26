# Adapter Hands-on (TypeScript)

## 說明

Adapter（適配器）模式讓不相容的介面能夠協同工作。  
常見情境：第三方 SDK、舊系統遺留 API、多個平台介面不統一。

**壞味道（Bad Smell）**：業務邏輯直接呼叫第三方或舊介面，造成強耦合。  
換供應商 / 升級 SDK 時，所有呼叫點都要修改。

**Adapter 解法**：定義自己的介面，用 Adapter 類別包住外部實作，業務層只依賴自定義介面。

---

## 如何練習

1. 先執行 `.bad.ts`，觀察輸出與程式碼結構
2. **自己嘗試**重構：定義介面 → 寫 Adapter → 讓業務類別依賴介面
3. 執行 `.solution.ts` 對照參考解答，比較差異

---

## Exercise 01 — Payment Gateway

**壞範例**：`OrderService` 直接 `new PayPalSDK()`，金額換算散落在業務邏輯裡。  
**參考解**：定義 `PaymentGateway` 介面，`PayPalAdapter` 負責換算單位並呼叫 SDK。  
**重點**：換成其他金流（Stripe、綠界）只需新增 Adapter，`OrderService` 不動。

```bash
pnpm run run src/structural/06-adapter/exercise-01-payment-gateway.bad.ts
pnpm run run src/structural/06-adapter/exercise-01-payment-gateway.solution.ts
```

---

## Exercise 02 — Logger Adapter

**壞範例**：`UserService` 直接使用 `LegacyLogger.writeLog(severity: number, msg)`，業務層知道舊 API 細節。  
**參考解**：定義 `Logger` 介面（`info/warn/error`），`LegacyLoggerAdapter` 做轉換。  
**重點**：換新 Logger 只需實作新 Adapter，不改 `UserService`。

```bash
pnpm run run src/structural/06-adapter/exercise-02-logger-adapter.bad.ts
pnpm run run src/structural/06-adapter/exercise-02-logger-adapter.solution.ts
```

---

## Exercise 03 — Analytics Adapter

**壞範例**：`UserTracker` 同時知道 Google Analytics 和 Mixpanel 的 API 細節，兩套介面混在一起。  
**參考解**：定義 `AnalyticsAdapter` 介面，分別用 `GoogleAnalyticsAdapter` / `MixpanelAdapter` 包裝，再用 `MultiAnalyticsAdapter` 同時送到多平台。  
**重點**：新增平台只需新增 Adapter，`UserTracker` 完全不知道底層是哪個 SDK。

```bash
pnpm run run src/structural/06-adapter/exercise-03-analytics.bad.ts
pnpm run run src/structural/06-adapter/exercise-03-analytics.solution.ts
```

---

## 自我檢查清單

- [ ] 呼叫端（業務類別）是否只依賴自定義介面，完全不 `import` 或 `new` 第三方 SDK？
- [ ] 第三方 / 舊介面是否只在 Adapter 類別裡出現？
- [ ] 若要換第三方供應商，是否只需新增或替換 Adapter，業務邏輯不動？
- [ ] Adapter 是否只做「介面轉換」，沒有包含業務邏輯？
