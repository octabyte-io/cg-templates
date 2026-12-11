---
tagline: A self-hosted API that turns web pages and Office files into PDFs.
category: documents
alternativeTo: [docraptor, pdfshift, api2pdf, cloudconvert]
ease: some-setup
easeNote: There is no screen to open; your own code or a workflow tool sends files to the app's address with the username gotenberg and the password Cloudgate creates, and gets PDFs back.
license: MIT
goodFor: Businesses whose own software makes invoices, reports or contracts as PDFs, with no fee per document
features:
  - title: Turn web pages and HTML into PDFs
    text: Send a link, your own HTML and images, or Markdown, and a real Chrome browser prints it with your paper size, margins, headers and footers.
  - title: Convert Word, Excel and PowerPoint files
    text: LibreOffice turns Word, Excel, PowerPoint, OpenDocument and over a hundred other formats into PDF.
  - title: Merge, split and stamp PDFs
    text: Combine files into one, pick or rotate pages, add a "Draft" or "Paid" watermark, and fill or flatten PDF forms.
  - title: Make archive-ready PDFs and e-invoices
    text: Check a PDF against the PDF/A and PDF/UA standards, fix it until it passes, and build Factur-X or ZUGFeRD invoices with their XML inside.
  - title: Sign, protect and redact
    text: Sign and timestamp PDFs with your own certificate, add a password, remove text or images from chosen areas for good, and shrink file sizes.
  - title: Do several steps in one request
    text: Convert, merge, add a title and make a PDF/A in a single call, in the order you list.
  - title: Get images of pages
    text: Take screenshots of web pages, or turn PDF pages into images for thumbnails and previews.
  - title: Deliver results by webhook
    text: Let a long job run in the background and have the finished PDF uploaded to a web address or storage bucket you choose.
switching:
  gain:
    - No fee per document or monthly conversion limit, only the cost of your server
    - Invoices, contracts and other documents never leave your own server
    - One API for web pages, Office files and PDF editing, instead of separate services
    - MIT-licensed open-source code with no paid edition
  different:
    - There is no screen; a developer or a workflow tool has to call it
    - It prints with Chrome, so it lacks some of the advanced print layout features of DocRaptor's Prince engine
    - Each request has 30 seconds by default and Office files convert one at a time, so very large or busy jobs need care
    - No uptime guarantee or support desk; you run the server
faq:
  - q: Is Gotenberg free?
    a: Yes, Gotenberg is free and open source under the MIT licence, with no paid edition and no limit on how many PDFs you make. You pay only for your server.
  - q: Is Gotenberg a good alternative to DocRaptor, PDFShift or Api2Pdf?
    a: Yes, if your developer can call an API and you want to stop paying per document. Like Api2Pdf, Gotenberg uses Chrome for web pages and LibreOffice for Office files, and like PDFShift it prints any link or HTML; it also merges, signs and makes PDF/A files. DocRaptor uses the Prince engine, which handles complex print layouts better than Chrome. There is nothing to migrate, but your code needs new requests, because Gotenberg's API is its own.
  - q: Does Gotenberg have a web interface?
    a: "No, Gotenberg is an API only. Opening its address in a browser just asks for a username and password; you send files from your code, a command line or a workflow tool such as n8n, and get the PDF back. For example: `curl -u gotenberg:PASSWORD -F files=@index.html https://YOUR-ADDRESS/forms/chromium/convert/html -o invoice.pdf`."
  - q: How do I sign in to Gotenberg the first time?
    a: There is no account to create. Cloudgate turns on Gotenberg's password protection with the username gotenberg and a strong password it generates, shown with the app's sign-in details. Every request must send them, so strangers who find the address can't use your server.
  - q: Which files can Gotenberg turn into PDF?
    a: Gotenberg converts web pages by their link, your own HTML with its images and styles, Markdown, and Word, Excel, PowerPoint, OpenDocument and over a hundred other Office formats. It can also merge, split and edit PDFs you already have.
  - q: Does Gotenberg keep a copy of my documents?
    a: No, Gotenberg keeps nothing between requests and has no database; it returns the PDF and moves on. It also sends nothing to its makers, so your documents stay on your server. That means there is nothing to back up apart from the password Cloudgate created.
  - q: What server size does Gotenberg need?
    a: Gotenberg needs about 2 GB of memory, so Cloudgate gives it a medium server. It is light when idle, but Chrome and LibreOffice use much more while they convert, and Gotenberg's own guide splits a 2 GB server between the two. Many large conversions at once need a bigger server.
screenshots: []
---

Self-hosted Gotenberg is an open-source HTML to PDF API that also turns web pages, Markdown and Word, Excel or PowerPoint files into PDFs on your own server, a free alternative to paid PDF APIs such as DocRaptor, PDFShift and Api2Pdf. Your software sends it a file or a link and gets a finished PDF back, with no fee per document.

Inside, a real Chrome browser prints web pages and LibreOffice converts Office documents. Gotenberg can then merge, split, watermark, sign or password-protect the result, or make it an archive-ready PDF/A file. A small accounting firm, for example, could have its client portal turn each month's statement page into a signed PDF/A, and merge it with the Word cover letter, without sending client figures to an outside service.

Gotenberg has no screen of its own. A developer calls it from any programming language, or a workflow tool such as [n8n](/templates/n8n/) sends it files through an HTTP request step:

```
curl -u gotenberg:PASSWORD -F files=@index.html https://YOUR-ADDRESS/forms/chromium/convert/html -o invoice.pdf
```

If your team wants to merge, sign or convert PDFs by hand in a browser instead, [Stirling PDF](/templates/stirling-pdf/) is the tool with a screen.

Cloudgate installs Gotenberg on a server Cloudgate provides or one you connect, gives it a secure web address, and protects it with the username gotenberg and a password Cloudgate creates, so only your own software can use it.
