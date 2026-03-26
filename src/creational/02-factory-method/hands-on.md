# Factory Method Hands-on (TypeScript)

## 練習方式

1. 先閱讀 `.bad.ts`，理解「壞味道」在哪裡
2. 自己嘗試重構成 Factory Method
3. 對照 `.solution.ts` 看差異

```bash
# 執行壞範例
pnpm run run src/creational/02-factory-method/exercise-01-notification.bad.ts

# 執行參考解
pnpm run run src/creational/02-factory-method/exercise-01-notification.solution.ts
```

---

## Exercise 01 — 通知服務 (Notification)

### 情境

系統需要透過不同管道（Email / SMS / Push）發送通知。

### 壞範例：`exercise-01-notification.bad.ts`

`sendNotification` 函式用 `if-else` 直接 `new` 具體類別。  
每新增一個通知管道，就必須修改這個函式 → **違反開放封閉原則（OCP）**。

### 參考解：`exercise-01-notification.solution.ts`

- 定義 `Notification` 介面
- 定義 `NotificationFactory` 抽象類別，內含 `createNotification()` 工廠方法
- 各 channel 對應一個子類別（EmailFactory / SmsFactory / PushFactory）
- `sendNotification` 只依賴抽象介面，**新增 channel 無需修改既有程式碼**

### 執行指令

```bash
pnpm run run src/creational/02-factory-method/exercise-01-notification.bad.ts
pnpm run run src/creational/02-factory-method/exercise-01-notification.solution.ts
```

### 重點

| 面向         | Bad                    | Solution                |
| ------------ | ---------------------- | ----------------------- |
| 新增 channel | 改 `sendNotification`  | 新增一個 Factory 子類別 |
| 耦合度       | 高（直接依賴具體類別） | 低（依賴介面）          |
| 符合 OCP     | ✗                      | ✓                       |

---

## Exercise 02 — 付款處理 (Payment)

### 情境

電商結帳時支援多種付款方式（信用卡 / PayPal / 加密貨幣）。

### 壞範例：`exercise-02-payment.bad.ts`

`checkout` 函式用 `if-else` 直接 `new` 具體付款類別。  
每次新增付款方式都要改 `checkout` → 脆弱且難以測試。

### 參考解：`exercise-02-payment.solution.ts`

- 定義 `Payment` 介面
- 定義 `PaymentProcessor` 抽象類別，內含 `createPayment()` 工廠方法與 `checkout()` 流程
- 各付款方式對應一個 Processor 子類別
- `checkout` 函式查表（Record）後委派給 Processor

### 執行指令

```bash
pnpm run run src/creational/02-factory-method/exercise-02-payment.bad.ts
pnpm run run src/creational/02-factory-method/exercise-02-payment.solution.ts
```

### 重點

| 面向         | Bad                       | Solution                         |
| ------------ | ------------------------- | -------------------------------- |
| 付款邏輯     | 分散於 `checkout` if-else | 封裝在各 Processor 子類別        |
| 新增付款方式 | 改 `checkout`             | 新增 Processor 子類別 + 加入 map |
| 單元測試     | 難以 mock                 | 可替換 Processor 實作            |

---

## Exercise 03 — Logger 工廠 (Logger)

### 情境

系統依環境變數 `LOG_TARGET` 選擇 logger（Console / File / Remote）。  
目前建立邏輯散落在各個 service 中，難以統一替換。

### 壞範例：`exercise-03-logger.bad.ts`

`createLogger` 是個普通函式，各 service 直接呼叫，沒有統一介面。  
若要換掉 logger 實作，必須追查所有呼叫點。

### 參考解：`exercise-03-logger.solution.ts`

- 定義 `Logger` 介面
- 定義 `LoggerFactory` 抽象類別，內含 `createLogger()` 工廠方法
- 各 target 對應一個 Factory 子類別
- `resolveFactory` 集中處理 target→Factory 的對應

### 執行指令

```bash
pnpm run run src/creational/02-factory-method/exercise-03-logger.bad.ts
pnpm run run src/creational/02-factory-method/exercise-03-logger.solution.ts
```

### 重點

| 面向        | Bad                        | Solution                     |
| ----------- | -------------------------- | ---------------------------- |
| Logger 建立 | 散落各 service             | 集中於 Factory 子類別        |
| 替換 target | 追查所有 createLogger 呼叫 | 只改 `resolveFactory` 回傳值 |
| 依賴方向    | 依賴具體類別               | 依賴 `Logger` 介面           |

---

## 自我檢查清單

- [ ] Bad 範例中，新增一個新的 channel / 付款方式 / log target 需要動哪些地方？
- [ ] Solution 中，工廠方法（`createNotification` / `createPayment` / `createLogger`）回傳的是介面還是具體類別？
- [ ] 抽象工廠類別（`NotificationFactory` / `PaymentProcessor` / `LoggerFactory`）的 **非工廠方法**（如 `send` / `checkout` / `getLogger`）有沒有依賴具體實作？
- [ ] 如果要新增一個 Slack 通知 channel，Solution 需要改哪幾個地方？Bad 版本呢？
- [ ] Factory Method 與直接用 `switch/if-else` 建立物件的差異是什麼？
