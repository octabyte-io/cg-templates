---
apps:
  gotenberg:
    fit: "Does PDFShift's job on your own server: send a link or your own HTML and a real Chrome browser prints it to PDF with your paper size, margins, headers and footers, or takes a screenshot of the page. It also converts Word, Excel and PowerPoint files, merges, splits, signs and watermarks PDFs, and can deliver a finished file to a webhook. Its API is its own, each request has 30 seconds by default, and there is no hosted service or uptime guarantee."
    import: no
moving: |
  There is no data to move, only code to change. Rewrite each request that called PDFShift so it sends the link or HTML to your Gotenberg address, with the username gotenberg and the password Cloudgate created, and map options such as paper size and margins to Gotenberg's form fields. Test a few real documents, then switch your code over.
faq:
  - q: "Does Gotenberg use credits like PDFShift?"
    a: "No. Gotenberg has no credits, plans or file-size counting; how many PDFs you make depends only on your server."
  - q: "Can Gotenberg take screenshots of web pages?"
    a: "Yes. Besides PDFs, it takes screenshots of web pages and turns PDF pages into images."
developer: "Yes, or someone comfortable with a workflow tool. Gotenberg has no screen: your own software, or a tool such as n8n, sends it pages over its API and gets PDFs back, just as it called PDFShift. Cloudgate installs it and gives it a secure web address, but connecting it to your software is a developer's job."
---

PDFShift is a hosted API that turns web pages and HTML into PDFs and screenshots. It charges in monthly credits, one for each document per 5 MB it produces, with a small free allowance.

Teams look for a PDFShift alternative when their volume of documents outgrows the plans, or when the pages they convert hold customer data they would rather keep in-house. Gotenberg prints pages to PDF on your own server with no credits, and also converts Office files and edits PDFs.
