---
tagline: A self-hosted game library for the PC games you own, like Jellyfin.
category: media
ease: some-setup
easeNote: Create the admin in Gameyfin's setup wizard, install a metadata and a download plugin, then add your games folder as a library.
license: AGPL-3.0-only
title: "Gameyfin: self-hosted game library like Jellyfin"
goodFor: Gamers and households with DRM-free PC game installers who want one private library to browse and download them
features:
  - title: Turn folders into a game library
    text: Gameyfin scans your game folders, adds each game to the library and picks up new ones on a quick scan or a schedule.
  - title: Covers and details filled in
    text: Metadata plugins for IGDB, Steam, GOG, SteamGridDB and PCGamingWiki add descriptions, cover art and screenshots, and admins can fix a wrong match by hand.
  - title: Download from any browser
    text: People open the library in a web browser, find a game and download its files straight from the page.
  - title: Share with friends and family
    text: Give each person an account and a role, or let people sign up and approve them yourself.
  - title: Requests, collections and favourites
    text: Users can request games for the library, and the library can be sorted into collections, with favourites, ratings and play status for each person.
  - title: Store links, DLC and editions
    text: Store plugins for GOG, Steam, Epic Games Store and itch.io add store links, version details, DLC and editions.
  - title: Single sign-on
    text: Sign in through an OpenID Connect provider such as Authentik or Pocket ID, with roles taken from your accounts there.
faq:
  - q: Is Gameyfin free?
    a: Yes. Gameyfin is free, open-source software under the AGPL-3.0 licence, with no paid tier, no subscription and every feature included. You pay only for your server and its storage.
  - q: Does Gameyfin come with games?
    a: No. Gameyfin organizes and serves game files you already own, such as the offline installers you downloaded from GOG. It does not include, download or sell any games, and its makers ask that it be used only with games you are licensed to share.
  - q: Is Gameyfin a good alternative to GameVault?
    a: Yes, if you want a fully open-source library that works in the browser. GameVault is source-available, has desktop apps, tracks play time and sells a GameVault+ subscription for extras such as cloud saves. Gameyfin is AGPL-3.0 with no paid tier, but it is browser-only and doesn't install, launch or track games.
  - q: Can Gameyfin replace Steam?
    a: No, not as a store. Steam sells games and runs them through its own launcher with cloud saves. Gameyfin is a private library for DRM-free games you already have, so you and your household can browse and download them from your own server; it can use Steam for game details and store links.
  - q: How do I sign in to Gameyfin the first time?
    a: There is no default login. The first person to open Gameyfin's web address goes through its setup wizard, picks a theme, keeps the built-in database and creates the admin account with a username, email and a password of at least 8 characters, so do this right after setup.
  - q: Why does Gameyfin show no games or covers after setup?
    a: Gameyfin ships with no plugins. After you sign in, install and enable a metadata plugin such as IGDB or Steam (some need a free account with that service) and the Direct Download plugin, then add your games folder as a library under Administration, Games. An admin can also upload games through the browser.
  - q: How do I back up self-hosted Gameyfin?
    a: "Back up the gameyfin-data volume, which holds the database, settings, cover images and plugins, and the gameyfin-games volume with your game files, and keep a copy of the APP_KEY variable: without it, a restored copy can't read its saved settings. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/plugins.webp
    alt: "The Gameyfin Administration, Plugins page in the dark theme, with an admin menu on the left and plugin cards grouped as Game Metadata Provider (SteamGridDB Covers, IGDB, Steam, GOG and PCGamingWiki Metadata), Game Store Provider (GOG Store, itch.io, Epic Games Store, Steam Store) and Download Provider (Direct Download, Torrent Download), each with an on/off toggle"
    caption: "The plugins page: choose where game details come from and how people download."
    credit:
      text: "Gameyfin project (gameyfin.org) · AGPL-3.0"
      url: https://gameyfin.org/
---

Gameyfin is a free, open-source, self-hosted game library: it turns folders of PC games you own into a web library that you, your friends and your family can browse and download from, much like [Jellyfin](/templates/jellyfin/), but for games. It is a fully open alternative to GameVault, and a private, Steam-style library for DRM-free games.

Gameyfin scans your game folders and fills in descriptions, cover art and screenshots from sources such as IGDB, Steam, GOG and PCGamingWiki. Each person gets their own account, can request games, keep favourites and mark what they've played, and downloads games straight from the browser. A family could, for example, keep all the GOG installers they've bought over the years in one place, so anyone in the house can find a game and download it to their own PC.

Gameyfin is not a store, launcher or emulator: it doesn't run games, it keeps and serves the files you have the right to use. For retro-console ROMs you want to play in the browser, [RomM](/templates/romm/) is the better fit.

Cloudgate installs Gameyfin on a server Cloudgate provides or one you connect, and gives it a secure web address. The first person to open that address creates the admin account. Then install a metadata plugin and the Direct Download plugin, and add your games folder. Gameyfin needs at least 1 GB of memory, plus disk space for your games.
