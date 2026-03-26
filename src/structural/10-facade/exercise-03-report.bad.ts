export {};

class QueryDB {
  fetch(reportType: string): object[] {
    console.log(`[QueryDB] 查詢 ${reportType} 資料`);
    return [
      { id: 1, value: 100 },
      { id: 2, value: 200 },
    ];
  }
}

class DataFormatter {
  format(data: object[]): string {
    console.log(`[Formatter] 格式化 ${data.length} 筆資料`);
    return JSON.stringify(data);
  }
}

class PdfRenderer {
  render(content: string): Buffer {
    console.log(`[PDF] 產生 PDF，內容長度: ${content.length}`);
    return Buffer.from(content);
  }
}

class EmailSender {
  send(to: string, pdf: Buffer) {
    console.log(`[Email] 傳送 ${pdf.length} bytes PDF 至 ${to}`);
  }
}

// 問題：呼叫端要知道每一步，且步驟容易出錯
const db = new QueryDB();
const formatter = new DataFormatter();
const pdf = new PdfRenderer();
const email = new EmailSender();

const data = db.fetch("monthly-sales");
const formatted = formatter.format(data);
const pdfBuffer = pdf.render(formatted);
email.send("manager@example.com", pdfBuffer);

console.log("\nTODO: 用 Facade 讓呼叫端只需一行 sendReport() 完成整個流程。\n");
