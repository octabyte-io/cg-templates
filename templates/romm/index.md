---
tagline: A self-hosted ROM manager to organize and play your retro games.
category: media
alternativeTo: [launchbox]
ease: some-setup
easeNote: Create the admin in RomM's setup wizard, upload your own game files, then scan your library.
license: AGPL-3.0-only
goodFor: Retro-gaming fans and households who own their game files and want to play them in any browser
features:
  - title: Organize your game collection
    text: RomM scans your game files, groups them by console and fills in titles, covers and descriptions.
  - title: Play in the browser
    text: Many older consoles and handhelds play right in the web page, with nothing to install.
  - title: Keep saves in sync
    text: Saves and save states follow you between devices, so you can stop on a laptop and carry on elsewhere.
  - title: Share one library
    text: Give each person in the house their own account, with permissions you choose.
  - title: Collections, notes and ratings
    text: Make collections, mark favourites, and keep notes, play status and a rating for every game.
  - title: Patch romhacks and translations
    text: A built-in patcher applies fan translations and romhacks to a game you already own.
  - title: Use it from handhelds and PCs
    text: Official apps for Android handhelds, Linux handhelds and the Playnite launcher on Windows connect to your library.
switching:
  gain:
    - Reach your library from any browser, phone or handheld, not one Windows PC
    - Play many retro systems in the browser, with saves synced across devices
    - Several people can share one library, each with their own account
    - Free and open source, with no paid edition
  different:
    - In-browser play covers mostly older systems; newer consoles still need an emulator on your device
    - RomM is a web app, not a TV-and-controller front-end like Big Box
    - There is no import from a LaunchBox library; you upload your game files to RomM
    - The best cover art and descriptions need free accounts with services such as IGDB or ScreenScraper
faq:
  - q: Is RomM free?
    a: Yes. RomM is free, open-source software under the AGPL-3.0 licence, with no tracking and no paid features. You pay only for your server and its storage.
  - q: Does RomM come with games?
    a: No. RomM does not include, download or link to any games or BIOS files. You upload game files you have the right to use, such as dumps of cartridges you own, homebrew or freeware, and RomM organizes them.
  - q: Is RomM a good alternative to LaunchBox?
    a: Yes, if you want your collection on a server you can reach from any browser or device. LaunchBox is a Windows desktop launcher that starts emulators on one PC, with a paid Premium licence for its Big Box TV mode. RomM runs in the browser, plays many older systems right in the page and syncs your saves, but it is not a TV-and-controller front-end and can't import a LaunchBox library.
  - q: How do I sign in to RomM the first time?
    a: There is no default login. The first person to open RomM's web address goes through its setup wizard, which sets up the library folders and creates the admin account with a name and password you choose, so do this right after setup. The admin can then add accounts for others.
  - q: Do I need API keys for RomM's cover art and game details?
    a: No, not to start. Hasheous matching is on and needs no key. For fuller cover art and descriptions, create free accounts with providers such as IGDB or ScreenScraper and add their keys later on the stack's Variables tab in Cloudgate.
  - q: Can I play RomM games on my phone, handheld or Steam Deck?
    a: Yes. RomM works in phone and desktop browsers, and official apps include Argosy for Android handhelds, Grout for Linux handhelds and a plugin for the Playnite launcher on Windows. Community apps cover iPhone, Android TV, Steam Deck and more.
  - q: How do I back up self-hosted RomM?
    a: "Back up the library volume (romm-library), which holds your game files, the assets volume (romm-assets) with saves, save states and screenshots, the MariaDB database volume (romm-db-data), and the resources (romm-resources) and config (romm-config) volumes, and keep a copy of the DB_PASSWORD, DB_ROOT_PASSWORD and ROMM_AUTH_SECRET_KEY variables. The Redis volume (romm-redis-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/library-home.webp
    alt: "The RomM home page in the dark theme, with a Random pick card, Library stats showing 9 games on 4 platforms, a Recently added row of homebrew game cards, and a Platforms row for Game Boy, Game Boy Advance, NES and Super Nintendo"
    caption: "The home page: recently added games, library stats and your consoles at a glance."
  - src: screenshots/platform.webp
    alt: "The Game Boy Advance platform page in RomM, with the console's tags, 3 games in the library, tabs for Library, Firmware, BIOS and Settings, a filter box and three game cards"
    caption: "Each console has its own page, with its games and the BIOS files it needs."
  - src: screenshots/game-page.webp
    alt: "A RomM game page for the homebrew game Harbor Quest on Game Boy Advance, with Play, download and favourite buttons, status and rating controls, and tabs for Overview, Files, Media, Notes, Save data, Patcher and Metadata"
    caption: "A game page: play it in the browser, download it, rate it or patch it."
---

RomM is a free, open-source, self-hosted ROM manager: it organizes the retro game files you own and lets you play many of them in your web browser, much like LaunchBox but reachable from any device. It scans your files, groups them by console and fills in titles, cover art and descriptions from game databases covering more than 400 platforms.

Many older consoles and handhelds play right in the page, and your saves and save states sync between devices. You can make collections, keep notes and ratings, and patch in fan translations. A family could, for example, upload the cartridges they have backed up over the years, then pick up the same save on a laptop at home and a handheld on a trip.

RomM does not come with games: you bring files you have the right to use, such as your own dumps, homebrew or freeware. Each person gets their own account, and official apps connect Android and Linux handhelds and the Playnite launcher on Windows.

Cloudgate installs RomM and its database on a server Cloudgate provides or one you connect, and gives it a secure web address. The first person to open that address creates the admin account in RomM's setup wizard. For fuller cover art, add free keys from services such as IGDB or ScreenScraper later.
