---
app: microbin
vs: pastebin
vsUrl: https://pastebin.com
title: "MicroBin vs Pastebin: files, privacy and price"
description: "MicroBin vs Pastebin: MicroBin is a free, self-hosted pastebin for text, files and short links; Pastebin is a public site with ads and limits. Compare them."
lede: "MicroBin or Pastebin comes down to control: MicroBin is a free, open-source pastebin on your own server that shares text, code, files and short links, while Pastebin.com is a public paste site with adverts, a public archive and limits on free accounts. MicroBin suits small teams that share snippets and files privately and want them to expire. Pastebin suits people who want a well-known public site, a searchable archive, keyword alerts and third-party apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid self-hosted edition; you pay only for a small server"
    vs: "Free with adverts; PRO accounts are listed as sold out, with no price shown"
  - label: Hosting
    app: "On your own server and web address"
    vs: "Pastebin.com only"
  - label: Source code
    app: "Open source, BSD-3-Clause"
    vs: "Proprietary"
  - label: What you can share
    app: "Text and code with highlighting, files up to 2 GB, short links and a QR code for each upload"
    vs: "Text and code with highlighting; Markdown pastes on PRO"
  - label: Expiry, burn after reading and password
    app: "1 minute to 1 week by default (24 hours unless you choose), burn after a set number of reads, optional password"
    vs: "10 minutes to 1 year, never, or burn after read; optional password"
  - label: Encryption
    app: "A choice for each upload: on the server, or in the browser so the server cannot read it"
    vs: "No in-browser encryption described; private pastes are hidden behind your account"
  - label: Limits
    app: "No accounts and no cap on uploads; size limits are set by whoever runs it"
    vs: "Free accounts: 500 KB a paste, 20 pastes a day, 10 private and 10 unlisted pastes"
  - label: Public archive and apps
    app: "No public archive; works in any browser, and scripts can fetch raw text"
    vs: "Public archive indexed by search engines, keyword alerts, an API and third-party apps"
chooseApp:
  - "You share files and short links as well as text, and want one small app for all three."
  - "You want uploads on your own web address, with no adverts and no sign-up."
  - "You want uploads to expire or delete themselves after they are read, with a password or in-browser encryption for anything private."
  - "You want no cap on how many uploads people make, or on their size beyond what your server allows."
  - "You need an open-source licence (BSD-3-Clause) you can read and audit."
chooseVs:
  - "You want to publish pastes publicly, in an archive that search engines index."
  - "You want keyword alerts by email, which Pastebin includes even on free accounts."
  - "You want personal accounts that keep a list of each person's pastes, which MicroBin does not have."
  - "You want ready-made apps, browser extensions and an API that many tools already support."
  - "You do not want to run a server, even a small one."
moving: "There is nothing to import. MicroBin has no Pastebin importer, so copy any paste you still need into a new MicroBin upload, choose its syntax, expiry and whether it burns after reading, and share the new link or its QR code. Pick encryption in the browser for anything private. MicroBin has no user accounts, so if you do not want the public to upload, lock the site with a password or an uploader password. Its admin page, behind the admin password Cloudgate generated, lists and removes every upload. Pastebin folders, alerts and your list of pastes do not carry over."
faq:
  - q: Is MicroBin better than Pastebin?
    a: "MicroBin is better than Pastebin for sharing text, code, files and short links privately from your own server, with no adverts and uploads that expire. Pastebin is better for public pastes, a searchable archive, keyword alerts and third-party apps."
  - q: Is MicroBin free?
    a: "Yes. MicroBin is free and open source under the BSD 3-Clause licence, and every feature is in the self-hosted version, while Pastebin limits free accounts and shows adverts. To run MicroBin you need Cloudgate and a server, which hosted Cloudgate can provide, and the smallest one is enough."
  - q: Can I import my Pastebin pastes into MicroBin?
    a: "Not automatically. MicroBin has no Pastebin importer, so copy each Pastebin paste you still need into a new MicroBin upload and share the new link."
  - q: Can I share files with MicroBin like with Pastebin?
    a: "Pastebin.com shares text and code only. MicroBin shares text and code and also files, up to 2 GB per upload or 256 MB when the upload is encrypted, with its standard limits, plus short links and a QR code for each upload."
  - q: Is MicroBin safer than Pastebin for private text?
    a: "MicroBin runs on your own server and can encrypt an upload in your browser, so the server cannot read it, and add a password or burn after reading. Pastebin.com does not describe encrypting pastes this way; its private pastes are hidden behind your account. In MicroBin, in-browser encryption is a choice for each upload, so pick it for anything sensitive."
  - q: What are Pastebin's free account limits compared with MicroBin?
    a: "As of December 2026, a free Pastebin account allows 500 KB per paste, 20 new pastes a day and 10 private and 10 unlisted pastes, with adverts. MicroBin has no accounts, no adverts and no cap on uploads; the person who runs it sets the size limits."
sources:
  - title: Pastebin PRO and account limits
    url: https://pastebin.com/pro
  - title: Pastebin FAQ
    url: https://pastebin.com/faq
  - title: Pastebin new paste
    url: https://pastebin.com/
  - title: Pastebin tools and apps
    url: https://pastebin.com/tools
  - title: MicroBin
    url: https://microbin.eu
  - title: MicroBin source code and README
    url: https://github.com/szabodanika/microbin
  - title: MicroBin settings (v2.1.4)
    url: https://github.com/szabodanika/microbin/blob/v2.1.4/src/args.rs
---

### MicroBin and Pastebin pricing

As of December 2026, Pastebin.com is free to use with adverts. Its PRO page says PRO accounts are sold out and shows no price. Free (Basic) and PRO accounts differ like this:

- **Basic**: 500 KB per paste, 20 new pastes a day, 10 private and 10 unlisted pastes, 3 alert keywords and adverts.
- **PRO**: 10 MB per paste, 250 new pastes a day, unlimited private and unlisted pastes, 15 alert keywords and no adverts.

MicroBin has no licence fee and no paid self-hosted edition: every feature is in the free version. It is one small program that needs only a few megabytes of memory and disk, so it runs on the smallest server.

### What MicroBin and Pastebin can share

Pastebin is built for text and code: you paste it, choose the syntax and get a link.

MicroBin does that too, with line numbers and syntax highlighting, and a raw text address that scripts can fetch. It also takes files, one or several per upload, up to 2 GB each by default, or 256 MB when the upload is encrypted. It can turn a long web address into a short link on your own domain, and shows a QR code for each upload so you can open it on a phone. Links use easy-to-read animal names, such as pig-dog-cat.

### Privacy and encryption in MicroBin and Pastebin

Pastebin's FAQ does not describe encrypting pastes. Its private pastes are visible only to you when you are signed in, unlisted pastes to anyone with the link, and public pastes appear in its archive, which search engines index.

MicroBin keeps everything on your own server. For each upload you can choose encryption on the server, or encryption in your browser so the server stores only data it cannot read. You can add a password, and set an upload to delete itself after one read or a set number of reads. Uploads expire after 24 hours unless you choose another time, up to a week with the standard settings. The Cloudgate template also turns off MicroBin's usage telemetry.

### Accounts and who can upload

Pastebin has accounts, with folders that list your pastes.

MicroBin has no user accounts. Anyone who can open your address can upload, unless you put a password on the whole site or allow uploads only with an uploader password. One admin login lists, edits and removes every upload.

### What Pastebin has that MicroBin lacks

- **A public archive** that people and search engines can browse.
- **Keyword alerts** by email, 3 keywords on a free account and 15 on PRO.
- **Accounts and folders** that keep a list of each person's pastes.
- **An ecosystem of tools**: an API, browser extensions, desktop apps and apps for iPhone and Android.
- **Nothing to run**: it is a ready-made website.
