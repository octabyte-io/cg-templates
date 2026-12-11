---
app: espial
vs: pinboard
vsUrl: https://pinboard.in
title: "Espial vs Pinboard: price, features, hosting"
description: "Espial vs Pinboard: Espial is a free, open-source, Pinboard-style bookmark list on your own server; Pinboard is a paid service from $27 a year."
lede: "Espial or Pinboard comes down to who runs it: Espial is a free, open-source bookmark manager on your own server that looks and works much like Pinboard, while Pinboard is a paid service at $27 a year, or $44 a year with page archiving and full-text search. Espial suits people and small teams who want Pinboard's plain tagged list without a fee. Pinboard suits one person who wants nothing to look after and search inside saved pages."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "$27 a year, or $44 a year with archiving and full-text search; a 7-day refund window"
  - label: Hosting
    app: "On your own server, in one SQLite database file"
    vs: "Pinboard's own service only"
  - label: Source code
    app: "Open source, AGPL-3.0-or-later"
    vs: "Proprietary"
  - label: Accounts and public pages
    app: "Several accounts on one server; each has a public page of its shared links with an RSS feed"
    vs: "One account per person; public bookmarks on your profile, with RSS feeds and a network of other users"
  - label: Notes
    app: "A separate notes list, in plain text or Markdown"
    vs: "Notes alongside your bookmarks"
  - label: Page copies and search
    app: "No page copies in this setup; search covers your bookmark fields, not the page text"
    vs: "Archived copy of each page and search inside it on the $44 archiving account, up to 32 MB a link"
  - label: Browser and phone
    app: "A bookmarklet; an Android app for the Share menu; no iPhone app"
    vs: "Safari, Chrome and Firefox extensions, bookmarklets, saving by email and third-party phone apps"
  - label: Import from Pinboard
    app: "Yes: Pinboard's JSON export, with tags, notes and private and read-later flags"
    vs: "Not needed"
chooseApp:
  - "You want no yearly fee: Espial is free, with no paid edition and no bookmark limit."
  - "You want Pinboard's own plain, text-first look, with the same tags, notes, read-later flag and private or public links."
  - "You want your bookmarks on a server you control, in one database file that is easy to back up."
  - "Several people need their own accounts on one server, each with a public page of shared links."
  - "You want an open-source app (AGPL) with an API key per user for adding links from scripts."
chooseVs:
  - "You want search inside the text of every saved page, which Pinboard's archiving account does and Espial in this setup does not."
  - "You would rather pay a small yearly fee than look after a server, its updates and its backups."
  - "You want official browser extensions for Safari, Chrome and Firefox, or saving links by email."
  - "You use an iPhone app that works with Pinboard, such as Pins for Pinboard or Pushpin."
  - "You want to follow other people's public bookmarks in Pinboard's network."
moving: "In Pinboard, open the export page from your settings and download your bookmarks in JSON format. Sign in to Espial as admin, open Settings, then Import / Export, and import the file as Pinboard JSON: your links come across with their titles, notes, tags and private and read-later flags. Drag the bookmarklet from Espial's Settings page to your browser's bar to save new links, and create accounts for other people from the server's command line, since Espial has no sign-up page. Pinboard's archived page copies and full-text index do not move across, so keep your Pinboard export, and an archive backup if you have the archiving account, before your subscription ends."
faq:
  - q: Is Espial better than Pinboard?
    a: "Espial is better than Pinboard for people who want a free, self-hosted bookmark list that looks and works like Pinboard, with an account for each person. Pinboard is better for someone who wants a managed service, official browser extensions and, on its $44 archiving account, search inside saved pages."
  - q: Is Espial free?
    a: "Yes. Espial is free and open source under the AGPL-3.0-or-later licence, with no paid edition, while Pinboard costs $27 a year. To run Espial you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Pinboard cost compared with Espial?
    a: "As of December 2026, Pinboard costs $27 a year for a standard account and $44 a year for an account with archiving and full-text search, with discounts for several years. Espial has no fee; you pay only for the server it runs on."
  - q: Can I import my Pinboard bookmarks into Espial?
    a: "Yes. Export your Pinboard bookmarks as JSON and import the file in Espial under Settings, Import / Export; tags, notes and private and read-later flags come across. Pinboard's archived page copies do not move to Espial."
  - q: Does Espial search inside saved pages like Pinboard?
    a: "No, not as Cloudgate installs it. Espial searches each bookmark's address, title, notes and tags, with filters for private, unread and starred links. Pinboard searches the text of saved pages only on its $44 archiving account."
  - q: Is there an Espial app for iPhone or Android?
    a: "Espial has an Android app, espial-share-android, that saves links from the Share menu, but no iPhone app. Pinboard has no app of its own either; it lists third-party apps such as Pins for Pinboard and Pushpin on iPhone and Pinkt on Android."
sources:
  - title: Pinboard sign-up and prices
    url: https://pinboard.in/signup/
  - title: Pinboard FAQ
    url: https://pinboard.in/faq/
  - title: Pinboard how-to
    url: https://pinboard.in/howto/
  - title: Pinboard resources and apps
    url: https://pinboard.in/resources/
  - title: Espial README
    url: https://github.com/jonschoning/espial/blob/v0.0.42/README.md
  - title: Espial changelog
    url: https://github.com/jonschoning/espial/blob/v0.0.42/changelog.md
  - title: Espial share app for Android
    url: https://github.com/jonschoning/espial-share-android
---

### Espial and Pinboard pricing

As of December 2026, Pinboard has two accounts, both billed yearly in US dollars:

- **Standard**: $27 a year, for bookmarks, tags, notes, a read-later list and private links.
- **Archiving**: $44 a year, which adds a saved copy of each bookmarked page and search inside the text of those pages.

There is no free plan. Pinboard gives discounts for signing up for several years, and the fee is fully refundable within seven days of signing up.

Espial has no fee, no paid edition and no locked features. Your cost is the server, and Espial is light: it is one app that keeps everything in a single SQLite file, so Cloudgate runs it on its smallest server size.

### Hosting and privacy

Pinboard is an independent service that runs on its own servers. Its FAQ advises against storing truly sensitive information there.

Espial runs on a server you choose, so your bookmarks and notes stay with you. The trade-off is that you look after the server, its updates and its backups. Back up its one data volume and you have every account, bookmark and note.

### Bookmarks, tags and public pages

The two work the same way, because Espial was built in Pinboard's style: a plain list of links with tags, notes, a read-later (unread) flag and a private or public switch. Espial adds stars, a tag cloud, filters for private, public, unread, untagged and starred links, sorting by date, title or address, a dark mode and 14 interface languages. Its notes list keeps short notes in plain text or Markdown, apart from your bookmarks.

Each Espial account has a page that shows its public bookmarks, with an RSS feed, much like a Pinboard profile. You can make new bookmarks private by default, or turn on Privacy Lock to keep a whole account private. Pinboard adds tag bundles, saving by email and a network for following other users' public bookmarks.

### Page copies and full-text search

Pinboard's archiving account saves a copy of each page, up to 32 MB a link, and searches inside the saved text. The index can take up to 48 hours to build and then updates nightly.

Espial searches the fields of each bookmark, not the text of the page. It can send pages to the Wayback Machine or to a separate ArchiveBox, but that is turned off in Cloudgate's template, so it keeps no page copies. If you need searchable page copies, [ArchiveBox](../../templates/archivebox/) is in the catalogue too.

### Browser, phone and accounts

Pinboard has extensions for Safari, Chrome and Firefox, several bookmarklets and third-party phone apps. Espial has a bookmarklet that opens a small window with the page's address, title and the text you selected, an Android app for the Share menu, and an API for adding links from scripts. It has no browser extension and no iPhone app.

Espial has no sign-up page or admin screen for users: Cloudgate creates an admin account, and you add more accounts from the server's command line.
