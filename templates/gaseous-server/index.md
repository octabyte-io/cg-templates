---
tagline: A self-hosted ROM manager that plays your retro games in the browser.
category: media
alternativeTo: [launchbox]
ease: some-setup
easeNote: Create the admin on the first page, add a free IGDB key for cover art, then upload your own game files.
license: AGPL-3.0-only
goodFor: Retro-gaming fans who own their game files and want a checksum-matched library they can play in any browser
features:
  - title: Build a library of your games
    text: Upload game files or archives, and Gaseous Server sorts them by console into one library you can filter by platform, year and rating.
  - title: Match every file to the right game
    text: Gaseous checks each file against the No-Intro, Redump, TOSEC and MAME lists to find exactly which game and version it is.
  - title: Cover art and game details
    text: Titles, covers, descriptions, genres, publishers, age ratings and screenshots come from the IGDB game database.
  - title: Play in the browser
    text: Many older consoles play right in the web page, with nothing to install; some systems need BIOS files you upload.
  - title: Save states on your server
    text: Save states are kept on the server, so you can carry on from another device, and you can download or upload them.
  - title: An account for each person
    text: Give each person their own sign-in and an age-rating permission that collections follow.
  - title: Collections and favourites
    text: Make collections, mark favourites, and see what you played last and for how long.
switching:
  gain:
    - Reach your library from any browser, not one Windows PC
    - Play many retro systems in the page, with save states kept on your server
    - Several people share one library, each with their own account
    - Free and open source, with no paid edition
  different:
    - It is a web library, not a TV-and-controller front-end like Big Box, and has no phone or handheld apps
    - In-browser play covers mostly older systems; newer consoles still need an emulator on your device
    - There is no import from a LaunchBox library; you upload your game files to Gaseous
    - Cover art and game details need a free IGDB key, and the signature lists are downloaded by you
faq:
  - q: Is Gaseous Server free?
    a: Yes. Gaseous Server is free, open-source software under the AGPL-3.0 licence, with no paid edition or paid features. You pay only for your server and its storage.
  - q: Does Gaseous Server come with games?
    a: No. Gaseous Server does not include or download any games or BIOS files. You upload game files you have the right to use, such as dumps of cartridges and discs you own, homebrew or freeware, and Gaseous organizes them.
  - q: Is Gaseous Server a good alternative to LaunchBox?
    a: Yes, if you want your collection in one place you can open from any browser. LaunchBox is a Windows and Android launcher with a paid Premium licence for its Big Box TV mode. Gaseous Server is a web library that plays many older systems in the page and keeps save states on your server, but it is not a TV-and-controller front-end and can't import a LaunchBox library.
  - q: How do I sign in to Gaseous Server the first time?
    a: There is no default login. The first person to open Gaseous Server's web address creates the admin account with an email address and a password of at least 10 characters that includes a digit, so do this right after setup.
  - q: Do I need an IGDB key for Gaseous Server?
    a: Yes, for cover art and game details. Gaseous Server gets titles, covers and descriptions from IGDB, which needs a free Twitch developer app. Without its client ID and secret the library still works, but new games are not matched. You can enter them during setup or later on the stack's Variables tab in Cloudgate ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)).
  - q: Is it safe to put Gaseous Server on the internet?
    a: "With care: Gaseous Server has accounts and sign-in, but its makers say you open it to the internet at your own risk. They suggest keeping it private when you don't use it away from home, or reaching it through a VPN."
  - q: How do I back up self-hosted Gaseous Server?
    a: "Back up Gaseous Server's two volumes: gaseous-data holds its settings, your game library, uploads and save states, and gaseous-db-data holds the MariaDB database with your games, collections and accounts. Keep a copy of the DB_ROOT_PASSWORD, IGDB_CLIENT_ID and IGDB_CLIENT_SECRET variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
---

Gaseous Server is a free, open-source, self-hosted ROM manager: it keeps the retro game files you own in one library and plays many of them in your web browser, in place of a desktop launcher such as LaunchBox. It checks each file against the No-Intro, Redump, TOSEC and MAME lists to find the exact game, then fills in titles, cover art and details from the IGDB game database.

Many older consoles play right in the page, and save states stay on your server so you can carry on from another device. A family could, for example, upload the cartridges they have backed up over the years, give each child their own account and age-rating permission, and keep favourites and collections for everyone.

Gaseous Server does not come with games: you bring files you have the right to use, such as your own dumps, homebrew or freeware. It works in a web browser; there are no phone or handheld apps.

Cloudgate installs Gaseous Server and its database on a server Cloudgate provides or one you connect, and gives it a secure web address. The first person to open that address creates the admin account. For cover art and game details, add a free IGDB key during setup or later.
