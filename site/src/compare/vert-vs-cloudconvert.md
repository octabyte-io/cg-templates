---
app: vert
vs: cloudconvert
vsUrl: https://cloudconvert.com
title: "VERT vs CloudConvert: price, privacy, formats"
description: "VERT vs CloudConvert: VERT is a free, self-hosted converter that works in your browser; CloudConvert is an online service paid in credits, with an API."
lede: "VERT or CloudConvert comes down to where your files are converted: VERT is a free, open-source converter that turns images, audio and documents into other formats inside your own browser, while CloudConvert uploads files to its servers, with 10 free conversions a day and paid credits beyond that. VERT suits people who convert files by hand and want them kept on their device. CloudConvert suits developers and teams that need an API, more formats and settings."
checked: 2026-12
glance:
  - label: Price
    app: "Free with no paid edition; you pay only for the server"
    vs: "Free for 10 conversions a day; packages from $9 for 500 credits (one-off); subscriptions from $9 a month for 1,000 credits"
  - label: Hosting
    app: "On your own server, as a small web page with no database"
    vs: "CloudConvert's cloud, in the processing region you choose"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Where files go
    app: "Images, audio and documents stay on your device; some videos go to a video server, vertd.vert.sh unless you set your own"
    vs: "Uploaded to CloudConvert and deleted after processing; ISO 27001 certified"
  - label: Formats
    app: "Over 250, across images, audio, documents, e-books and video"
    vs: "Over 200, across documents, images, video, audio, e-books, archives, CAD and fonts"
  - label: Limits
    app: "No file size or conversion limit; speed depends on your computer or phone"
    vs: "Free: 1 GB per file, 5 minutes per conversion, 5 at a time; paid plans remove these"
  - label: API and integrations
    app: "None"
    vs: "REST API with SDKs, a command line tool, Amazon S3, Zapier, Make and Power Automate"
  - label: Accounts
    app: "None; anyone with the web address can convert"
    vs: "Account needed for credits and the API"
chooseApp:
  - "You want photos, audio and documents converted on your own computer or phone, not uploaded to a converter website."
  - "You convert a lot and don't want daily limits, file size caps or credits: VERT has none."
  - "You want a converter with no ads and no accounts that runs on the smallest server."
  - "You want one private converter page your whole team or family can open in a browser."
chooseVs:
  - "You convert files from your own app or scripts: CloudConvert has a REST API, SDKs and a sandbox for testing."
  - "You convert a lot of video and want it done on servers you don't have to run; VERT sends videos the browser can't convert to a separate video server."
  - "You need control over each conversion, such as video codec, bitrate and quality, or you compress or merge PDFs."
  - "You want it in your workflows, with Zapier, Make, Power Automate or files exported to Amazon S3."
  - "You need CAD, archive or font formats, or large files converted quickly on a slow phone or old laptop."
moving: "There is nothing to move from CloudConvert, because it keeps no files. Open VERT's web address, drop in your files, pick a format for each or set them all to one, and download the results one by one or as a zip file. There are no accounts to create. VERT has no API, so scripts or Zapier flows that call CloudConvert stay on CloudConvert or need another tool. If you convert video and want it private, host VERT's video server, vertd, on a machine of your own, ideally with a graphics card, and enter its address in VERT's Settings; otherwise those videos go to the VERT project's public server. Unused CloudConvert package credits do not expire, so you can keep them for jobs VERT can't do."
faq:
  - q: Is VERT better than CloudConvert?
    a: "VERT is better than CloudConvert for converting images, audio and documents by hand with no limits while keeping them on your own device. CloudConvert is better for developers and workflows, with an API, SDKs, integrations, more settings for each conversion and video converted on its own servers."
  - q: Is VERT free?
    a: "Yes. VERT is free and open source under the AGPL-3.0 licence, with no paid edition and no conversion limit, while CloudConvert's free plan allows 10 conversions a day. To run VERT you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does VERT upload my files like CloudConvert?
    a: "VERT does not upload images, audio or documents: it converts those inside your browser, while CloudConvert uploads every file to its servers. Videos the browser can't convert are sent to a video server, which is the VERT project's public vertd.vert.sh unless you host vertd yourself and set it in VERT's Settings; the project says it deletes those videos within an hour."
  - q: How much does CloudConvert cost compared with VERT?
    a: "As of December 2026, CloudConvert is free for 10 conversions a day and then sells credits, as one-off packages from $9 for 500 credits that never expire, or as monthly subscriptions from $9 a month for 1,000 credits that reset each month. VERT has no fee; you pay only for a small server."
  - q: Does VERT have an API like CloudConvert?
    a: "No. VERT is used only in the browser and has no API, while CloudConvert has a REST API with SDKs for PHP, Node.js, Python, Ruby, Java and .NET. If you need an API on your own server, Transmute is a converter with a REST API and API keys, SnapOtter offers one for every tool, and Gotenberg turns web pages and Office files into PDFs through its API."
sources:
  - title: CloudConvert pricing
    url: https://cloudconvert.com/pricing
  - title: CloudConvert API
    url: https://cloudconvert.com/api/v2
  - title: CloudConvert security
    url: https://cloudconvert.com/security
  - title: CloudConvert formats
    url: https://cloudconvert.com/
  - title: Transmute repository
    url: https://github.com/transmute-app/transmute
  - title: VERT repository
    url: https://github.com/VERT-sh/VERT
  - title: VERT FAQ
    url: https://github.com/VERT-sh/VERT/blob/main/docs/FAQ.md
  - title: VERT video conversion
    url: https://github.com/VERT-sh/VERT/blob/main/docs/VIDEO_CONVERSION.md
  - title: Gotenberg documentation
    url: https://gotenberg.dev/docs/about
---

### VERT and CloudConvert pricing

As of December 2026, CloudConvert's pricing page shows:

- **Free**: 10 conversions a day, up to 1 GB per file, 5 minutes of processing per conversion, 5 tasks at a time and low priority.
- **Packages**: a one-off payment for credits that never expire, from $9 for 500 credits; 1,000 credits cost $17 ($0.017 each). The slider goes up to 1,000,000 credits.
- **Subscriptions**: from $9 a month for 1,000 credits ($0.009 each), billed monthly. Credits reset each month and do not roll over.
- **Enterprise**: custom pricing through sales.

Paid plans remove the file size, time and task limits and give high priority. Prices are in US dollars on the page, and the price per credit falls as you buy more. A conversion usually uses one credit per minute of processing, with a minimum of 1 credit for most jobs, 2 for Office to PDF and 4 for PDF to Office.

VERT has no fee, no credits and no daily limit. The VERT project asks only for donations. On Cloudgate it runs on an extra-small server, because the server only hands out the page.

### Where your files are converted

VERT converts images, audio and documents inside your browser with WebAssembly, using ImageMagick, FFmpeg and Pandoc, so those files never leave your computer or phone. Not even your own server sees them. Large files convert only as fast as the device in front of you.

Video works differently. VERT converts it in the browser where it can. Videos the browser can't handle, or would convert too slowly, go to vertd, a video conversion server. Out of the box that is the VERT project's public server at vertd.vert.sh, which keeps a video for up to an hour or until it is downloaded. For private video you host vertd yourself, ideally on a machine with a graphics card, and enter its address in VERT's Settings.

CloudConvert uploads every file to its servers in the region you choose, deletes it after processing and is ISO 27001 certified.

### Formats and settings

VERT supports more than 250 formats: images such as HEIC, WebP, AVIF and camera raw files, audio such as FLAC, MP3 and Opus, documents such as DOCX, Markdown, EPUB and ODT, and common video formats. You can convert a batch at once and choose how converted files are named. It does not compress, resize or edit PDFs.

CloudConvert lists more than 200 formats, including archives, CAD and fonts, with settings for each job such as codec, bitrate, resolution and quality. It also compresses PDFs and merges files into one PDF.

### API and automation

CloudConvert is built for automation: a REST API, SDKs, a command line tool, a free sandbox, exports to Amazon S3 and connectors for Zapier, Make and Power Automate.

VERT has no API, no accounts and no history. It is a converter page that anyone with its web address can use.
