---
apps:
  transmute:
    fit: "Does FreeConvert's two main jobs, converting and compressing, on your own server: images, video, audio, documents, spreadsheets, e-books, subtitles and fonts between 169 formats, in batches, and it can fetch a file from a link first. There are no conversion minutes, queues or file size plans, and every user gets API keys for scripts or tools such as n8n. It supports fewer formats than FreeConvert, has no phone app, and long videos take a while on a small server."
    import: no
moving: |
  There is nothing to import: FreeConvert keeps no library of your files, and converted files you downloaded stay on your computer. Open Transmute's address right after setup and create the admin account, then add your colleagues under User Management. Drop in files or paste a link, choose Convert or Compress, set the format and quality, and download the results one by one or all together. Old uploads and results are deleted automatically, so save the files you need. If your scripts call FreeConvert's API, create an API key in Transmute and point them at its documented REST API.
faq:
  - q: "Does Transmute have a file size limit like FreeConvert?"
    a: "No. Transmute has no file size plans; the largest file you can convert depends on your server's disk and memory. FreeConvert's free tier caps files at 1 GB, and its paid plans raise the cap."
  - q: "Can Transmute compress files like FreeConvert?"
    a: "Yes. Transmute's Compress mode makes a photo, video, PDF or other supported file smaller while keeping the same format, with the compression level set separately from conversion quality."
  - q: "Does Transmute have an API like FreeConvert?"
    a: "Yes. Every Transmute user can create API keys and call its documented REST API, with no conversion minutes to buy, so tools such as n8n or a script can convert files with no clicks."
  - q: "What can FreeConvert do that Transmute can't?"
    a: "FreeConvert supports more conversions, needs no server of your own and runs in any browser with nothing to set up. Transmute covers 169 formats, so check that the ones you need are on its list."
---

FreeConvert is an online file converter and compressor for video, audio, images, documents and more, with an API for developers and paid plans for bigger files and more conversion time.

People look for an alternative because of its limits and privacy. When we checked its website in December 2026, free use allowed 20 conversion minutes a day and files up to 1 GB, and paid plans started at $12.99 a month for 1,500 conversion minutes and files up to 1.5 GB. Every file is uploaded to FreeConvert's servers, which delete it after 8 hours. A self-hosted Transmute converts and compresses files on your own server, with no conversion minutes or file size plans, and an API that costs nothing extra.
