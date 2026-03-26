# Observer Hands-on (TypeScript)

## 說明

本練習採用「先看壞味道，再自己重構成 Observer，最後對照 solution」的學習流程。

透過三個真實情境，你將體會到：

- **Bad**：Subject（發布者）直接依賴每個 Observer（訂閱者），新增訂閱者就要改 Subject 本身。
- **Solution**：Subject 只依賴 Observer 介面，訂閱者可以任意增減，Subject 完全不需要修改（符合開閉原則）。

---

## 如何練習

1. **跑 bad** — 觀察輸出，閱讀 `TODO` 提示與程式碼中的問題註解
2. **自己改** — 複製 bad 檔，嘗試自行重構成 Observer Pattern
3. **對照 solution** — 跑 solution，比較輸出與架構差異

---

## Exercise 01 — 股票價格通知 (Stock Price)

### 壞味道

`Stock` 直接持有 `PriceDisplay` 與 `PriceAlert` 的實例，每次新增訂閱者都要修改 `Stock.setPrice()`。

```bash
pnpm run run src/behavioral/18-observer/exercise-01-stock-price.bad.ts
```

### 參考解

`Stock` 只依賴 `Observer` 介面，訂閱者可隨時 `subscribe` / `unsubscribe`，Stock 本身不需修改。

```bash
pnpm run run src/behavioral/18-observer/exercise-01-stock-price.solution.ts
```

### 重點

- 定義 `Observer` 介面（`update(price: number): void`）
- `Subject` 介面提供 `subscribe` / `unsubscribe` / `notify`
- `Stock` 持有 `Observer[]`，`setPrice` 只需呼叫 `notify()`
- 新增 `PriceLogger`、`PriceChart` 等訂閱者，**完全不改 Stock**

---

## Exercise 02 — 電商訂單事件匯流排 (Event Bus)

### 壞味道

`OrderService.placeOrder()` 直接呼叫 `EmailService`、`InventoryService`、`LogisticsService`，每加一個 side-effect 就要改 `OrderService`。

```bash
pnpm run run src/behavioral/18-observer/exercise-02-event-bus.bad.ts
```

### 參考解

`OrderService` 只依賴 `OrderObserver` 介面，下游 service 各自實作介面並 `subscribe`。

```bash
pnpm run run src/behavioral/18-observer/exercise-02-event-bus.solution.ts
```

### 重點

- 定義 `OrderObserver` 介面（`onOrderPlaced(orderId: string): void`）
- `OrderService` 維護 `observers: OrderObserver[]`，`placeOrder` 結束後統一 notify
- Email / Inventory / Logistics 各自實作介面，互不知曉彼此的存在
- 將來新增 `AnalyticsService`，只需實作介面並 subscribe，**不動 OrderService**

---

## Exercise 03 — 購物車 UI 狀態同步 (UI State)

### 壞味道

購物車 `add()` 後，呼叫端必須手動呼叫 `badge.render(cart)`、`total.render(cart)`、`btn.render(cart)`，容易遺漏且耦合高。

```bash
pnpm run run src/behavioral/18-observer/exercise-03-ui-state.bad.ts
```

### 參考解

`Cart` 狀態改變時，自動 notify 所有已訂閱的 UI 元件，呼叫端只需 `cart.add()`。

```bash
pnpm run run src/behavioral/18-observer/exercise-03-ui-state.solution.ts
```

### 重點

- 定義 `CartObserver` 介面（`onCartChanged(count: number, total: number): void`）
- `Cart.add()` 結束後呼叫私有 `notify()`，傳入最新 count 與 total
- `CountBadge` / `TotalLabel` / `CheckoutButton` 各自實作介面
- 呼叫端完全不需要知道有哪些 UI 元件存在

---

## 自我檢查清單

- [ ] 我能說出 Observer Pattern 的三個角色：Subject、Observer、ConcreteObserver
- [ ] `notify()` 應該在 Subject 內部呼叫，而非由外部觸發
- [ ] `unsubscribe` 正確使用 filter 移除特定 observer
- [ ] 新增一個 ConcreteObserver 時，Subject 的程式碼**完全不需要改動**
- [ ] Observer 介面方法命名語意清晰（`update`、`onOrderPlaced`、`onCartChanged`）
