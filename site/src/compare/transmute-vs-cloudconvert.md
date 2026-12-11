---
app: transmute
vs: cloudconvert
vsUrl: https://cloudconvert.com
title: "Transmute vs CloudConvert: price, API, privacy"
description: "Transmute vs CloudConvert: Transmute is a free, self-hosted converter with an API and no size limit; CloudConvert is an online service paid in credits."
lede: "Transmute or CloudConvert comes down to where files are converted and how you pay: Transmute is a free, open-source converter with a free API that runs on your own server with no file size limit, while CloudConvert is an online service with 10 free conversions a day and paid credits beyond that. Transmute suits people and small teams who convert files often and want them kept private. CloudConvert suits teams that want nothing to run, more formats and ready integrations."
checked: 2026-12
glance:
  - label: Price
    app: "Free with no paid edition; you pay only for the server"
    vs: "Free for 10 conversions a day; packages from $9 for 500 credits (one-off); subscriptions from $9 a month for 1,000 credits"
  - label: Hosting
    app: "On your own server"
    vs: "CloudConvert's cloud, in the processing region you choose"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Formats
    app: "169 formats and nearly 3,000 conversion paths, through FFmpeg, LibreOffice, Pandoc, Calibre and more"
    vs: "Over 200, across documents, images, video, audio, e-books, archives, CAD and fonts"
  - label: Limits
    app: "No file size limit beyond your disk; your server's speed sets the pace"
    vs: "Free: 1 GB per file, 5 minutes per conversion, 5 at a time; paid plans remove these"
  - label: API and integrations
    app: "REST API with OpenAPI docs and API keys for each user; works with n8n or your own scripts"
    vs: "REST API with SDKs, a command line tool, Amazon S3, Zapier, Make and Power Automate"
  - label: Compression
    app: "Compress mode makes photos, videos and PDFs smaller in the same format"
    vs: "PDF compression, plus merging files into one PDF"
  - label: Where files go
    app: "Stay on your server; deleted automatically after they age out"
    vs: "Uploaded to CloudConvert and deleted after processing; ISO 27001 certified"
chooseApp:
  - "You want files converted on your own server and never uploaded to a converter website."
  - "You convert or compress a lot and don't want daily limits, file size caps or credits."
  - "You want a free API: every Transmute user can create API keys for scripts or tools such as n8n."
  - "Your team needs separate accounts, each seeing only their own files, with single sign-on through OpenID Connect."
  - "You want to fetch a file or a video from a link and convert it in one place."
chooseVs:
  - "You want nothing to run: CloudConvert is a managed service, and 10 free conversions a day may be enough."
  - "You need SDKs for PHP, Node.js, Python, Ruby, Java or .NET, or ready connectors for Zapier, Make and Power Automate."
  - "You need formats Transmute lacks, or fine settings such as video codec, bitrate and resolution."
  - "You want to merge files into one PDF, which Transmute's docs do not offer."
  - "You convert long videos and don't want them to tie up your own server's processor."
moving: "There is nothing to move from CloudConvert, because it keeps no files. Open Transmute right after setup and create the admin account, then add your colleagues under User Management. Drop in a file or paste a link, pick the output format, or choose Compress, and download the result. If your scripts call CloudConvert's API, create a Transmute API key and rewrite the calls against Transmute's REST API, using its OpenAPI docs, since the two APIs are not the same. Zapier, Make or Power Automate flows built on CloudConvert's connectors do not carry over. Unused CloudConvert package credits do not expire, so you can keep them for jobs Transmute can't do."
faq:
  - q: Is Transmute better than CloudConvert?
    a: "Transmute is better than CloudConvert for converting and compressing files with no daily limit or file size cap while keeping them on your own server, with a free API. CloudConvert is better if you want nothing to run, more formats, finer settings for each conversion and ready connectors for Zapier, Make and Power Automate."
  - q: Is Transmute free?
    a: "Yes. Transmute is free and open source under the MIT licence, with no paid plan, credits or file size limit, while CloudConvert's free plan allows 10 conversions a day. To run Transmute you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does CloudConvert cost compared with Transmute?
    a: "As of December 2026, CloudConvert is free for 10 conversions a day and then sells credits, as one-off packages from $9 for 500 credits that never expire, or as monthly subscriptions from $9 a month for 1,000 credits that reset each month. A simple conversion uses one credit, Office to PDF two and PDF to Office four. Transmute has no fee; you pay only for the server."
  - q: Does Transmute have an API like CloudConvert?
    a: "Yes. Transmute has a REST API with OpenAPI docs, and each user can create up to 25 API keys, much like CloudConvert's API keys. The calls are different, so scripts written for CloudConvert need rewriting for Transmute."
  - q: Is Transmute more private than CloudConvert?
    a: "Yes. Transmute converts files on your own server, so they never leave it, and deletes old uploads and results automatically by default. CloudConvert uploads files to its servers, deletes them after processing and holds ISO 27001 certification."
  - q: Does Transmute have a file size limit?
    a: "No. Transmute sets no file size limit beyond the disk of the server it runs on, while CloudConvert's free plan allows up to 1 GB per file and 5 minutes of processing per conversion. Large video conversions in Transmute take longer on a small server."
sources:
  - title: CloudConvert pricing
    url: https://cloudconvert.com/pricing
  - title: CloudConvert API
    url: https://cloudconvert.com/api/v2
  - title: CloudConvert security
    url: https://cloudconvert.com/security
  - title: CloudConvert formats
    url: https://cloudconvert.com/
  - title: CloudConvert merge PDF
    url: https://cloudconvert.com/merge-pdf
  - title: Transmute repository
    url: https://github.com/transmute-app/transmute
  - title: Transmute supported conversions
    url: https://transmute.sh/conversions
  - title: Transmute converting files
    url: https://transmute.sh/docs/converting-files/
  - title: Transmute authentication
    url: https://transmute.sh/docs/authentication/
  - title: Transmute settings reference
    url: https://transmute.sh/docs/settings-reference/
---

### Transmute and CloudConvert pricing

As of December 2026, CloudConvert's pricing page shows:

- **Free**: 10 conversions a day, up to 1 GB per file, 5 minutes of processing per conversion, 5 tasks at a time and low priority.
- **Packages**: a one-off payment for credits that never expire, from $9 for 500 credits; 1,000 credits cost $17 ($0.017 each). The slider goes up to 1,000,000 credits.
- **Subscriptions**: from $9 a month for 1,000 credits ($0.009 each), billed monthly. Credits reset each month and do not roll over.
- **Enterprise**: custom pricing through sales.

Paid plans remove the file size, time and task limits and give high priority. Prices are in US dollars, and the price per credit falls as you buy more. A conversion usually uses one credit per minute of processing, with a minimum of 1 credit for most jobs, 2 for Office or iWork to PDF and 4 for PDF to Office. Only successful conversions are charged.

Transmute has no fee, no credits and no paid edition. On Cloudgate it runs on a medium server with 2 GB of memory.

### Formats, compression and links

Transmute converts between 169 formats, with nearly 3,000 conversion paths: images, video, audio, documents, spreadsheets, data files, e-books, subtitles, fonts, 3D models and more. It is built on FFmpeg, Pandoc, LibreOffice, Calibre, OCRmyPDF and other converters. A separate Compress mode makes a file smaller in the same format, with its own quality setting. You can add a batch of files and download them all at once, or paste a link and let Transmute fetch the file, including videos and songs from sites such as YouTube, Vimeo and SoundCloud.

CloudConvert lists more than 200 formats and offers settings that depend on the job, such as codec, bitrate, resolution and quality. It also compresses PDFs and merges files into one PDF.

### API and automation

Both have a REST API. Transmute's comes with OpenAPI docs, and each user can create up to 25 API keys, so tools such as n8n or a script can convert files with no clicks and no charge per conversion.

CloudConvert is built for automation at a larger scale: SDKs for several languages, a command line tool, a free sandbox for testing, exports to Amazon S3 and connectors for Zapier, Make and Power Automate.

### Privacy, accounts and storage

With Transmute, files stay on your server. Everyone signs in, each person sees only their own files, and an admin manages users, with single sign-on through OpenID Connect providers such as Authentik. Old uploads and results are deleted automatically by default, and the admin can change that.

CloudConvert uploads files to its servers in the region you choose and says they are deleted right after processing. It holds ISO 27001 certification.

### What CloudConvert has that Transmute lacks

- **A managed service.** CloudConvert runs and scales the converters for you; with Transmute you look after the server, and long videos use its processor.
- **SDKs and connectors.** Transmute offers its REST API; its docs list no SDKs and no Zapier, Make or Power Automate connectors.
- **PDF merging and finer settings.** CloudConvert merges files into one PDF and exposes more options per conversion; Transmute's docs offer a quality and a compression setting.
- **More formats.** CloudConvert lists over 200 formats to Transmute's 169.
