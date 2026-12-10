---
app: stash
vs: jellyfin
title: "Stash vs Jellyfin: tagging, playback and apps"
description: "Stash vs Jellyfin: both are free and self-hosted. Stash tags and curates video and image collections; Jellyfin streams films and series to TVs and phones."
lede: "Stash or Jellyfin comes down to what you do with your videos: Stash is built to tag, search and curate a large personal collection of videos and images, while Jellyfin is a media server that streams films, series and music to TVs and phones. Both are free and open source. Stash suits people who want scene markers, galleries and a duplicate checker in the browser. Jellyfin suits families who want posters, seasons and apps on every screen."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; funded by donations. You pay for the server and its storage"
    vs: "Free, with no paid tier; its official apps are free too. You pay for the server and its storage"
  - label: Hosting
    app: "Self-hosted on Windows, macOS, Linux or Docker"
    vs: "Self-hosted, with accounts on your own server"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, GPL-2.0"
  - label: Built for
    app: "Tagging and curating individual videos and images"
    vs: "Films, TV series and music, with home videos and photos as extra library types"
  - label: Organizing
    app: "Tags, people, studios, groups, scene markers and saved filters"
    vs: "Libraries sorted by film, series, season and episode, with posters and descriptions"
  - label: Details filled in for you
    app: "Auto Tag from file names, plus optional scrapers and plugins"
    vs: "Posters, descriptions and subtitles fetched online, or read from files next to your media"
  - label: Watching
    app: "Built-in web player, DLNA and AirPlay; no official phone or TV apps"
    vs: "Free official apps for Android, iPhone, Android TV, Fire TV, Roku, LG, Samsung and Xbox"
  - label: Accounts
    app: "One optional username and password, plus API keys"
    vs: "An account for each person, with parental controls"
chooseApp:
  - "You want to tag a large collection of individual videos and images by people, places, studios and your own tags."
  - "You want scene markers to jump to a moment inside a video, and image galleries next to your videos."
  - "You want a duplicate checker that finds the same video saved at a different size or quality."
  - "You mostly watch at a computer in a web browser and don't need TV or phone apps."
chooseVs:
  - "Your library is mostly films and TV series, and you want posters, seasons and a \"Next Up\" row."
  - "Your family watches on TVs and phones: Jellyfin has free official apps for most screens, and Stash has none."
  - "You want an account for each person, with their own watched list and parental controls."
  - "You want features for sharing a library, such as Quick Connect sign-in on a TV and SyncPlay for watching together."
moving: "Your files work as they are in both apps, so moving is a matter of pointing the other app at the same videos. Upload them to Stash at its second, File Browser address that comes with the Cloudgate template, then run Scan in Settings > Tasks, and Generate if you want preview clips and thumbnails. Nothing else carries over: Jellyfin's posters, descriptions, watch history and accounts have no importer in Stash, and Stash's tags, markers and galleries do not move to Jellyfin. Many people run both, Jellyfin for films and series and Stash for the collection they tag."
faq:
  - q: Is Stash better than Jellyfin?
    a: "Stash is better than Jellyfin for tagging and curating a large personal collection of videos and images, with scene markers, galleries and a duplicate checker. Jellyfin is better than Stash for films and TV series, with posters, seasons, family accounts and free apps for TVs and phones."
  - q: Is Stash free?
    a: "Yes. Stash is free and open source under the AGPL-3.0 licence, with no paid edition, and Jellyfin is free under the GPL-2.0 licence. To run Stash you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Stash have apps for TVs and phones like Jellyfin?
    a: "No. Stash has no official phone or TV apps; you use it in a web browser, and it can play to devices over DLNA and AirPlay. Jellyfin has free official apps for Android, iPhone, Android TV, Fire TV, Roku, LG and Samsung TVs and Xbox."
  - q: Can I move my Jellyfin library to Stash?
    a: "Your video files, yes: Stash scans the same files Jellyfin reads. Jellyfin's posters, descriptions, accounts and watch history do not move to Stash, which has no Jellyfin importer, so you tag your collection in Stash yourself or with Auto Tag from file names."
  - q: Can I use Stash and Jellyfin together?
    a: "Yes. Stash and Jellyfin are separate apps, so you can run Jellyfin for films and series on your TVs and Stash for the collection of videos and images you want to tag. On Cloudgate each one is its own template with its own web address."
sources:
  - title: Jellyfin
    url: https://jellyfin.org
  - title: Jellyfin clients
    url: https://jellyfin.org/downloads/clients/
  - title: Jellyfin libraries
    url: https://jellyfin.org/docs/general/server/libraries/
  - title: Stash README (v0.32.0)
    url: https://github.com/stashapp/stash/blob/v0.32.0/README.md
  - title: Stash manual
    url: https://github.com/stashapp/stash/tree/v0.32.0/ui/v2.5/src/docs/en/Manual
  - title: Stash v0.32.0 changelog
    url: https://github.com/stashapp/stash/blob/v0.32.0/ui/v2.5/src/docs/en/Changelog/v0320.md
  - title: Stash licence
    url: https://github.com/stashapp/stash/blob/v0.32.0/LICENSE
---

### Stash and Jellyfin pricing

As of December 2026, neither app has a price. Stash is free under the AGPL-3.0 licence, with no paid edition; the project is funded through GitHub Sponsors and Open Collective. Jellyfin is free under the GPL-2.0 licence, with no premium tier, and its official apps are free too.

Your cost for either is the server and its storage. Stash keeps its data in a built-in SQLite database, but making preview clips, thumbnails and converted video takes processor time and disk space. Jellyfin recommends 4 to 8 GB of memory, and the disk must hold your whole library.

### What each one is built for

Jellyfin is a media server for films, TV series and music. It sorts them into libraries with posters, seasons and episodes, and its client apps support those types best. It can also hold home videos and photos as their own library types.

Stash is a video and image organizer. It scans the folders you choose and lists every video and image, including images inside ZIP archives, so you can describe and sort each file. It does not fetch film or series details the way Jellyfin does.

### Tagging, markers and duplicates

This is where Stash goes further. In Stash you can:

- tag each video and image with people, studios, groups and your own tags, then filter, sort and save the views you use most
- add scene markers that save a moment inside a video
- group images into galleries from a folder, a ZIP archive or by hand
- find duplicate videos with a checker that compares how they look, so it catches the same video at a different size or quality

Details can come from file names with Auto Tag, or from optional community scrapers and plugins that look them up online. Stash also has a GraphQL API with API keys for your own scripts.

### Watching, apps and accounts

Jellyfin has free official apps for Android, iPhone and iPad, Android TV and Fire TV, Roku, LG and Samsung TVs and Xbox. Each person gets their own account with a watched list and resume point, and parents can set age ratings and viewing hours.

Stash plays videos in its built-in web player, with preview clips, thumbnails and subtitles. It can also serve videos to TVs over DLNA and play to AirPlay devices, but it has no official phone or TV apps. Sign-in is one username and password, which is off by default; the Cloudgate template sets it for you.
