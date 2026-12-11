---
apps:
  romm:
    fit: "Organizes the game files you own by console, fills in titles, covers and descriptions from game databases (LaunchBox's own among them), and plays many older systems right in the browser with EmulatorJS, with saves and save states synced across devices. Several people can share one library, and official apps and plugins cover Playnite and Android and Linux handhelds. It is not a TV-and-controller front-end like Big Box, newer consoles still need an emulator on your device, and it cannot import a LaunchBox library."
    import: no
  gaseous-server:
    fit: "A web library for the game files you own: it identifies each ROM by checksum against No-Intro, Redump, TOSEC and MAME lists, fills in titles, cover art and descriptions from IGDB with a free key, and plays many older systems in the browser with EmulatorJS, keeping save states on the server so they follow you to any device. It runs as one app and a database, with accounts and age-rating limits for each person. It has fewer extras than RomM, such as no companion apps for handhelds, no TV-and-controller front-end like Big Box, and no import from a LaunchBox library."
    import: no
moving: |
  There is no import from a LaunchBox library, so you move the game files themselves. Copy your ROMs into RomM's library in one folder per console, such as roms/gba or roms/snes, add BIOS files for the systems that need them, and run a scan. Turn on the LaunchBox metadata source, and add free IGDB or ScreenScraper keys if you want fuller artwork and descriptions. Your LaunchBox setup on your PC can stay as it is: RomM has an official Playnite plugin, and a community LaunchBox plugin brings RomM games into LaunchBox on your PC.

  Gaseous Server has no LaunchBox import either. Create the admin account on the first page, add a free IGDB key for cover art and details, then drag your game files into the Upload dialog or drop them in its import folder; zip, 7z and RAR archives work. Add BIOS files for the systems that need them, and Gaseous matches each game by its checksum.
faq:
  - q: "Can I play games in the browser with RomM?"
    a: "Yes, for many older consoles and handhelds. RomM plays them in the page with EmulatorJS, and Flash, DOS and PICO-8 games with other built-in players; newer consoles need an emulator on your device."
  - q: "Does RomM come with games?"
    a: "No. RomM includes no ROMs or BIOS files; you add game files you have the right to use, such as your own dumps, homebrew and freeware."
  - q: "Does RomM have a TV mode like Big Box?"
    a: "No. RomM is a web app built for browsing and playing from a browser, phone or handheld; it has no full-screen controller interface like LaunchBox's Big Box."
  - q: "Should I choose RomM or Gaseous Server?"
    a: "Choose RomM for the fuller feature set: more metadata sources, apps and plugins for handhelds and Playnite, and save syncing across devices. Choose Gaseous Server for a lighter setup of one app and a database, with games matched by checksum against No-Intro, Redump, TOSEC and MAME lists. Both play many older systems in the browser and neither imports a LaunchBox library."
---

LaunchBox is a game launcher for Windows and Android that organizes your emulators and games with box art and descriptions. Its free version imports and plays your games; a paid Premium licence, sold as a one-time Regular or Lifetime licence, unlocks Big Box, a full-screen interface for the TV and a gamepad, beyond 30-minute sessions, along with other extras.

People look for an alternative when they want their collection on a server instead of one PC, so they can browse and play it from any browser, phone or handheld and share it with their household. A self-hosted RomM does that with no paid features, plays many older systems in the browser and syncs saves between devices. In return, it is not a couch-and-gamepad front-end, and newer consoles still need an emulator installed where you play. Gaseous Server does the same core job with a smaller feature set and a lighter setup, and keeps your save states on the server.
