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

class ReportFacade {
  constructor(
    private db: QueryDB,
    private formatter: DataFormatter,
    private pdfRenderer: PdfRenderer,
    private emailSender: EmailSender,
  ) {}

  sendReport(reportType: string, to: string) {
    console.log(`[Report] 開始產生 ${reportType} 報表...`);
    const data = this.db.fetch(reportType);
    const formatted = this.formatter.format(data);
    const pdf = this.pdfRenderer.render(formatted);
    this.emailSender.send(to, pdf);
    console.log("[Report] 報表已發送完成");
  }
}

const report = new ReportFacade(
  new QueryDB(),
  new DataFormatter(),
  new PdfRenderer(),
  new EmailSender(),
);

report.sendReport("monthly-sales", "manager@example.com");
