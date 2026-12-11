---
app: wastebin
vs: pastebin
vsUrl: https://pastebin.com
title: "wastebin vs Pastebin: code, privacy and price"
description: "wastebin vs Pastebin: wastebin is a free, self-hosted pastebin for code and Markdown with no ads; Pastebin is a public site with ads and limits. Compare them."
lede: "wastebin or Pastebin comes down to control: wastebin is a free, open-source pastebin on your own server, with no adverts or accounts, while Pastebin.com is a public paste site with adverts, a public archive and limits on free accounts. wastebin suits developers and small teams who share code, logs and notes by link. Pastebin suits people who want a well-known public site, a searchable archive, keyword alerts and third-party apps."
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
  - label: Code and Markdown
    app: "Highlighting for more than 170 languages; Markdown pastes open as a formatted page"
    vs: "Syntax highlighting; Markdown pastes on PRO only"
  - label: Expiry, burn after reading and password
    app: "10 minutes to 1 year, or never; burn after reading; optional password"
    vs: "10 minutes to 1 year, never, or burn after read; optional password"
  - label: Encryption
    app: "Pastes with a password are encrypted on your server (ChaCha20-Poly1305)"
    vs: "No encryption of pastes described; private pastes are hidden behind your account"
  - label: Limits
    app: "No accounts and no cap on pastes; 1 MB per paste by default, set by whoever runs it"
    vs: "Free accounts: 500 KB a paste, 20 pastes a day, 10 private and 10 unlisted pastes"
  - label: Public archive and apps
    app: "No archive or search; works in any browser, with a QR code and a simple API for scripts"
    vs: "Public archive indexed by search engines, keyword alerts, an API and third-party apps"
chooseApp:
  - "You share code, logs and config files and want them easy to read, with colours and line numbers for more than 170 languages."
  - "You write notes in Markdown and want them to open as a formatted page, without paying for a PRO account."
  - "You want pastes on your own web address, with no adverts, no sign-up and no daily cap."
  - "You want pastes to expire, delete themselves after the first view or need a password."
  - "You need an open-source licence (MIT) and a program small enough for the smallest server."
chooseVs:
  - "You want to publish pastes publicly, in an archive that search engines index."
  - "You want keyword alerts by email, which Pastebin includes even on free accounts."
  - "You want an account that lists your pastes in folders, which wastebin does not have."
  - "You want ready-made apps, browser extensions and editor plugins built for Pastebin's API."
  - "You want an admin or moderation screen, or you do not want to run a server at all."
moving: "There is nothing to import. wastebin has no Pastebin importer, so copy any paste you still need into a new wastebin paste, pick its language or Markdown, choose an expiry and whether it burns after reading, add a password for anything private and share the new link. wastebin has no accounts: only the browser that created a paste can delete it, so save the links you care about. It also has no sign-in, so anyone who can open your address can paste; keep the address for your team rather than publishing it. Pastebin folders, alerts and your list of pastes do not carry over."
faq:
  - q: Is wastebin better than Pastebin?
    a: "wastebin is better than Pastebin for sharing code, logs and Markdown notes by link from your own server, with no adverts, no accounts and pastes that expire. Pastebin is better for public pastes, a searchable archive, keyword alerts, accounts with folders and third-party apps."
  - q: Is wastebin free?
    a: "Yes. wastebin is free and open source under the MIT licence, with no paid edition, while Pastebin limits free accounts and shows adverts. To run wastebin you need Cloudgate and a server, which hosted Cloudgate can provide, and the smallest one is enough."
  - q: Can I import my Pastebin pastes into wastebin?
    a: "Not automatically. wastebin has no Pastebin importer, so copy each Pastebin paste you still need into a new wastebin paste and share the new link."
  - q: Is wastebin safer than Pastebin for private text?
    a: "wastebin keeps pastes on your own server, and a paste with a password is encrypted there, so only people with the password can read it. Pastebin.com does not describe encrypting pastes; its private pastes are hidden behind your account. wastebin encrypts on the server, not in the browser, so whoever runs the server must be trusted; send the password separately."
  - q: Does wastebin render Markdown like Pastebin PRO?
    a: "Yes. wastebin opens Markdown pastes as a formatted page with tables and task lists, with a toggle back to the source, and it is free. Pastebin.com keeps Markdown pastes for PRO accounts, which are listed as sold out as of December 2026."
  - q: What are Pastebin's free account limits compared with wastebin?
    a: "As of December 2026, a free Pastebin account allows 500 KB per paste, 20 new pastes a day and 10 private and 10 unlisted pastes, with adverts. wastebin has no accounts, no adverts and no cap on pastes; it allows 1 MB per paste by default, and the person who runs it can change that."
sources:
  - title: Pastebin PRO and account limits
    url: https://pastebin.com/pro
  - title: Pastebin FAQ
    url: https://pastebin.com/faq
  - title: Pastebin new paste
    url: https://pastebin.com/
  - title: Pastebin tools and apps
    url: https://pastebin.com/tools
  - title: wastebin source code and README
    url: https://github.com/matze/wastebin
  - title: wastebin 3.9.0 release
    url: https://github.com/matze/wastebin/tree/c829df9d116368459541b145350ea319d7a04b26
---

### wastebin and Pastebin pricing

As of December 2026, Pastebin.com is free to use with adverts. Its PRO page says PRO accounts are sold out and shows no price. Free (Basic) and PRO accounts differ like this:

- **Basic**: 500 KB per paste, 20 new pastes a day, 10 private and 10 unlisted pastes, 3 alert keywords and adverts.
- **PRO**: 10 MB per paste, 250 new pastes a day, unlimited private and unlisted pastes, 15 alert keywords, Markdown pastes and no adverts.

wastebin has no licence fee and no paid edition. It is one small program that keeps every paste, compressed, in a single database file, so it runs on the smallest server.

### Code and Markdown in wastebin and Pastebin

Both are built for text and code: you paste it, choose the language and get a link.

wastebin highlights more than 170 languages with line numbers, and a link can point to the exact lines you mean. Markdown pastes open as a formatted page with tables and task lists, with one click back to the source. It has nine colour themes in light and dark mode, keyboard shortcuts, raw and download views, and a QR code to open a paste on a phone. Scripts can create pastes through a simple web request.

Pastebin highlights code too, but keeps Markdown pastes, with links and images, for PRO accounts.

### Privacy and encryption in wastebin and Pastebin

Pastebin's FAQ does not describe encrypting pastes. Its private pastes are visible only to you when you are signed in, unlisted pastes to anyone with the link, and public pastes appear in its archive, which search engines index.

wastebin keeps everything on your own server, with no public archive. Both tools let a paste expire, from 10 minutes to a year or never, delete itself after the first view, or need a password. In wastebin a password also encrypts the paste on the server, with ChaCha20-Poly1305. This is not in-browser encryption, so the server sees the text as it arrives.

### Accounts and who can paste

Pastebin has accounts, with folders that list your pastes, and guests can paste without one.

wastebin has no accounts, no admin screen and no list of pastes. The browser that created a paste can delete it. Anyone who can open your address can paste, and wastebin's own documentation advises against putting it on the open internet without a rate limit, so it suits a team address more than a public one. It shares text only, with no file uploads.

### What Pastebin has that wastebin lacks

- **A public archive** that people and search engines can browse.
- **Keyword alerts** by email, 3 keywords on a free account and 15 on PRO.
- **Accounts and folders** that keep a list of your pastes.
- **An ecosystem of tools**: an API, browser extensions, desktop apps and apps for iPhone and Android.
- **Nothing to run**: it is a ready-made website.
