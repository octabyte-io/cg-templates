---
title: "Suwayomi: self-hosted manga reader server"
tagline: A self-hosted manga reader server, like Mihon in any browser.
category: reading
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate shows, then add an extension repository in the settings and install sources before you add series.
license: MPL-2.0
goodFor: Manga and comic readers who use Mihon or Tachiyomi and want one library, with downloads and reading progress, on their own server
features:
  - title: Mihon sources on your server
    text: Suwayomi installs and runs the same source extensions as the Android app Mihon (formerly Tachiyomi), so you can search and browse them in the browser.
  - title: A library that keeps up
    text: Sort series into categories, and Suwayomi checks them for new chapters on a schedule and lists the latest ones on its Updates page.
  - title: Chapters for offline reading
    text: Download chapters by hand or automatically as they come out, optionally as CBZ files.
  - title: Your own manga and comics
    text: The Local source reads series you already have as folders of images, ZIP or CBZ, RAR or CBR, and EPUB files.
  - title: Mihon and Tachiyomi backups
    text: Restore a backup from Mihon or Tachiyomi to bring your library over, and Suwayomi makes its own automatic backups in the same format.
  - title: Tracking
    text: Keep your reading progress in step with MyAnimeList, AniList, MangaUpdates and other trackers.
  - title: Phones and e-readers
    text: Read in the browser or install it as an app, use the Suwayomi extension in Mihon, sync progress with KOReader, or open the OPDS catalogue in an e-reader app.
faq:
  - q: Is Suwayomi free?
    a: Yes. Suwayomi is free, open-source software under the MPL-2.0 licence, with no paid edition. You pay only for your server and its disk. It comes with no manga of its own; you add the sources you want to read from.
  - q: Is Suwayomi the same as Tachiyomi or Mihon?
    a: No, Suwayomi is their server counterpart. Mihon (formerly Tachiyomi) is an Android app, while Suwayomi, formerly called Tachidesk, runs the same source extensions on a server and lets you read in any browser. It reads Mihon and Tachiyomi backups, and Mihon can read from it through the Suwayomi extension.
  - q: How do I sign in to Suwayomi the first time?
    a: Sign in with the user name admin and the password Cloudgate generated, which the Cloudgate console shows for the app. Cloudgate sets this login every time the app starts, so a password changed in Suwayomi's own settings won't stick; change it in the stack's variables in Cloudgate instead.
  - q: Why is my Suwayomi library empty?
    a: Suwayomi starts with no manga and no sources. In the settings, add a Mihon- or Tachiyomi-compatible extension repository, install the source extensions you want from Browse, then search for series and add them to your library. Series you already have as files can be read through the Local source.
  - q: Can I import my Mihon or Tachiyomi library into Suwayomi?
    a: Yes. Make a backup in Mihon or Tachiyomi and restore it in Suwayomi to bring your library over. Suwayomi's own automatic backups use the same format.
  - q: Can I read Suwayomi on my phone or e-reader?
    a: Yes. The web reader works on phones and tablets and can be installed as an app from the browser. Mihon and its forks can read from your server through the Suwayomi extension, KOReader can sync reading progress, and e-reader apps can open Suwayomi's OPDS catalogue.
  - q: How do I back up self-hosted Suwayomi?
    a: "Back up Suwayomi's one volume (suwayomi-data), which holds your library, settings, downloaded chapters, extensions and Suwayomi's own daily backups, and keep a copy of the AUTH_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/library.webp
    alt: "The Suwayomi Library page, with a left menu for Library, Updates, History, Browse, Downloads, Settings and About, a blue top bar with search, random, filter, refresh and select buttons, and four sample series covers: Bakery on Pier Street, Lighthouse Diaries, Moon Garden and Tram Line Nine"
    caption: "Your library of series, ready to read in the browser."
  - src: screenshots/series-page.webp
    alt: "The Suwayomi page for the sample series Lighthouse Diaries by Harbor Comics Club, with its cover, status Ongoing, source Local source, In library and Tracking buttons, a description and a Slice of life genre, and a list of 3 chapters on the right with download and filter buttons and a Resume button"
    caption: "A series page, with its chapters, downloads and a button to pick up where you left off."
---

Suwayomi is a free, open-source, self-hosted manga reader server: it brings the Android app Mihon (formerly Tachiyomi) to your own server, so you can follow series, download chapters and read them in any browser. It was previously called Tachidesk.

Suwayomi runs the same source extensions as Mihon. You add an extension repository, install the sources you want, and add series to a library sorted into categories. Suwayomi checks for new chapters, downloads them for offline reading, and keeps your progress in step with trackers such as MyAnimeList and AniList. A reader who follows a dozen ongoing series in Mihon, for example, could restore a Mihon backup into Suwayomi and carry on with the same library on a laptop, a tablet and an e-reader.

It also reads manga and comics you already have as folders, CBZ, CBR or EPUB files. Unlike Kavita or Komga, which are built for files you own, Suwayomi is built around following ongoing series from sources. It includes no manga or sources of its own.

Mihon can read from your server through the Suwayomi extension, KOReader can sync progress, and e-reader apps can open its OPDS catalogue. Cloudgate installs Suwayomi on a server Cloudgate provides or one you connect, gives it a secure web address and turns on its login.
