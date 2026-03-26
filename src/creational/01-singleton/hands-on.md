# Singleton Hands-on (TypeScript)

這份練習會讓你先看到「不使用 Singleton 的問題」，再自己重構成 Singleton，比較差異。

## 如何練習

1. 先跑 `.bad.ts`，觀察輸出。
2. 先不要看 `.solution.ts`，自己在 `.bad.ts` 重構。
3. 跑 `.solution.ts` 對照你的結果。

## Exercise 01: 設定被重複載入

- 壞範例: `exercise-01-config-service.bad.ts`
- 參考解: `exercise-01-config-service.solution.ts`
- 重點: 多個 service 各自 new 設定，造成重複初始化與不一致狀態。

## Exercise 02: DB 連線數暴增

- 壞範例: `exercise-02-db-connection.bad.ts`
- 參考解: `exercise-02-db-connection.solution.ts`
- 重點: 每個 repository 都開新連線；改為唯一連線實例。

## Exercise 03: Rate Limit 形同虛設

- 壞範例: `exercise-03-rate-limiter.bad.ts`
- 參考解: `exercise-03-rate-limiter.solution.ts`
- 重點: 每個 middleware 各自持有 counter，導致全域限制失效。

## 執行指令

在專案根目錄執行：

```bash
pnpm run run src/creational/01-singleton/exercise-01-config-service.bad.ts
pnpm run run src/creational/01-singleton/exercise-01-config-service.solution.ts

pnpm run run src/creational/01-singleton/exercise-02-db-connection.bad.ts
pnpm run run src/creational/01-singleton/exercise-02-db-connection.solution.ts

pnpm run run src/creational/01-singleton/exercise-03-rate-limiter.bad.ts
pnpm run run src/creational/01-singleton/exercise-03-rate-limiter.solution.ts
```

## 自我檢查

- 是否只建立一次共用實例？
- 建構子是否封裝（避免被隨意 `new`）？
- 取得實例是否只能透過 static 存取點？
- 輸出是否從「多次初始化」變成「單次初始化」？
