---
app: suwayomi
vs: kavita
vsUrl: https://www.kavitareader.com
title: "Suwayomi vs Kavita: manga sources or your files"
description: "Suwayomi vs Kavita: Suwayomi follows ongoing manga through Mihon sources; Kavita reads the comics and e-books you own. Both are free and self-hosted."
lede: "Suwayomi or Kavita depends on where your manga comes from: Suwayomi is a free manga server that runs Mihon (Tachiyomi) source extensions to follow ongoing series and download new chapters, while Kavita is a free reading server for the comics, manga and e-books you already have as files. Suwayomi suits one reader moving a Mihon library to a server. Kavita suits households and clubs sharing their own collection, with an account for each reader."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay for the server"
    vs: "Free and open source; optional Kavita+ at $4 a month for outside metadata, ratings and progress sync"
  - label: Hosting
    app: "Self-hosted: Docker, or desktop bundles for Windows, macOS and Linux"
    vs: "Self-hosted on your own server"
  - label: Source code
    app: "MPL-2.0"
    vs: "GPL-3.0"
  - label: Where manga comes from
    app: "Mihon and Tachiyomi source extensions you add, plus your own files through the Local source"
    vs: "Only your own files: one folder per series, scanned into libraries"
  - label: File formats
    app: "Folders of images, ZIP or CBZ, RAR or CBR, and EPUB in the Local source"
    vs: "CBZ, CBR and other comic archives, folders of images, EPUB and PDF"
  - label: Readers and accounts
    app: "One login for the server, set by its user name and password settings"
    vs: "An account per reader with their own progress; the admin limits libraries and age ratings"
  - label: Tracking
    app: "MyAnimeList, AniList, MangaUpdates and other trackers, free"
    vs: "Progress sync with AniList, MyAnimeList and others through the paid Kavita+"
  - label: Phones and e-readers
    app: "Installable web app, the Suwayomi extension in Mihon, KOReader sync and an OPDS catalogue"
    vs: "Web reader, OPDS apps, the Kavita extension in Mihon, KOReader sync and email to a Kindle"
chooseApp:
  - "You read ongoing series in Mihon or Tachiyomi and want the same sources and library on a server and in any browser."
  - "You want new chapters checked for and downloaded automatically as they come out."
  - "You want to restore a Mihon or Tachiyomi backup and keep going with the same library."
  - "You want free tracking with MyAnimeList, AniList or MangaUpdates."
chooseVs:
  - "Your comics, manga and e-books are files you already own, and you want them sorted into series with covers and metadata."
  - "Several people share one collection, each with their own account, progress and allowed libraries."
  - "You also read EPUB and PDF books, with an e-book reader that has fonts, themes, highlights and notes."
  - "You don't want to depend on third-party source extensions, which can break when the sites they read change."
moving: "Kavita reads files, and Suwayomi's Local source reads the same kinds of files, so your collection itself can move: copy each series folder, with its chapters as CBZ, CBR or EPUB files or folders of images, into the local folder in Suwayomi's data volume, and the series appear under the Local source. PDF files and Kavita's accounts, reading lists, collections, highlights and reading progress do not carry over. If you came to Kavita from Mihon, restoring a Mihon or Tachiyomi backup in Suwayomi brings that library back instead."
faq:
  - q: Is Suwayomi better than Kavita?
    a: "Suwayomi is better than Kavita for following ongoing manga through Mihon (Tachiyomi) source extensions, with new chapters downloaded for you. Kavita is better than Suwayomi for reading comics, manga and e-books you already own, shared with several readers who each have an account."
  - q: Is Suwayomi free?
    a: "Yes. Suwayomi is free and open source under the MPL-2.0 licence, with no paid edition, and Kavita is free under GPL-3.0 with an optional Kavita+ subscription. To run Suwayomi you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can Suwayomi read my own manga files like Kavita?
    a: "Yes. Suwayomi's Local source reads series you already have as folders of images, ZIP or CBZ, RAR or CBR, and EPUB files. Kavita is built around your own files, with series metadata, collections and an account per reader."
  - q: Can I use Kavita or Suwayomi from Mihon?
    a: "Yes, both. Suwayomi has a Suwayomi extension for Mihon and its forks, and Kavita has a Kavita extension for Mihon that reads its OPDS feed. Kavita's extension marks chapters as read but does not sync page progress."
  - q: Can I import my Kavita library into Suwayomi?
    a: "Only the files. Copy your series folders into Suwayomi's local folder and Suwayomi reads them through its Local source. Kavita's accounts, reading progress, collections and PDF files do not move to Suwayomi."
  - q: Do Suwayomi and Kavita come with manga?
    a: "No. Suwayomi comes with no sources; you add an extension repository and install the sources you want. Kavita has no store or catalogue and shows only the files you add."
sources:
  - title: Kavita website and Kavita+
    url: https://www.kavitareader.com
  - title: Kavita wiki, Mihon and Tachiyomi guide
    url: https://wiki.kavitareader.com/guides/3rdparty/tachi-like/
  - title: Kavita wiki, KOReader guide
    url: https://wiki.kavitareader.com/guides/3rdparty/koreader/
  - title: Kavita source code
    url: https://github.com/Kareadita/Kavita
  - title: Suwayomi-Server README
    url: https://github.com/Suwayomi/Suwayomi-Server/blob/v2.4.2373/README.md
  - title: Suwayomi Local source
    url: https://github.com/Suwayomi/Suwayomi-Server/blob/v2.4.2373/docs/Local-Source.md
  - title: Suwayomi-Server Docker
    url: https://github.com/Suwayomi/Suwayomi-Server-docker
---

### Following series or reading your files

This is the difference that decides most choices. Suwayomi is the server version of the Android app Mihon (formerly Tachiyomi). You add a Mihon-compatible extension repository, install the sources you want, and add series to a library sorted into categories. Suwayomi checks them for new chapters on a schedule and can download each one as it comes out. It includes no manga or sources of its own, and sources depend on third-party sites that can change or disappear.

[Kavita](../../templates/kavita/) has no sources and no store. It scans the folders you give it and groups the files into series with covers, writers and genres. It suits a collection you already own: comic archives, scans or DRM-free e-books.

Suwayomi can read your own files too, through its Local source, and Kavita can be read from Mihon through its own extension. Each is still built around one side.

### Suwayomi and Kavita pricing

As of December 2026, both cost nothing to use. Suwayomi is MPL-2.0 open source with no paid edition, and every feature, tracking included, is free.

Kavita is GPL-3.0 open source and every reading feature is free. Kavita+ is an optional subscription at $4 a month, with the first month at $2 using the code FIRSTTIME. It adds progress sync with AniList, MyAnimeList and other services, outside ratings and reviews, recommendations and automatic metadata, for every user on the server.

With either, you pay for the server and its disk. Downloaded chapters and comic archives take space, so plan the disk for your library.

### Readers and accounts

Kavita gives each person an account with their own reading progress, and the admin decides which libraries and age ratings each person can see. It has readers for comics one page or two pages at a time, a long-strip reader for webtoons, and an e-book reader with fonts, themes, highlights and notes.

Suwayomi has one login for the whole server, set by its user name and password settings, and a web reader for manga and comics. It suits one reader, or a few who share the same library.

### Phones, e-readers and tracking

Both work in a phone's browser and both offer an OPDS catalogue for e-reader apps.

- **Suwayomi**: install the web reader as an app, read from Mihon and its forks through the Suwayomi extension, sync progress with KOReader, and track with MyAnimeList, AniList, MangaUpdates and others for free.
- **Kavita**: the Kavita extension for Mihon and Komikku marks whole chapters as read but does not sync page progress. KOReader has two-way progress sync since Kavita 0.8.7, and Kavita can email books to a Kindle. Tracker sync is part of Kavita+.

### Backups and moving a library

Suwayomi restores backups from Mihon and Tachiyomi and makes its own automatic backups in the same format, so a phone library can move to the server and back. Kavita's library lives in your folders: your files stay as they are, and Kavita reads them in place.
