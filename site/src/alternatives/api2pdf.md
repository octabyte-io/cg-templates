---
apps:
  gotenberg:
    fit: "The closest match in the catalogue: like Api2Pdf, Gotenberg prints web pages with Chrome and converts Word, Excel and PowerPoint files with LibreOffice, and it merges, splits and watermarks PDFs, on your own server. It adds signing, password protection and PDF/A files. It has no wkhtmltopdf engine or barcode endpoint, its API is its own, and you run and scale the server yourself."
    import: no
moving: |
  There is no data to move, only code to change. Rewrite each Api2Pdf call to post the link, HTML or Office file to the matching Gotenberg route at your Gotenberg address, with the username gotenberg and the password Cloudgate created. Jobs that used wkhtmltopdf will print with Chrome instead, so check their layout. Test a few real documents, then switch your code over.
faq:
  - q: "Does Gotenberg use the same engines as Api2Pdf?"
    a: "Mostly. Both use Chrome for web pages and LibreOffice for Office files. Gotenberg has no wkhtmltopdf engine, so documents made with it print through Chrome instead."
  - q: "Does Gotenberg charge for bandwidth or computing time?"
    a: "No. Gotenberg is free and open source under the MIT licence, so there is no usage fee; you pay only for your server."
developer: "Yes, or someone comfortable with a workflow tool. Gotenberg has no screen: your own software, or a tool such as n8n, sends it files over its API and gets PDFs back, just as it called Api2Pdf. Cloudgate installs it and gives it a secure web address, but connecting it to your software is a developer's job."
---

Api2Pdf is a hosted REST API for making PDFs, with endpoints for headless Chrome, wkhtmltopdf and LibreOffice, plus merging, watermarks and barcodes. It charges a monthly base fee plus the bandwidth and computing time each request uses.

Teams look for an Api2Pdf alternative when they would rather keep documents on their own servers, or want a fixed cost instead of paying for each request. Gotenberg runs the same kinds of engines on your own server, with no usage fee.
