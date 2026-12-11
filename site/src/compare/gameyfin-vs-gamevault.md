---
app: gameyfin
vs: gamevault
vsName: GameVault
vsUrl: https://gamevau.lt/
title: "Gameyfin vs GameVault: licence, apps, pricing"
description: "Gameyfin vs GameVault: both self-host your DRM-free game library. Gameyfin is open source and browser-only; GameVault has desktop apps and a paid plan."
lede: "Gameyfin or GameVault comes down to licence and clients: both turn folders of DRM-free games into a self-hosted library, but Gameyfin is open source (AGPL-3.0) with no paid tier and works in the browser, while GameVault is source-available with desktop apps that install and launch games. Gameyfin suits households that want a free, open library to browse and download from. GameVault suits players who want installs, play time and an optional paid plan with cloud saves."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid tier; you pay only for the server and storage"
    vs: "Free server and clients; optional GameVault+ from €4.99 a month or €49.90 a year"
  - label: Hosting
    app: "On your own server, with Docker"
    vs: "On your own server, with Docker"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Source-available, CC BY-NC-SA 4.0 (non-commercial; not open source)"
  - label: How people use it
    app: "A web library in any browser; download the game files and install them yourself"
    vs: "Desktop apps for Windows, Linux and macOS (GameVault 2 in beta) and a web UI; the apps install and launch games"
  - label: Play tracking
    app: "Personal play status, favourites and ratings"
    vs: "Playtime statistics and progress tracking"
  - label: Cloud saves
    app: "No"
    vs: "With GameVault+ only, through your own server"
  - label: Game details
    app: "Plugins for IGDB, Steam, GOG, SteamGridDB and PCGamingWiki"
    vs: "Providers such as IGDB, through a plugin framework"
  - label: Sign-in
    app: "Accounts and roles, sign-up with approval, OpenID Connect single sign-on"
    vs: "Accounts with roles, parental controls and OAuth2 single sign-on"
chooseApp:
  - "You want a fully open-source library: Gameyfin is AGPL-3.0, with no paid tier and every feature included."
  - "Your household should only need a web browser: there is nothing to install to browse and download games."
  - "You want game details and store links from several sources, such as IGDB, Steam, GOG, PCGamingWiki and itch.io."
  - "You want game requests and collections, so family and friends can ask for games and find them quickly."
chooseVs:
  - "You want desktop apps that download, install and launch games for you, not just a download link."
  - "You care about play time: GameVault records playtime statistics and progress, which Gameyfin does not."
  - "You want cloud saves, Steam library sync, a Playnite extension or Discord presence, which GameVault+ adds."
  - "You need parental controls for children's accounts."
moving: "There is no importer from GameVault to Gameyfin, but both read ordinary folders of DRM-free game files, so the games themselves carry over: point a Gameyfin library at the same folder of installers and archives, then let Gameyfin scan it and fetch covers and details through its metadata plugins. Fix any wrong match by hand. User accounts, playtime, progress, collections and GameVault+ cloud saves do not carry over, so create the accounts again and copy save files yourself if you need them."
faq:
  - q: Is Gameyfin better than GameVault?
    a: "Gameyfin is better than GameVault for people who want a fully open-source game library that works in any browser, with no paid plan. GameVault is better for players who want desktop apps that install and launch games, playtime tracking and, with GameVault+, cloud saves."
  - q: Is Gameyfin free?
    a: "Yes. Gameyfin is free, open-source software under the AGPL-3.0 licence, with no paid tier or subscription. To run Gameyfin you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does GameVault cost money?
    a: "The GameVault server and clients are free. As of December 2026, the optional GameVault+ plan costs €4.99 a month or €49.90 a year for one person, or €8.99 a month for you and up to five others, and adds cloud saves, themes and integrations. Gameyfin has no paid plan at all."
  - q: Is GameVault open source?
    a: "No. GameVault is source-available under the CC BY-NC-SA 4.0 licence, which allows reading and changing the code for non-commercial use, and its makers say it is not open source. Gameyfin is open source under the AGPL-3.0 licence."
  - q: Can I move my GameVault library to Gameyfin?
    a: "You can move your games from GameVault to Gameyfin, but not your history. Gameyfin has no GameVault importer, but it can scan the same folder of DRM-free game files GameVault uses. Accounts, playtime, progress and GameVault+ cloud saves stay behind."
  - q: Does Gameyfin have a desktop app like GameVault?
    a: "No. Gameyfin works in a web browser and gives you the game files to download and install yourself. GameVault has desktop apps for Windows, Linux and macOS that install and launch games, plus a web UI."
sources:
  - title: GameVault home page
    url: https://gamevau.lt/
  - title: GameVault documentation, introduction
    url: https://gamevau.lt/docs/intro
  - title: GameVault+ plans
    url: https://gamevau.lt/docs/gamevault-plus/introduction
  - title: GameVault licence
    url: https://gamevau.lt/docs/license-contribute
  - title: Gameyfin repository and README
    url: https://github.com/gameyfin/gameyfin
  - title: Gameyfin plugins
    url: https://gameyfin.org/plugins/
  - title: Why Gameyfin is FOSS
    url: https://gameyfin.org/blog/2025/12/22/why-gameyfin-is-foss/
---

### Pricing

As of December 2026:

- **Gameyfin** is free under the AGPL-3.0 licence. There is no paid tier, no subscription and no paid feature, and its maintainer does not take donations.
- **GameVault** is free too: its makers say the core server and clients are and will stay free. The optional **GameVault+** plan costs €4.99 a month or €49.90 a year for one person, or €8.99 a month for you and up to five others, billed through Stripe. It adds cloud saves, extra themes, Steam, Playnite and Discord integrations and multiple profiles. GameVault+ needs the GameVault 1 client for now; support in GameVault 2 is planned.

With either app, your real cost is the server and the disk space for your games.

### Licence: open source or source-available

Gameyfin is open source under the AGPL-3.0 licence. You can run, change and share it for any purpose, as long as you share your changes under the same licence.

GameVault uses the Creative Commons BY-NC-SA 4.0 licence. You can read and change the code, but not for commercial use, and its makers describe it as source-available, not open source. For a home library this rarely matters; for anyone who wants an OSI open-source licence, it decides the choice.

### Browser or desktop app

Gameyfin is a web library. People sign in from any browser, find a game and download its files, then install it on their own PC. It does not install, run or update games.

GameVault centres on its desktop clients. GameVault 2, in public beta, runs on Windows, Linux and macOS and includes a web UI; the clients download, install and launch games from your server. GameVault also records playtime statistics and progress, so it feels closer to a store launcher.

### Game details and library features

Both apps scan a folder of DRM-free installers, archives or portable builds and add covers and descriptions.

- **Gameyfin** gets details from metadata plugins for IGDB, Steam, GOG, SteamGridDB and PCGamingWiki, and store links, DLC and editions from store plugins for GOG, Steam, Epic Games Store and itch.io. Admins can fix a wrong match by hand. Users can request games, sort them into collections and keep favourites, ratings and play status.
- **GameVault** names IGDB as a metadata provider and has a plugin framework for more. It supports several versions of one game and helps you manage a backlog.

### Sharing with family and friends

Both are built for several people. Gameyfin has accounts and roles, optional sign-up with admin approval, and single sign-on through OpenID Connect providers such as Authentik or Pocket ID. GameVault has role-based accounts, OAuth2 single sign-on and parental controls.

Both apps are for games you own and are allowed to share. Neither sells or includes any games.
