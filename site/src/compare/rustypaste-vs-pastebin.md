---
app: rustypaste
vs: pastebin
vsUrl: https://pastebin.com
title: "rustypaste vs Pastebin: command line, price"
description: "rustypaste vs Pastebin: rustypaste is a free, self-hosted pastebin you use with curl; Pastebin is a public website with ads and limits. Compare them."
lede: "rustypaste or Pastebin comes down to how you share: rustypaste is a free, open-source pastebin on your own server that you use from the command line with curl, while Pastebin.com is a public website you paste into, with adverts, a public archive and limits on free accounts. rustypaste suits developers and sysadmins who share logs, files and links from a terminal or script. Pastebin suits people who paste in a browser and want syntax highlighting and a public archive."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for a small server"
    vs: "Free with adverts; PRO accounts are listed as sold out, with no price shown"
  - label: Hosting
    app: "On your own server and web address"
    vs: "Pastebin.com only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: How you paste
    app: "From the command line with curl or the rpaste tool, or third-party apps such as ShareX; no web page to paste into"
    vs: "A web page in any browser, plus an API and third-party apps"
  - label: What you can share
    app: "Text and files (10 MB each as Cloudgate sets it up), short links, and files fetched from another address"
    vs: "Text and code with syntax highlighting; Markdown pastes on PRO"
  - label: Expiry, one-time links and password
    app: "Any expiry from seconds to years, one-shot files and links, or a password rustypaste generates"
    vs: "10 minutes to 1 year, never, or burn after read; optional password"
  - label: Who can upload
    app: "Only people with your upload token; anyone with a link can download"
    vs: "Anyone; free accounts get 500 KB a paste, 20 pastes a day, 10 private and 10 unlisted pastes"
  - label: Public archive and alerts
    app: "None, and no list of uploads"
    vs: "Public archive indexed by search engines, plus keyword alerts by email"
chooseApp:
  - "You share from a terminal or a script and want one curl command to return a link."
  - "You share files and short links as well as text, on your own web address with no adverts."
  - "You want links that expire on their own, work only once or need a password."
  - "You want only your team to upload, with a secret token, and no cap on pastes per day."
  - "You need an open-source licence (MIT) you can read and audit."
chooseVs:
  - "You want to paste in a web page, with syntax highlighting and a preview, rather than use the command line."
  - "You want to publish pastes publicly, in an archive that search engines index."
  - "You want keyword alerts by email, which Pastebin includes even on free accounts."
  - "You want an account that keeps a list of your pastes in folders, which rustypaste does not have."
  - "You do not want to run a server, even a small one."
moving: "There is nothing to import. rustypaste has no Pastebin importer and Pastebin pastes are usually short-lived, so save any paste you still need as a file and upload it with curl and your upload token, adding an expiry if it should not stay. Swap Pastebin API calls in your scripts for a curl upload to your own address, and keep the delete token for removing files early. Pastebin folders, alerts, syntax highlighting and your list of pastes do not carry over."
faq:
  - q: Is rustypaste better than Pastebin?
    a: "rustypaste is better than Pastebin for sharing text, files and short links from the command line or a script, on your own server with no adverts and links that expire. Pastebin is better if you want to paste in a browser, with syntax highlighting, a public archive and keyword alerts."
  - q: Is rustypaste free?
    a: "Yes. rustypaste is free and open source under the MIT licence, with no paid edition, while Pastebin limits free accounts and shows adverts. To run rustypaste you need Cloudgate and a server, which hosted Cloudgate can provide, and the smallest one is enough."
  - q: Does rustypaste have a web page like Pastebin?
    a: "No. rustypaste has no web page to paste into and no user accounts; you upload with curl, the official rpaste tool or a third-party client such as ShareX. Pastebin.com is a website you paste into in any browser."
  - q: Can I import my Pastebin pastes into rustypaste?
    a: "Not automatically. rustypaste has no Pastebin importer, so save each Pastebin paste you still need as a file and upload it to rustypaste with curl to get a new link."
  - q: Is rustypaste private compared with Pastebin?
    a: "rustypaste keeps uploads on your own server, only people with your upload token can add files, and a file can expire, open only once or need a password. It does not encrypt files, so whoever runs the server can read them, and anyone with a link can open an unprotected file. Pastebin.com keeps private pastes behind your account and public ones in a searchable archive."
  - q: What are Pastebin's free account limits compared with rustypaste?
    a: "As of December 2026, a free Pastebin account allows 500 KB per paste, 20 new pastes a day and 10 private and 10 unlisted pastes, with adverts. rustypaste has no adverts and no cap on uploads; as Cloudgate sets it up, each upload can be up to 10 MB, which you can raise."
sources:
  - title: Pastebin PRO and account limits
    url: https://pastebin.com/pro
  - title: Pastebin FAQ
    url: https://pastebin.com/faq
  - title: Pastebin new paste
    url: https://pastebin.com/
  - title: Pastebin tools and apps
    url: https://pastebin.com/tools
  - title: rustypaste source code and README
    url: https://github.com/orhun/rustypaste
  - title: rustypaste licence (v0.18.2)
    url: https://github.com/orhun/rustypaste/blob/v0.18.2/LICENSE
  - title: rustypaste-cli (rpaste)
    url: https://github.com/orhun/rustypaste-cli
---

### rustypaste and Pastebin pricing

As of December 2026, Pastebin.com is free to use with adverts. Its PRO page says PRO accounts are sold out and shows no price. Free (Basic) and PRO accounts differ like this:

- **Basic**: 500 KB per paste, 20 new pastes a day, 10 private and 10 unlisted pastes, 3 alert keywords and adverts.
- **PRO**: 10 MB per paste, 250 new pastes a day, unlimited private and unlisted pastes, 15 alert keywords and no adverts.

rustypaste has no licence fee and no paid edition: every feature is in the free version. It is one small program that keeps files on disk with no database and needs only a few megabytes of memory, so it runs on the smallest server. Plan the disk for the files you keep.

### Command line or web page

This is the main difference. Pastebin is a website: you paste text into a box, choose the syntax, expiry and who can see it, and get a link.

rustypaste has no web page to paste into. You send a file or text to your own address with one curl command, or with the official rpaste tool, and it answers with a short link such as safe-toad.txt. That makes it easy to use in scripts, for example to post a nightly test report or a server log. Third-party clients include a ShareX profile for Windows.

### What rustypaste and Pastebin can share

Pastebin is built for text and code, with syntax highlighting, and Markdown pastes on PRO.

rustypaste shares text and files of any kind its settings allow, up to 10 MB each as Cloudgate sets it up. It serves text as plain text, with no highlighting or preview. It can also turn a long web address into a short link on your own domain, or fetch a file from another address and host it.

### Expiry, passwords and who can upload

Both let a paste expire and both offer a one-time link: Pastebin calls it burn after read, rustypaste calls it a one-shot file or link. Pastebin lets you set a password; rustypaste generates one for a protected file, and the file cannot be opened if the password is lost.

On Pastebin anyone can paste, and private pastes are visible only to you when you are signed in. rustypaste has no accounts: every upload needs your secret upload token, while anyone with a link can download. A separate delete token removes files early, and expired files are deleted on their own. rustypaste does not encrypt files, so whoever runs the server can read them.

### What Pastebin has that rustypaste lacks

- **A web page** to paste into from any browser.
- **Syntax highlighting** and a preview of code.
- **A public archive** that people and search engines can browse.
- **Keyword alerts** by email, 3 keywords on a free account and 15 on PRO.
- **Accounts and folders** that keep a list of your pastes.
- **Nothing to run**: it is a ready-made website.
