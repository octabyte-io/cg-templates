---
app: paaster
vs: pastebin
vsUrl: https://pastebin.com
title: "Paaster vs Pastebin: privacy, price, limits"
description: "Paaster vs Pastebin: Paaster encrypts every paste in your browser on your own server; Pastebin is a public site with ads and limits. Compare privacy and price."
lede: "Paaster or Pastebin comes down to privacy: Paaster encrypts every paste in your browser, with no way to turn it off, so its own server cannot read it, while Pastebin.com is a public paste site with adverts, a public archive and limits on free accounts. Paaster suits teams that share code, logs or private notes and want links that expire. Pastebin suits people who want a well-known public site, a searchable archive, keyword alerts and third-party apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free with adverts; PRO accounts are listed as sold out, with no price shown"
  - label: Hosting
    app: "On your own server and web address"
    vs: "Pastebin.com only"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Encryption
    app: "Always on, in the browser; the key stays in the link and never reaches the server"
    vs: "No in-browser encryption described; private pastes are hidden behind your account"
  - label: Expiry and protection
    app: "Delete once viewed, after minutes to months, or never; optional passphrase"
    vs: "10 minutes to 1 year, never, or burn after read; optional password"
  - label: Limits
    app: "No cap on pastes; 10 MB per upload by default, set by whoever runs it"
    vs: "Free accounts: 500 KB a paste, 20 pastes a day, 10 private and 10 unlisted pastes"
  - label: Your list of pastes
    app: "Kept in your browser, or in an optional account with two-factor sign-in"
    vs: "Kept in your Pastebin account"
  - label: Public archive and alerts
    app: "None: every paste is private by link"
    vs: "Public archive indexed by search engines, plus keyword alerts by email"
chooseApp:
  - "You share code, logs or private notes and want the server unable to read them, with no way to forget to turn encryption on."
  - "You want pastes on your own web address, with no adverts."
  - "You want to drop in files and move a paste from your phone to your computer with a short code."
  - "You want no cap on how many pastes people make each day."
  - "You need an open-source licence (AGPL-3.0) you can read and audit."
chooseVs:
  - "You want to publish pastes publicly, in an archive that search engines index."
  - "You want keyword alerts by email, which Pastebin includes even on free accounts."
  - "You want ready-made apps, browser extensions and editor plugins, which developers have built for Pastebin's API."
  - "You want a well-known site that has been running for years, rather than a smaller, younger project."
  - "You do not want to run a server."
moving: "There is nothing to import. Paaster has no Pastebin importer and Pastebin's pastes are not encrypted, so copy any paste you still need into a new Paaster paste and share the new link. Set when it expires from the paste's owner panel and add a passphrase for anything sensitive, sending it another way. Paaster keeps the pastes you make in a list in your browser; create an account if you want that list on other devices. Pastebin folders, alerts and your list of pastes do not carry over."
faq:
  - q: Is Paaster better than Pastebin?
    a: "Paaster is better than Pastebin for sharing private code, logs or notes, because it always encrypts each paste in the browser and runs on your own server with no adverts. Pastebin is better for public pastes, a searchable archive, keyword alerts and third-party apps."
  - q: Is Paaster free?
    a: "Yes. Paaster is free and open source under the AGPL-3.0 licence, with no paid edition, while Pastebin limits free accounts and shows adverts. To run Paaster you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can the Paaster server read my pastes?
    a: "No. Paaster encrypts each paste in your browser, and the key stays in the part of the link after the # sign, which browsers never send to the server. Pastebin.com does not describe encrypting pastes this way. With either tool, anyone who has the full link can open a paste, so add a passphrase or password for anything sensitive."
  - q: What are Pastebin's free account limits compared with Paaster?
    a: "As of December 2026, a free Pastebin account allows 500 KB per paste, 20 new pastes a day and 10 private and 10 unlisted pastes, with adverts. Paaster has no adverts and no cap on pastes; uploads are limited to 10 MB by default, which the person who runs it can change."
  - q: Can I upload files to Paaster and Pastebin?
    a: "Yes in Paaster: drag a file onto the page and it is encrypted and shared like any paste, up to 10 MB by default. Pastebin keeps direct file uploads for PRO accounts, which its PRO page lists as sold out."
  - q: Can I move my Pastebin pastes to Paaster?
    a: "Not automatically. Paaster has no Pastebin importer, so copy each paste you still need into a new Paaster paste and share the new link."
sources:
  - title: Pastebin PRO and account limits
    url: https://pastebin.com/pro
  - title: Pastebin FAQ
    url: https://pastebin.com/faq
  - title: Pastebin tools and apps
    url: https://pastebin.com/tools
  - title: Paaster source code and README
    url: https://github.com/WardPearce/paaster
  - title: Paaster documentation
    url: https://docs.paaster.io
---

### Paaster and Pastebin pricing

As of December 2026, Pastebin.com is free to use with adverts. Its PRO page says PRO accounts are sold out and shows no price. Free (Basic) and PRO accounts differ like this:

- **Basic**: 500 KB per paste, 20 new pastes a day, 10 private and 10 unlisted pastes, 3 alert keywords, adverts and a captcha.
- **PRO**: 10 MB per paste, 250 new pastes a day, unlimited private and unlisted pastes, 15 alert keywords, Markdown pastes, direct file uploads and no adverts.

Paaster has no licence fee and no paid edition. You pay only for the server it runs on, which also holds a small MongoDB database.

### Encryption and privacy in Paaster and Pastebin

This is the main difference. Paaster encrypts each paste in your browser before it is sent, and its makers have said encryption will never be optional. The key stays in the part of the link after the # sign, which browsers never send to the server, so whoever runs the server stores only data it cannot read. You still trust that person not to change Paaster's code, which is why its makers recommend using an instance you host or trust.

Pastebin's FAQ does not describe encrypting pastes. Its private pastes are visible only to you when you are signed in, unlisted pastes to anyone with the link, and public pastes appear in its archive, which search engines index.

### Sharing features in Paaster and Pastebin

Both let a paste expire after a set time or after it is first read, and both can protect a paste with a password or passphrase. Both highlight code. Paaster also shows Markdown formatted, which Pastebin keeps for PRO, and takes files by drag and drop.

Paaster adds a QR code for each paste, Send to device, which moves a paste to another device with a code that works for five minutes, keyboard shortcuts, 28 themes and an interface in 20 languages. It keeps a searchable list of the pastes you made in your browser, and an optional account with two-factor sign-in keeps that list across devices.

### What Pastebin has that Paaster lacks

- **A public archive** that people and search engines can browse.
- **Keyword alerts** by email, 3 keywords on a free account and 15 on PRO.
- **Folders** for the pastes in your account.
- **An ecosystem of tools**: third-party apps for iPhone and Android, browser extensions and plugins for VS Code and other editors. Paaster has its own command-line tool and works in any browser, with no phone app.
- **Nothing to run**: it is a ready-made website.
