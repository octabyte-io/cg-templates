---
app: pictshare
vs: imgur
vsUrl: https://imgur.com
title: "PictShare vs Imgur: price, hosting and features"
description: "PictShare vs Imgur: PictShare is a free, self-hosted host for images, video and text with no accounts; Imgur is a free, ad-supported community. Compare them."
lede: "PictShare or Imgur comes down to whose site it is: PictShare is free, open-source software that gives you short links for images, videos, audio and text on your own address, with no accounts and no ads, while Imgur is a free, ad-supported image host and community on Imgur's servers. PictShare suits people and small teams who share screenshots and files by link. Imgur suits people who want a public audience, votes and comments, and phone apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and its storage"
    vs: "Free with ads; Imgur Emerald removes ads and is sold in Imgur's phone apps"
  - label: Hosting
    app: "On your own server and web address"
    vs: "Imgur's servers only"
  - label: Source code
    app: "Open source, AGPL-3.0-or-later; a commercial licence is also sold"
    vs: "Proprietary"
  - label: Accounts
    app: "None: an upload code lets people upload, and anyone with a link can view"
    vs: "Imgur accounts, with a public profile, posts and followers"
  - label: What you can share
    app: "Images, GIFs, MP4 video, audio and text pastes, each with a short link and QR code; images resize through the link"
    vs: "Images and posts in a public community with tags, votes and comments"
  - label: Using files on your website
    app: "Allowed: it is your server, and albums come with an embed code"
    vs: "Imgur's terms forbid using it to host content for your website, ads, avatars or image libraries"
  - label: Mobile apps
    app: "None; use PictShare in a phone's browser"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want files on your own server and web address, with no ads around them, for as long as you keep them."
  - "You share more than pictures: PictShare takes MP4 videos, audio and text pastes as well."
  - "You want resized, rotated or filtered images straight from the link, with no editing app."
  - "You want location data removed from photos, and no accounts for anyone to manage."
  - "You upload from ShareX, Greenshot, scripts or AI agents through its API and MCP server."
chooseVs:
  - "You want an audience: Imgur's public community can find, vote on and comment on your posts."
  - "You want nothing to run: Imgur needs no server, updates or backups."
  - "You want official phone apps for iPhone and Android."
  - "You want an account that keeps your uploads together on any device, which PictShare's browser-based upload list does not do."
moving: "PictShare has no Imgur importer. Download the images you want to keep from your Imgur account, open your PictShare address, type the upload code into the Upload Code box and drop the files in; it takes many at once, and a file you upload twice keeps its first link. Copy each new short link, or select several uploads and make an album with one link and an embed code. Your Imgur links and embeds keep pointing to Imgur, so replace the ones that matter. Comments, votes and followers on Imgur stay behind. On Windows, point ShareX at PictShare so new screenshots upload to your server."
faq:
  - q: Is PictShare better than Imgur?
    a: "PictShare is better than Imgur for sharing files by link on your own address: there are no ads, it takes video, audio and text as well as images, and you can use the files on your own website. Imgur is better if you want a public audience with votes and comments, phone apps and no server to look after."
  - q: Is PictShare free?
    a: "Yes. PictShare is free and open source under the AGPL-3.0-or-later licence, with no paid edition or locked features, while Imgur is free with ads. To run PictShare you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my Imgur images into PictShare?
    a: "No, PictShare has no Imgur importer. Download your images from Imgur and drop them into PictShare, which accepts many files at once, then replace the old Imgur links. Imgur comments and votes do not move across."
  - q: Does PictShare need accounts like Imgur?
    a: "No. PictShare has no user accounts: anyone who knows the upload code can upload, and anyone with a file's link can view it. Imgur uses accounts with public profiles. In PictShare, each file has its own delete code and an admin panel lists every upload."
  - q: Are PictShare links private or can they expire?
    a: "PictShare links are not private and do not expire: anyone who has a link can see the file until you delete it. PictShare does remove EXIF data, including GPS location, from uploaded photos. Imgur posts can be public in its community, under Imgur's rules."
sources:
  - title: Imgur terms of service
    url: https://imgur.com/tos
  - title: Imgur community rules
    url: https://imgur.com/rules
  - title: Imgur Emerald
    url: https://imgur.com/emerald
  - title: Imgur apps
    url: https://imgur.com/apps
  - title: PictShare on GitHub
    url: https://github.com/HaschekSolutions/pictshare
  - title: PictShare licence
    url: https://github.com/HaschekSolutions/pictshare/blob/v3.10.0/LICENSE
  - title: PictShare image modifiers
    url: https://github.com/HaschekSolutions/pictshare/blob/v3.10.0/rtfm/MODIFIERS.md
  - title: PictShare integrations
    url: https://github.com/HaschekSolutions/pictshare/blob/v3.10.0/rtfm/INTEGRATIONS.md
---

### PictShare and Imgur pricing

Imgur is free to use and paid for by ads. As of November 2026, its Imgur Emerald page offers ad-free browsing and other extras, and asks you to sign up in the Imgur phone apps; the page shows no price.

PictShare has no price. It is free and open source under the AGPL-3.0-or-later licence, with no paid edition and no locked features. Its maker, Haschek Solutions, also sells a commercial licence to organisations that don't want the AGPL terms. Your cost is the server and the disk for your files. PictShare runs as one container with no database, storing everything as files, so a small server is enough.

### Hosting: your own address or Imgur's servers

Imgur is a place you visit. Your uploads sit on Imgur's servers under Imgur's terms, and those terms forbid using Imgur to host content for your website, advertising, avatars or image libraries you link to from elsewhere. Its community rules ban nudity and sexually explicit content, and its terms that took effect on May 15, 2023 removed old, unused uploads not tied to an account.

PictShare is a site you own. Every file gets a short link and a QR code on your address, and it stays until you delete it. Albums come with an iframe code to embed on your website.

### Accounts and who can upload

Imgur has accounts, public profiles and a community that tags, votes on and comments on posts.

PictShare has no accounts at all. Uploads need an upload code, so the site never becomes an open file host, and anyone with a file's link can view it. The My Uploads tab lists what you uploaded from that browser, with a delete button for each file. An admin panel, behind a password, shows views and uploader details for every file, and visitors can report a file from a Report abuse page. There are no private links, passwords or expiry dates.

### Files, links and privacy

PictShare takes PNG, JPG, GIF, WebP, AVIF, BMP and SVG images, MP4 videos, audio such as MP3 and FLAC, and text pastes, which it shows with syntax highlighting. You change an image by editing its link:

- add a size such as 800x600,
- rotate it or apply one of about 20 filters, such as blur or sepia,
- serve it as WebP, or turn a GIF into an MP4.

It removes EXIF data, including GPS location and camera model, from uploaded photos, and stores a file uploaded twice only once.

### Phone apps, integrations and upkeep

Imgur has iPhone and Android apps. PictShare has none; you use it in a phone's browser. Instead it has a REST API, a ShareX uploader, Greenshot and command-line scripts, a Chrome extension and a built-in MCP server, so AI agents can upload and manage files. In return for owning it, you look after the server, its updates and its backups, which Imgur does for you.
