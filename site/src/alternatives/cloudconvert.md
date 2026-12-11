---
apps:
  convertx:
    fit: "Converts images, video, audio, documents, e-books, data files and 3D models between over a thousand formats, in batches, using tools such as FFmpeg, LibreOffice, ImageMagick, Pandoc and Calibre. Files stay on your server and are deleted after 24 hours by default. It has no API, no cloud storage connections and few per-file settings, and big video conversions need a capable server."
    import: no
  snapotter:
    fit: "More than 200 tools for images, video, audio, PDFs and office files in one web app: convert, compress, resize, merge, OCR and transcribe, with batches, reusable pipelines and an API for every tool, like CloudConvert's. Files are processed on your server, with optional AI tools that run on your own hardware. It converts between fewer formats than ConvertX, AI tools need a bigger server, and business features such as SAML sign-in and S3 storage need a paid licence."
    import: no
  vert:
    fit: "Converts images, audio and documents between more than 250 formats inside each person's browser, so those files are not uploaded anywhere, not even to your server. It needs no accounts and only a very small server. It has fewer formats than ConvertX, no API and no OCR, big conversions are only as fast as the device doing them, and videos the browser can't convert go to VERT's public video server unless each person sets their own."
    import: no
  transmute:
    fit: "Converts and compresses images, video, audio, documents, spreadsheets, e-books, subtitles and fonts between 169 formats on your server, in batches, and can fetch a file from a link first. Every user gets their own API keys, like CloudConvert's API, and admins add accounts, with single sign-on through OIDC. It handles fewer formats than ConvertX, has no phone app, and long videos take a while on a small server."
    import: no
  gotenberg:
    fit: "Replaces the developer side of CloudConvert for one job: turning files into PDFs through an API. Your code sends a web page, HTML, Markdown or a Word, Excel or PowerPoint file and gets a PDF back, and Gotenberg can also merge, split, watermark, sign and password-protect PDFs or make PDF/A files. It has no screen for people to upload files, converts only to PDF and page images, and its API is its own, so scripts need new requests."
    import: no
moving: |
  There is nothing to move: open ConvertX, create your account, upload files and choose the format to convert to. If you converted files from your own scripts through CloudConvert's API, keep that for now, because ConvertX has no API. Save the converted files you want to keep, since ConvertX deletes them after 24 hours by default.

  SnapOtter has nothing to move either: sign in as the admin, set a new password and add your colleagues. If your scripts call CloudConvert's API, SnapOtter has an API for every tool, so you can point them at it with an API key; chains of steps you ran there can be saved as pipelines.

  VERT has nothing to set up at all: open its address, drop in files and pick a format. There are no accounts or history, so save each converted file when it is done, and keep CloudConvert's API for scripts, since VERT has none.

  Transmute has nothing to import either: open its address right after setup and create the admin account, then add your colleagues under User Management. If your scripts call CloudConvert's API, create an API key in Transmute and point them at its documented REST API instead. Old uploads and results are deleted automatically, so download the files you want to keep.

  Gotenberg has no screen, so there is nothing to sign in to: change the scripts that called CloudConvert's API for PDF jobs so they send files to your Gotenberg address instead, with the username gotenberg and the password Cloudgate created. Its requests differ from CloudConvert's jobs and tasks, so rewrite each call and test it with a few real documents before you switch over.
faq:
  - q: "Do ConvertX, SnapOtter and Transmute limit how many files I convert?"
    a: "No. None of them has credits or daily limits; how much you convert, and how big the files are, depends only on your server."
  - q: "Should I choose ConvertX, SnapOtter, Transmute, VERT or Gotenberg?"
    a: "Choose ConvertX if you mostly change file formats, since it handles over a thousand. Choose SnapOtter if you also edit, merge or OCR files; it has more than 200 tools and runs AI tools on your own hardware. Choose Transmute for a simple converter and compressor with an API key for each user and single sign-on, covering 169 formats. Choose VERT for occasional conversions with no accounts, done in each person's browser on a very small server. Choose Gotenberg if your own software needs to turn web pages or Office files into PDFs through an API, with no fee per document."
  - q: "Do my files leave my server with ConvertX, SnapOtter, Transmute or VERT?"
    a: "No for ConvertX, SnapOtter and Transmute: every conversion runs on your own server; ConvertX deletes the files after 24 hours by default, and SnapOtter's AI tools also run there, with no cloud AI service. VERT converts images, audio and documents in your browser, so they don't even reach your server, but videos the browser can't convert go to VERT's public video server unless you set up your own."
---

CloudConvert is an online file converter for documents, images, video, audio and more, with an API and integrations for developers.

People look for an alternative because of its limits and privacy. When we checked its pricing page in November 2026, the free plan gave 10 conversion credits a day, and longer or larger conversions used more credits, sold in packages or subscriptions. Every file is uploaded to CloudConvert's servers. A self-hosted ConvertX converts as many files as your server can handle, and they never leave it. SnapOtter goes beyond conversion, with more than 200 tools for compressing, editing and OCR, and an API. Transmute converts and compresses files between 169 formats, with an API key for each user. VERT converts images, audio and documents in the browser, so those files are never uploaded at all. Gotenberg is for developers who used CloudConvert's API to make PDFs: their code sends web pages or Office files to it and gets PDFs back, with no credits to buy.
