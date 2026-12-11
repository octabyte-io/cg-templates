---
apps:
  gotenberg:
    fit: "Does DocRaptor's main job on your own server: your code sends HTML with its images and styles, a link or Markdown, and gets a PDF back with your paper size, margins, headers and footers. It also converts Word, Excel and PowerPoint files, merges, signs and watermarks PDFs, and makes PDF/A files. It prints with Chrome rather than the Prince engine, so advanced print CSS such as complex page flows may need rework, it makes no Excel files from HTML, and there is no uptime guarantee or support desk."
    import: no
moving: |
  There is no data to move, only code to change. Gotenberg's API is its own, so rewrite each call that sent a document to DocRaptor to post the HTML and its files to your Gotenberg address, with the username gotenberg and the password Cloudgate created. Check your print styles in Chrome, since Prince-only CSS features won't apply, and compare a few real documents side by side before you switch over.
faq:
  - q: "Does Gotenberg support print CSS like DocRaptor?"
    a: "Partly. Chrome handles page size, margins, page breaks, and headers and footers, but not every print feature of the Prince engine behind DocRaptor, such as some advanced page flows, so complex layouts may need changes."
  - q: "Is there a limit on documents with Gotenberg?"
    a: "No. Gotenberg has no plans, credits or document limits; how many PDFs you make depends only on your server."
  - q: "Can Gotenberg make Excel files like DocRaptor?"
    a: "No. Gotenberg turns HTML and Office files into PDFs and page images; it does not create spreadsheets from HTML."
developer: "Yes, or someone comfortable with a workflow tool. Gotenberg has no screen: your own software, or a tool such as n8n, sends it files over its API and gets PDFs back, just as it called DocRaptor. Cloudgate installs it and gives it a secure web address, but connecting it to your software is a developer's job."
---

DocRaptor is a hosted API that turns HTML into PDF and Excel files, built on the Prince PDF engine, which is known for its print-CSS support. It is sold on monthly plans priced by the number of documents, with a small free plan and free test documents.

Teams look for a DocRaptor alternative when the number of invoices, reports or contracts they make pushes them into bigger plans, or when they would rather not send customer documents to an outside service. Gotenberg makes PDFs on your own server with no fee per document, and also converts Office files and edits PDFs.
