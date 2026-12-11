---
app: gotenberg
vs: docraptor
vsUrl: https://docraptor.com/
title: "Gotenberg vs DocRaptor: price, PDFs and hosting"
description: "Gotenberg vs DocRaptor: Gotenberg is a free, self-hosted HTML and Office to PDF API; DocRaptor is a hosted Prince API priced by documents a month."
lede: "Gotenberg or DocRaptor comes down to cost and print quality: Gotenberg is a free, open-source PDF API that runs on your own server with no fee per document, while DocRaptor is a hosted API on the Prince engine, priced by documents a month. Gotenberg suits teams that make many invoices or reports and also need Office files and PDF editing. DocRaptor suits teams with complex print layouts, Excel output or a need for an uptime guarantee and support."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no document limit; you pay only for the server"
    vs: "Free for 5 documents a month; paid plans from $15 a month for 125 to $1,000 for 40,000"
  - label: Hosting
    app: "On your own server; there is no hosted service"
    vs: "DocRaptor's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Rendering engine
    app: "Chrome for web pages, HTML and Markdown; LibreOffice for Office files"
    vs: "Prince, built for print CSS"
  - label: What goes in and out
    app: "HTML, links, Markdown and Word, Excel or PowerPoint files in; PDFs and page images out"
    vs: "HTML, CSS and JavaScript in; PDF, XLS or XLSX out"
  - label: PDF editing
    app: "Merge, split, rotate, watermark, sign, encrypt, redact and fill forms"
    vs: "Encryption and passwords on the PDFs it makes"
  - label: PDF/A and accessibility
    app: "Checks and fixes PDF/A and PDF/UA files; builds Factur-X and ZUGFeRD invoices"
    vs: "PDF/A, PDF/UA and PDF/X profiles, plus tagging for accessibility"
  - label: Support and uptime
    app: "Community help; you run the server"
    vs: "99.99% uptime guarantee; email or chat support on weekdays"
chooseApp:
  - "You make many PDFs: Gotenberg has no plans, credits or document limits, so the cost stays the cost of your server."
  - "You want invoices, contracts and reports to stay on your own server instead of a third party's."
  - "You need Word, Excel or PowerPoint files turned into PDFs, not only HTML."
  - "You want to merge, split, sign, watermark or redact PDFs through the same API."
  - "You want MIT-licensed open-source code with no paid edition."
chooseVs:
  - "Your documents rely on advanced print CSS: DocRaptor uses Prince, which handles complex page layouts better than Chrome."
  - "You need Excel files made from HTML, which DocRaptor creates and Gotenberg does not."
  - "You want a managed service with a 99.99% uptime guarantee, support and SOC 2 and HIPAA claims instead of running a server."
  - "You make only a few documents a month, so a small plan costs less than the time spent running a server."
  - "You want PDFs hosted for you at a link to share, which DocRaptor offers as a paid add-on."
moving: "There is no data to move, only code to change. Gotenberg's API is its own, so each call that sent HTML to DocRaptor must be rewritten to post the HTML and its images and styles to your Gotenberg address, with the username gotenberg and the password Cloudgate created. Prince-only print CSS will not apply in Chrome, so check your templates and compare a few real documents side by side before you switch. Excel output and DocRaptor's hosted document links have no equivalent; Gotenberg's webhooks can upload finished PDFs to storage you choose."
faq:
  - q: Is Gotenberg better than DocRaptor?
    a: "Gotenberg is better than DocRaptor for teams that make many PDFs, want them made on their own server and also need Office conversion or PDF editing, since Gotenberg has no fee per document. DocRaptor is better for complex print layouts, Excel output, or a managed service with an uptime guarantee and support."
  - q: Is Gotenberg free?
    a: "Yes. Gotenberg is free and open source under the MIT licence, with no paid edition and no limit on documents, while DocRaptor is free only for 5 documents a month. To run Gotenberg you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does DocRaptor cost compared with Gotenberg?
    a: "As of December 2026, DocRaptor's plans are priced monthly by documents: Free for 5, Basic $15 for 125, Professional $29 for 325, Premium $75 for 1,250, Max $149 for 5,000, Bronze $399 for 15,000 and Silver $1,000 for 40,000, with Enterprise by quote. Gotenberg has no fee at any volume; you pay only for its server."
  - q: Does Gotenberg support print CSS like DocRaptor?
    a: "Partly. Gotenberg prints with Chrome, which handles page size, margins, page breaks, headers and footers. DocRaptor uses the Prince engine, which supports more advanced print CSS, so some complex DocRaptor layouts need changes in Gotenberg."
  - q: Can I move from DocRaptor to Gotenberg without changing my code?
    a: "No. Gotenberg is not compatible with DocRaptor's API, so your code needs new requests that post HTML and files to your Gotenberg address. There is no stored data to migrate, because both tools only turn documents into PDFs."
  - q: Does Gotenberg have a web interface?
    a: "No. Gotenberg is an API only, with no screen; your own software or a workflow tool such as n8n sends it files and gets PDFs back. DocRaptor is also used through its API, and offers client libraries for languages such as Python, PHP, Ruby, Java, Node and .NET."
sources:
  - title: DocRaptor plans and pricing
    url: https://docraptor.com/signup
  - title: DocRaptor home page
    url: https://docraptor.com/
  - title: DocRaptor API documentation
    url: https://docraptor.com/documentation/api
  - title: Gotenberg
    url: https://gotenberg.dev/
  - title: Gotenberg licence
    url: https://raw.githubusercontent.com/gotenberg/gotenberg/v9.13.0/LICENSE
  - title: Gotenberg LibreOffice conversion
    url: https://gotenberg.dev/docs/libreoffice/convert
  - title: Gotenberg in production
    url: https://gotenberg.dev/docs/operate/production
---

### Gotenberg and DocRaptor pricing

As of December 2026, DocRaptor sells monthly plans by the number of documents:

- **Free**: 5 documents a month, with no overage allowed.
- **Basic**: $15 a month for 125 documents.
- **Professional**: $29 a month for 325 documents.
- **Premium**: $75 a month for 1,250 documents.
- **Max**: $149 a month for 5,000 documents.
- **Bronze**: $399 a month for 15,000 documents.
- **Silver**: $1,000 a month for 40,000 documents.
- **Enterprise**: unlimited, by quote.

Paid plans charge a per-document price above the limit, and test documents are free but watermarked. Hosting finished PDFs at a link is a paid add-on.

Gotenberg has no plans or limits. Your cost is the server: it needs about 2 GB of memory, so Cloudgate gives it a medium server.

### Rendering: Chrome against Prince

DocRaptor is built on Prince, a PDF engine made for print CSS. It is the stronger choice for books, catalogues and reports with complex page flows.

Gotenberg prints web pages, your own HTML and Markdown with Chrome, with your paper size, margins, headers and footers. That covers most invoices, statements and certificates. Layouts that use Prince-only features need reworking.

### More than HTML to PDF

Gotenberg also turns Word, Excel, PowerPoint, OpenDocument and over a hundred other formats into PDFs through LibreOffice. It can merge, split, rotate, watermark, sign, encrypt and redact PDFs, fill forms, make page images, and chain several steps in one request.

DocRaptor takes HTML, CSS and JavaScript and returns a PDF or an Excel file. It can encrypt and password-protect the PDFs it makes, and produce PDF/A, PDF/UA and PDF/X files.

### Hosting, privacy and support

DocRaptor runs only in its own cloud. It promises 99.99% uptime, offers email and chat support on weekdays, states SOC 2, HIPAA and GDPR compliance, and encrypts documents in transit and at rest.

Gotenberg runs on your server, keeps nothing between requests and sends nothing to its makers, so documents never leave your hands. Your own software or a workflow tool such as [n8n](../../templates/n8n/) calls it; for merging or signing PDFs by hand in a browser, [Stirling PDF](../../templates/stirling-pdf/) has a screen. You look after the server yourself, with no support desk or uptime guarantee.

### Time limits and large jobs

DocRaptor allows 60 seconds for a normal request and up to 600 seconds for a background job. Gotenberg gives each request 30 seconds by default and converts one Office file at a time per server, so busy sites need care or more servers. Its webhooks let long jobs finish in the background and upload the result where you choose.
