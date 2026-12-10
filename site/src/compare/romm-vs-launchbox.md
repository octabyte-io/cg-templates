---
app: romm
vs: launchbox
vsUrl: https://www.launchbox-app.com/
title: "RomM vs LaunchBox: features, price, hosting"
description: "RomM vs LaunchBox: RomM is a free, self-hosted ROM manager you play from any browser; LaunchBox is a desktop launcher. Compare price, play, saves and apps."
lede: "RomM or LaunchBox comes down to where your collection lives: RomM is a free, open-source server you reach from any browser, phone or handheld, while LaunchBox is a launcher that runs emulators on one Windows PC or Android device. RomM suits households that want one shared library with in-browser play and synced saves. LaunchBox suits players who want a polished TV-and-gamepad front-end (Big Box) and every system their PC can emulate."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid features; you pay only for the server and its storage"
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
    app: "None; a web app for browsers, phones and handhelds"
    vs: "Big Box full-screen interface, with no time limit on Premium (30-minute sessions on free)"
  - label: Saves
    app: "Saves and save states synced across devices"
    vs: "Kept by the emulators on each device; no built-in save sync described"
  - label: Sharing
    app: "Several accounts on one library, with permissions per user"
    vs: "One library per device; data can be copied from Windows to Android"
  - label: Game details and art
    app: "IGDB, ScreenScraper, MobyGames, LaunchBox's database and more; some need free API keys"
    vs: "Its own community database of over 180,000 titles"
chooseApp:
  - "You want one library on a server that you and your household can reach from any browser, phone or handheld."
  - "You want to play many older systems right in the browser, with nothing to install on the device."
  - "You want saves and save states to follow you from one device to the next."
  - "You want software with no paid features and an open-source licence (AGPL-3.0)."
  - "You use Playnite or an Android or Linux handheld: RomM has official apps and plugins for them."
chooseVs:
  - "You want a TV-and-gamepad front-end: LaunchBox's Big Box is built for a couch, an arcade cabinet or a handheld, and RomM has no such mode."
  - "You play newer systems: LaunchBox starts any emulator installed on your PC, while RomM's in-browser play covers mostly older systems."
  - "You also want your Steam, GOG and Epic games in the same launcher, which LaunchBox's setup wizard imports."
  - "You would rather not run a server: LaunchBox installs on a Windows PC and is free there."
  - "You want deep visual customization: LaunchBox Premium adds themes, videos, 3D models and marquee screens."
moving: "There is no import from a LaunchBox library into RomM, so you move the game files themselves. Copy your ROMs into RomM's library in one folder per console, such as roms/gba or roms/snes, add BIOS files for the systems that need them, and run a scan. Turn on RomM's LaunchBox metadata source to pull game details from LaunchBox's own database, and add free IGDB or ScreenScraper keys if you want fuller art. Your LaunchBox playlists, themes and play history do not carry over. You can also keep both: a community LaunchBox plugin brings your RomM games into LaunchBox on your PC."
faq:
  - q: Is RomM better than LaunchBox?
    a: "RomM is better than LaunchBox if you want one shared game library on a server that plays many older systems in any browser and syncs your saves. LaunchBox is better if you want a TV-and-gamepad front-end like Big Box, or need to launch newer systems through emulators on your own PC."
  - q: Is RomM free?
    a: "Yes. RomM is free, open-source software under the AGPL-3.0 licence, with no paid features, while LaunchBox sells a Premium licence for Big Box and other extras. To run RomM you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does LaunchBox Premium cost?
    a: "LaunchBox Premium is a one-time payment, not a subscription: a Regular licence with a year of updates or a Lifetime licence with updates for life. As of December 2026, the LaunchBox Premium page did not show the prices when we checked. RomM has no paid edition."
  - q: Can I import my LaunchBox library into RomM?
    a: "No. RomM has no LaunchBox importer, so you copy your game files into RomM's library, one folder per console, and scan them. RomM can use LaunchBox's game database for titles, covers and descriptions."
  - q: Does RomM have a TV mode like LaunchBox Big Box?
    a: "No. RomM is a web app for browsers, phones and handhelds and has no full-screen controller interface like LaunchBox's Big Box. Official RomM apps cover Android and Linux handhelds and the Playnite launcher on Windows."
  - q: Do RomM or LaunchBox come with games?
    a: "No. Neither RomM nor LaunchBox includes games or BIOS files. You add game files you have the right to use, such as dumps of cartridges you own, homebrew or freeware."
sources:
  - title: LaunchBox Premium
    url: https://www.launchbox-app.com/premium
  - title: LaunchBox
    url: https://www.launchbox-app.com/
  - title: LaunchBox for Android
    url: https://www.launchbox-app.com/android
  - title: LaunchBox for Linux
    url: https://www.launchbox-app.com/linux
  - title: RomM README
    url: https://github.com/rommapp/romm/blob/5.5.2/README.md
  - title: RomM quick start
    url: https://docs.romm.app/latest/getting-started/quick-start/
  - title: RomM licence
    url: https://github.com/rommapp/romm/blob/5.5.2/LICENSE
---

### RomM and LaunchBox pricing

As of December 2026, LaunchBox for Windows is free with no time limit, and LaunchBox for Android is free for collections of up to 100 games. The free Windows version imports games, fetches art and details, manages emulators and supports controllers. Big Box, the full-screen TV mode, runs in 30-minute sessions on the free version, and you can't launch games or change themes from it.

LaunchBox Premium is a one-time payment, not a subscription:

- **Regular**: one year of updates. The licence never expires; after the year you keep the versions you have, or renew updates.
- **Lifetime**: updates for life.
- **Bundle**: covers both Windows and Android.

The Premium page did not show prices when we checked it. Premium on Windows adds Big Box with no session limit, custom themes, video playback, custom fields, controller automation and marquee second-screen support. On Android, it removes the 100-game cap.

RomM has no licence fee and no paid features. Your cost is the server and the disk space your games take up.

### Where your games live

LaunchBox is installed on each device: a Windows PC or an Android phone or handheld, with a Linux version planned for 2027. Your library, emulators and media sit on that device, and LaunchBox for Windows is portable, so you can move it to another PC.

RomM runs on a server. You open it in any browser, on a laptop, phone or handheld, and several people can share one library, each with their own account and permissions. The trade-off is that you look after the server, its updates and its backups.

### How you play

LaunchBox is a launcher. It starts the emulators, DOSBox and PC game stores already installed on your computer, so it can play whatever your machine can emulate, and it can bring Steam, GOG and Epic games into the same library.

RomM plays many older consoles and handhelds right in the browser with EmulatorJS, and Flash, DOS and PICO-8 games with other built-in players. Saves and save states sync across devices, so you can stop on one and carry on another. Newer and heavier systems still need an emulator on the device where you play; you can download the game from RomM for that.

### Big Box and playing on a TV

Big Box is LaunchBox's full-screen interface for a TV across the room, an arcade cabinet or a handheld, navigated with a gamepad or arcade controls. RomM has nothing like it. It is a web app made for browsing with a mouse or a touch screen, though its official apps for Android and Linux handhelds and its Playnite plugin bring the library into controller-friendly setups.

### Game details and artwork

LaunchBox matches games against its own community database of over 180,000 titles for box art, logos, screenshots, video and details. RomM pulls from several sources, including IGDB, ScreenScraper, MobyGames and LaunchBox's database itself, and adds hash matching, custom art from SteamGridDB and achievements from RetroAchievements. Scans work with no keys, but the fullest art and descriptions need free accounts with services such as IGDB or ScreenScraper.
