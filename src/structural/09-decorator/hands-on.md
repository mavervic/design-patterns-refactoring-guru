# Decorator Hands-on (TypeScript)

## 說明

Decorator 模式讓你可以用**組合**取代**繼承**，動態地為物件新增行為。  
本練習的壞味道主要是：**繼承爆炸（Inheritance Explosion）** — 每多一種功能組合，就要多一個子類別。

練習流程：

1. 先跑 `.bad.ts`，觀察問題
2. 自己嘗試重構
3. 跑 `.solution.ts` 對照參考解

---

## Exercise 01 — 咖啡配料（Coffee Condiment）

### 壞範例說明

`exercise-01-coffee.bad.ts`

- 每種配料組合都要一個子類別：`CoffeeWithMilk`、`CoffeeWithSugar`、`CoffeeWithMilkAndSugar`…
- 若有 5 種配料，最多需要 $2^5 = 32$ 個子類別
- 新增配料 → 必須修改繼承階層

### 參考解說明

`exercise-01-coffee.solution.ts`

- 定義 `Beverage` 介面與 `BeverageDecorator` 抽象類別
- 每種配料（`MilkDecorator`、`SugarDecorator`、`WhipDecorator`）是獨立的 Decorator
- 可任意疊加，順序任選，不需新增子類別

### 執行指令

```bash
pnpm run run src/structural/09-decorator/exercise-01-coffee.bad.ts
pnpm run run src/structural/09-decorator/exercise-01-coffee.solution.ts
```

---

## Exercise 02 — HTTP Client 功能疊加

### 壞範例說明

`exercise-02-http-client.bad.ts`

- logging、retry、auth header 全部邏輯硬塞進同一個 `HttpClient` class
- 無法單獨開啟或關閉其中一項功能
- 功能越多，class 越臃腫，測試也越困難

### 參考解說明

`exercise-02-http-client.solution.ts`

- `BaseHttpClient` 只負責最基本的 HTTP 請求
- `LoggingDecorator`、`AuthDecorator`、`RetryDecorator` 各自獨立
- 可以根據需求自由組合：只要 logging？只要 retry？都行

### 執行指令

```bash
pnpm run run src/structural/09-decorator/exercise-02-http-client.bad.ts
pnpm run run src/structural/09-decorator/exercise-02-http-client.solution.ts
```

---

## Exercise 03 — Logger 功能組合

### 壞範例說明

`exercise-03-logger.bad.ts`

- `Logger` 用 `withTimestamp`、`prefix`、`uppercase` 等 boolean flag 控制行為
- 新增功能就要加 constructor 參數，呼叫端組合越多越難讀
- 違反開放封閉原則（OCP）：加功能必須改 class

### 參考解說明

`exercise-03-logger.solution.ts`

- `ConsoleLogger` 只負責最基本的輸出
- `TimestampDecorator`、`PrefixDecorator`、`UppercaseDecorator` 各自獨立
- 疊加順序決定輸出格式，非常靈活

### 執行指令

```bash
pnpm run run src/structural/09-decorator/exercise-03-logger.bad.ts
pnpm run run src/structural/09-decorator/exercise-03-logger.solution.ts
```

---

## 自我檢查清單

- [ ] 是否用**組合（composition）**取代**繼承（inheritance）**？
- [ ] 新增行為時，是否**不需要修改原始類別**？
- [ ] 多個 Decorator 是否可以**任意順序疊加**？
- [ ] 每個 Decorator 是否**只負責一件事**（單一職責）？
- [ ] 移除某個 Decorator 後，其餘功能是否**不受影響**？
