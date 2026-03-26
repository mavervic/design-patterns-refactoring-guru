# Strategy Hands-on (TypeScript)

## 說明

本練習示範 **Strategy 模式** 的核心概念：將演算法封裝成獨立的策略類別，讓 Context 可以在執行期間動態切換，而不需修改本體。

壞味道（Bad Smell）：大量 `if-else` 或 `switch` 根據字串／旗標選擇演算法，每次新增演算法就要改同一個函式。

---

## 如何練習

1. **跑壞範例**，觀察 if-else 結構與問題所在
2. **自己重構**：定義 Strategy 介面，把每個分支抽成獨立的 class，讓 Context 依賴介面而非實作
3. **對照 solution**，確認思路是否一致

```bash
# 跑壞範例
pnpm run run src/behavioral/20-strategy/exercise-01-sort.bad.ts
pnpm run run src/behavioral/20-strategy/exercise-02-discount.bad.ts
pnpm run run src/behavioral/20-strategy/exercise-03-auth.bad.ts

# 跑參考解答
pnpm run run src/behavioral/20-strategy/exercise-01-sort.solution.ts
pnpm run run src/behavioral/20-strategy/exercise-02-discount.solution.ts
pnpm run run src/behavioral/20-strategy/exercise-03-auth.solution.ts
```

---

## Exercise 01 — 排序策略 (Sort Strategy)

### 壞範例重點

- `sort(data, strategy)` 函式內有三個 `if-else`，新增排序法需改動函式本體
- 排序邏輯與選擇邏輯耦合在一起，難以單獨測試

### 參考解重點

- 定義 `SortStrategy` 介面，讓 `BubbleSort`、`QuickSort`、`NativeSort` 各自實作
- `Sorter` 依賴 `SortStrategy`，並提供 `setStrategy()` 動態切換
- 新增排序法只需新增一個 class，不改 `Sorter`

---

## Exercise 02 — 折扣策略 (Discount Strategy)

### 壞範例重點

- `calculateDiscount(price, discountType)` 內多個 `if-else`，新增折扣方式需改核心函式
- 各折扣邏輯散落在同一大函式，業務邏輯難以複用

### 參考解重點

- 定義 `DiscountStrategy` 介面（`apply(price): number`）
- 各折扣（Member、VIP、Coupon、NoDiscount）各自實作
- `Cart` 持有策略，`checkout()` 只呼叫 `strategy.apply(price)`，折扣切換靠 `setStrategy()`

---

## Exercise 03 — 認證策略 (Auth Strategy)

### 壞範例重點

- `authenticate(method, credential)` 以 `if-else` 選認證方式，新增 OAuth / Biometric 就要改這個函式
- 認證邏輯與選擇邏輯綁死，難以做單元測試

### 參考解重點

- 定義 `AuthStrategy` 介面（`authenticate(credential): boolean`）
- `PasswordAuth`、`TokenAuth`、`OtpAuth` 各自封裝驗證邏輯
- `AuthService` 依賴介面，`login()` 委派給策略，可動態切換認證方式

---

## 自我檢查清單

- [ ] 是否消除了 `if-else` / `switch` 來選擇演算法？
- [ ] 新增一種演算法是否**不需修改** Context（Sorter / Cart / AuthService）？
- [ ] Strategy 介面是否足夠抽象，讓不同實作可以互換？
- [ ] Context 是否只依賴介面而不依賴具體策略類別？
- [ ] 是否可以在執行期間（runtime）動態切換策略？
