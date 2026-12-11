---
app: thumbor
vs: cloudinary
vsUrl: https://cloudinary.com
title: "Thumbor vs Cloudinary: price, features, hosting"
description: "Thumbor vs Cloudinary: Thumbor is a free, open-source image server you host; Cloudinary is a managed media platform billed in monthly credits."
lede: "Thumbor or Cloudinary comes down to what you need beyond resizing: Thumbor is a free, open-source server that resizes, crops and converts images by web address on your own server, while Cloudinary is a managed platform billed in monthly credits that adds video, a media library, an upload widget and a global CDN. Thumbor suits sites that keep their originals in their own storage. Cloudinary suits teams that want everything managed in one service."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and any CDN"
    vs: "Free plan with 25 credits a month; Plus $99 and Advanced $249 a month billed monthly; Enterprise by quote"
  - label: Hosting
    app: "On your own server"
    vs: "Cloudinary's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Image transformations
    app: "Resize, crop, fit-in, about 29 filters and output to WebP, AVIF, JPEG, PNG, GIF or HEIC"
    vs: "Resize, crop, effects and automatic format choice (f_auto), such as WebP or AVIF"
  - label: Smart cropping
    app: "Face and feature detection keeps the important part in frame"
    vs: "AI-chosen focus (g_auto) and face-centred crops (g_face)"
  - label: Video
    app: "None; images only"
    vs: "Video transformations, transcoding and adaptive streaming"
  - label: Media library and uploads
    app: "None; Thumbor reads originals from the website or storage you already use"
    vs: "Upload widget and API on every plan; a separate DAM product for managing assets"
  - label: CDN
    app: "None built in; caches results on disk for 30 days, and you add a CDN for heavy traffic"
    vs: "CDN delivery included on every plan"
chooseApp:
  - "You want image resizing and cropping by web address with no credits or per-transformation fee."
  - "Your originals already live on your own site or storage, and you don't want to upload them to another service."
  - "You want smart cropping with face detection without paying for a higher plan."
  - "You want open-source code (MIT) with no paid edition and no lock-in to one vendor's URL format."
chooseVs:
  - "You need video: Cloudinary transcodes and streams video, and Thumbor handles images only."
  - "You want a global CDN, uploads and storage managed for you, with nothing to run."
  - "Your team needs a media library or DAM to organise, tag and search its assets."
  - "You want AI features such as auto-tagging, or SDKs for many languages and front-end frameworks."
moving: "There is no import tool, and your originals don't need to move if they already live on your own site or storage: Thumbor fetches them from there. Copy the security key Cloudgate created, add a Thumbor library for your site's language, such as Python, Node.js, Ruby or PHP, and build signed Thumbor addresses with the sizes and crops your Cloudinary addresses asked for. Change your site page by page and keep Cloudinary running until every page uses Thumbor. Images you uploaded only to Cloudinary need downloading to your own storage first. Video, the media library and auto-tagging have no Thumbor equivalent and don't carry over."
faq:
  - q: Is Thumbor better than Cloudinary?
    a: "Thumbor is better than Cloudinary if you only need images resized, cropped and converted by web address and want no credit bill, with your originals in your own storage. Cloudinary is better if you need video, a media library, an upload widget or a managed global CDN."
  - q: Is Thumbor free?
    a: "Yes. Thumbor is free and open source under the MIT licence, with no paid edition and no limit on images, while Cloudinary's free plan stops at 25 credits a month. To run Thumbor you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Cloudinary cost compared with Thumbor?
    a: "As of December 2026, Cloudinary's free plan has 25 credits a month, Plus costs $99 a month ($89 billed yearly) for 225 credits and Advanced $249 a month ($224 yearly) for 600 credits. One credit buys 1,000 transformations, 1 GB of storage or 1 GB of image bandwidth. Thumbor has no fee; you pay for the server."
  - q: Can Thumbor do everything Cloudinary does?
    a: "No. Thumbor covers Cloudinary's on-the-fly image transformations, including smart cropping and WebP or AVIF output. It has no video processing, media library, upload widget, AI tagging or built-in CDN, which Cloudinary includes."
  - q: Can I move my Cloudinary images to Thumbor?
    a: "Thumbor has no importer for Cloudinary. If your originals are on your own site or storage, point Thumbor at them and rewrite your image addresses as signed Thumbor addresses; images stored only in Cloudinary must be downloaded first."
sources:
  - title: Cloudinary pricing
    url: https://cloudinary.com/pricing
  - title: Cloudinary image transformations
    url: https://cloudinary.com/documentation/image_transformations
  - title: Cloudinary fetch remote images
    url: https://cloudinary.com/documentation/fetch_remote_images
  - title: Thumbor website
    url: https://www.thumbor.org/
  - title: Thumbor README
    url: https://github.com/thumbor/thumbor/blob/7.8.0/README.md
  - title: Thumbor filters
    url: https://github.com/thumbor/thumbor/blob/7.8.0/docs/filters.rst
  - title: Thumbor security
    url: https://github.com/thumbor/thumbor/blob/7.8.0/docs/security.rst
---

### Thumbor and Cloudinary pricing

As of December 2026, Cloudinary's image and video plans are billed in monthly credits:

- **Free**: $0, 25 credits a month, 3 users.
- **Plus**: $99 a month billed monthly, or $89 a month billed yearly, with 225 credits.
- **Advanced**: $249 a month billed monthly, or $224 a month billed yearly, with 600 credits.
- **Enterprise**: priced by Cloudinary's sales team.

One credit covers 1,000 transformations, 1 GB of managed storage or 1 GB of image bandwidth, so a busy site spends credits on traffic as well as on resizing.

Thumbor has no plan and no fee. It is MIT-licensed with no paid edition, so your cost is the server it runs on, plus a CDN if your traffic needs one.

### How each one works

Both change images on the fly from parameters in the address. With Thumbor, you ask for a size and crop in the address, such as 300 by 200 pixels with smart cropping, followed by your original's link, and Thumbor fetches the original from your site or storage, makes the image and caches it for 30 days.

Cloudinary works the same way for images you upload to it, and its fetch feature transforms images from a remote address without uploading them first. Results are served through Cloudinary's CDN.

### Image features

Thumbor resizes, crops and fits images, chains about 29 filters such as blur, brightness, grayscale, rounded corners and watermarks, and outputs WebP, AVIF, JPEG, PNG, GIF or HEIC, with WebP sent automatically to browsers that accept it when turned on. Its smart cropping uses face and feature detection.

Cloudinary has a larger set of transformations and effects, picks the best format for each browser with `f_auto`, and lets its AI choose the focus of a crop with `g_auto`.

### What Cloudinary has that Thumbor lacks

- **Video.** Cloudinary transforms, transcodes and streams video. Thumbor works on images only.
- **A CDN.** Cloudinary delivers through its CDN on every plan. Thumbor has none built in.
- **Uploads and a media library.** Cloudinary has an upload widget, an API for uploads and a DAM product. Thumbor has no interface at all; developers use it through image addresses.
- **AI and SDKs.** Cloudinary offers auto-tagging on paid plans and SDKs for many languages and front-end frameworks. Thumbor has community libraries for Python, Node.js, Ruby, PHP, Go and others.

### Security and hosting

Every Thumbor address can carry a signature made with your secret key, so strangers can't use your server to process their own pictures; Cloudgate's template turns unsigned addresses off. Thumbor runs on a server you choose, and you look after it. Cloudinary is a managed service only, with nothing to install.
