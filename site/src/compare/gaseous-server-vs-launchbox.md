---
app: gaseous-server
vs: launchbox
vsUrl: https://www.launchbox-app.com/
title: "Gaseous Server vs LaunchBox: price and hosting"
description: "Gaseous Server vs LaunchBox: Gaseous is a free, self-hosted ROM library you play in any browser; LaunchBox is a desktop launcher. Compare price, play and saves."
lede: "Gaseous Server or LaunchBox comes down to where your games live: Gaseous Server is a free, open-source server you open in any browser, while LaunchBox is a launcher that runs emulators on one Windows PC or Android device. Gaseous Server suits households that want one shared, checksum-matched library with in-browser play and save states on the server. LaunchBox suits players who want a TV-and-gamepad front-end (Big Box) and every system their PC can emulate."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and its storage"
    vs: "Free on Windows; free up to 100 games on Android; a one-time Premium licence adds Big Box and extras"
  - label: Hosting
    app: "On your own server, used from any browser"
    vs: "Installed on each Windows PC or Android device; Linux version planned for 2027"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: How games play
    app: "Many older systems play in the browser with EmulatorJS; newer consoles need an emulator on your device"
    vs: "Starts the emulators, DOSBox and PC game stores installed on your computer"
  - label: TV and gamepad mode
    app: "None; a web app for desktop and phone browsers"
    vs: "Big Box full-screen interface, with no time limit on Premium (30-minute trial on free)"
  - label: Saves
    app: "Save states kept on the server, so you can carry on from another device"
    vs: "Kept by the emulators on each device; no built-in save sync described"
  - label: Sharing
    app: "An account for each person, with an age-rating permission"
    vs: "One library per device; data can be copied from Windows to Android"
  - label: Game matching and art
    app: "Checksums against No-Intro, Redump, TOSEC and MAME lists; art and details from IGDB with a free key"
    vs: "Its own community database of over 180,000 titles"
chooseApp:
  - "You want one library on a server that you and your household can open from any browser."
  - "You want to play many older systems right in the web page, with nothing to install on the device."
  - "You want save states kept on your server, so you can stop on one device and carry on on another."
  - "You want each file matched to the exact game and version by checksum against No-Intro, Redump, TOSEC and MAME lists."
  - "You want free software with no paid edition and an open-source licence (AGPL-3.0)."
chooseVs:
  - "You want a TV-and-gamepad front-end: LaunchBox's Big Box is built for a couch, an arcade cabinet or a handheld, and Gaseous Server has no such mode."
  - "You play newer systems: LaunchBox starts any emulator installed on your PC, while Gaseous Server's in-browser play covers mostly older systems."
  - "You also want your Steam, GOG and Epic games in the same launcher, which LaunchBox imports."
  - "You would rather not run a server: LaunchBox installs on a Windows PC and is free there."
  - "You want art and details without signing up for a key: LaunchBox uses its own game database, while Gaseous Server needs a free IGDB key."
moving: "There is no import from a LaunchBox library into Gaseous Server, so you move the game files themselves. Upload your ROMs and archives (zip, 7z or RAR) through the Upload dialog or an import folder, and Gaseous sorts them by console. Add a free IGDB key for titles, cover art and details, import the No-Intro, Redump or TOSEC signature lists you download for exact matching, and upload BIOS files for the systems that need them. Your LaunchBox playlists, themes, play history and emulator saves do not carry over."
faq:
  - q: Is Gaseous Server better than LaunchBox?
    a: "Gaseous Server is better than LaunchBox if you want one shared game library on a server that plays many older systems in any browser and keeps save states on the server. LaunchBox is better if you want a TV-and-gamepad front-end like Big Box, or need to launch newer systems through emulators on your own PC."
  - q: Is Gaseous Server free?
    a: "Yes. Gaseous Server is free, open-source software under the AGPL-3.0 licence, with no paid edition, while LaunchBox sells a Premium licence for Big Box and other extras. To run Gaseous Server you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does LaunchBox Premium cost?
    a: "LaunchBox Premium is a one-time payment, not a subscription: a Regular licence with a year of updates or a Lifetime licence with updates for life. As of December 2026, the LaunchBox Premium page did not show the prices when we checked. Gaseous Server has no paid edition."
  - q: Can I import my LaunchBox library into Gaseous Server?
    a: "No. Gaseous Server has no LaunchBox importer, so you upload your game files to Gaseous Server and it sorts and matches them. Playlists, themes and play history from LaunchBox do not carry over."
  - q: Does Gaseous Server have a TV mode like LaunchBox Big Box?
    a: "No. Gaseous Server is a web app for desktop and phone browsers and has no full-screen controller interface like LaunchBox's Big Box, and it has no phone or handheld apps."
  - q: Do Gaseous Server or LaunchBox come with games?
    a: "No. Neither Gaseous Server nor LaunchBox includes games or BIOS files. You add game files you have the right to use, such as dumps of cartridges and discs you own, homebrew or freeware."
sources:
  - title: LaunchBox Premium
    url: https://www.launchbox-app.com/premium
  - title: LaunchBox
    url: https://www.launchbox-app.com/
  - title: LaunchBox for Android
    url: https://www.launchbox-app.com/android
  - title: LaunchBox for Linux
    url: https://www.launchbox-app.com/linux
  - title: Gaseous Server README (v1.7.14)
    url: https://github.com/gaseous-project/gaseous-server/blob/v1.7.14/README.MD
  - title: Gaseous Server releases
    url: https://github.com/gaseous-project/gaseous-server/releases
  - title: Gaseous Server wiki
    url: https://github.com/gaseous-project/gaseous-server/wiki
  - title: Gaseous Server licence
    url: https://github.com/gaseous-project/gaseous-server/blob/v1.7.14/LICENSE
---

### Gaseous Server and LaunchBox pricing

As of December 2026, LaunchBox for Windows is free with no time limit, and LaunchBox for Android is free for collections of up to 100 games. The free Windows version imports games, downloads art and details, manages emulators and supports controllers. Big Box, the full-screen TV mode, is a 30-minute trial on the free version.

LaunchBox Premium is a one-time payment, not a subscription:

- **Regular**: one year of updates. The licence never expires; after the year you keep the versions you have, or renew updates.
- **Lifetime**: updates for life.
- **Bundle**: covers both Windows and Android.

The Premium page did not show prices when we checked it. Premium on Windows adds Big Box with no time limit, custom themes, pause screens and more. On Android, it removes the 100-game cap.

Gaseous Server has no licence fee and no paid features. Your cost is the server and the disk space your games take up.

### Where your games live

LaunchBox is installed on each device: a Windows PC or an Android phone or handheld, with a Linux version planned for 2027. Your library, emulators and media sit on that device.

Gaseous Server runs on a server with a MariaDB database. You open it in any browser, on a laptop or a phone, and each person gets their own sign-in with an age-rating permission that collections follow. The trade-off is that you look after the server, its updates and its backups. Its makers say you open it to the internet at your own risk, and suggest a VPN if you play away from home.

### How you play

LaunchBox is a launcher. It starts the emulators, DOSBox and PC game stores already installed on your computer, so it can play whatever your machine can emulate, and it can bring Steam, GOG and Epic games into the same library.

Gaseous Server plays many older consoles in the web page with EmulatorJS. Some systems need BIOS files, which you upload. Save states are stored on the server, so you can stop on one device and carry on on another, and you can download or upload them. Newer and heavier systems still need an emulator on the device where you play.

### Big Box and playing on a TV

Big Box is LaunchBox's full-screen interface for a TV across the room, an arcade cabinet or a handheld, navigated with a gamepad or arcade controls. Gaseous Server has nothing like it. It is a web app made for a mouse or a touch screen, with no phone or handheld apps.

### Matching games and artwork

LaunchBox matches games against its own community database of over 180,000 titles for box art, screenshots, video and details.

Gaseous Server checks each file's checksum against signature lists (No-Intro, Redump, TOSEC and MAME) to find the exact game and version, and falls back to the file name. You download those lists yourself and import them. Titles, cover art, descriptions, genres and age ratings come from IGDB, which needs a free Twitch developer key; without it, new games are not matched to art and details.
