# Facade Hands-on (TypeScript)

## 說明

Facade（外觀）模式提供一個統一的介面，對外隱藏子系統的複雜度。  
呼叫端只需與 Facade 溝通，不需要知道背後有哪些子系統、呼叫順序為何。

本練習的目標：

1. 先跑壞範例，觀察呼叫端直接操作多個子系統的問題
2. 自己動手重構成 Facade
3. 對照參考解答，比較差異

---

## 如何練習

```
1. 跑 bad 版本，觀察輸出與程式結構
2. 在 bad 檔案中自己加入 Facade class，將呼叫端改成只呼叫 Facade
3. 跑 solution 版本，對照自己的實作
```

---

## Exercise 01 — 家庭劇院 (Home Theater)

**壞範例**：`exercise-01-home-theater.bad.ts`  
**參考解**：`exercise-01-home-theater.solution.ts`

**情境**：看電影需要手動操作燈光、音響、投影機、播放器，每個步驟分散在呼叫端，順序容易出錯。

**重點說明**：

- 呼叫端必須知道 `Lights`、`Amplifier`、`Projector`、`StreamingPlayer` 四個子系統
- 步驟順序若錯（例如先播放再開機）會產生問題
- Facade (`HomeTheaterFacade`) 將「看電影」和「結束電影」封裝成兩個方法

**執行指令**：

```bash
pnpm run run src/structural/10-facade/exercise-01-home-theater.bad.ts
pnpm run run src/structural/10-facade/exercise-01-home-theater.solution.ts
```

---

## Exercise 02 — 電商結帳 (Checkout)

**壞範例**：`exercise-02-checkout.bad.ts`  
**參考解**：`exercise-02-checkout.solution.ts`

**情境**：電商結帳流程需要依序操作庫存、付款、出貨、通知，全部邏輯散落在呼叫端。

**重點說明**：

- 呼叫端需要知道 `InventoryService`、`PaymentService`、`ShippingService`、`NotificationService`
- 錯誤處理（庫存不足、付款失敗）也混雜在呼叫端
- Facade (`CheckoutFacade`) 將整個結帳流程封裝成一個 `checkout()` 方法

**執行指令**：

```bash
pnpm run run src/structural/10-facade/exercise-02-checkout.bad.ts
pnpm run run src/structural/10-facade/exercise-02-checkout.solution.ts
```

---

## Exercise 03 — 報表產生 (Report)

**壞範例**：`exercise-03-report.bad.ts`  
**參考解**：`exercise-03-report.solution.ts`

**情境**：產生並寄送報表，需依序查詢 DB、格式化資料、產生 PDF、寄送 Email，步驟全在呼叫端。

**重點說明**：

- 呼叫端需要知道 `QueryDB`、`DataFormatter`、`PdfRenderer`、`EmailSender` 四個子系統
- 每個步驟的回傳值要正確傳給下一步，出錯點多
- Facade (`ReportFacade`) 將整個流程封裝成一個 `sendReport()` 方法

**執行指令**：

```bash
pnpm run run src/structural/10-facade/exercise-03-report.bad.ts
pnpm run run src/structural/10-facade/exercise-03-report.solution.ts
```

---

## 自我檢查清單

- [ ] 呼叫端是否只跟 Facade 溝通，不直接接觸子系統？
- [ ] 子系統（Lights、PaymentService 等）是否對呼叫端完全隱藏？
- [ ] 若新增一個子系統（例如新增 `SubtitleService`），呼叫端的程式碼是否不需要修改？
- [ ] Facade 是否只是薄薄一層的協調者，子系統本身仍保有自己的職責？
- [ ] Facade 是否讓呼叫端程式碼變得更簡潔、更容易閱讀？
