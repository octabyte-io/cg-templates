---
app: ownfoil
vs: romm
title: "Ownfoil vs RomM: Switch shop or ROM manager"
description: "Ownfoil vs RomM: both are free and self-hosted. Ownfoil is a private Switch shop with file checks; RomM manages and plays games for many consoles."
lede: "Ownfoil or RomM comes down to which consoles you care about: Ownfoil is built only for the Nintendo Switch and turns your own game backups into a private shop your Switch installs from, while RomM manages games for many consoles and plays many older ones in the browser. Ownfoil suits Switch owners who want a tidy, checked library and installs from the console. RomM suits retro collectors who want one library for every system, with a simple Tinfoil feed on the side."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and its disk space"
    vs: "Free, with no paid features; you pay only for the server and its disk space"
  - label: Hosting
    app: "On your own server, used from a browser and from the Switch"
    vs: "On your own server, used from any browser, phone or handheld"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, AGPL-3.0"
  - label: Consoles covered
    app: "Nintendo Switch only: nsp, nsz, xci and xcz files"
    vs: "Many consoles, with game details for more than 400 platforms, the Switch among them"
  - label: Installing on a Switch
    app: "A shop for Sphaira's Ownfoil menu, Tinfoil, Sphaira's file browser and CyberFoil, with sign-in on downloads"
    vs: "A Tinfoil feed; downloads only work with download sign-in turned off"
  - label: Identifying Switch files
    app: "Reads each file with your console keys, or uses [TITLEID][vVERSION] in the name"
    vs: "Tinfoil needs the Switch title ID in each file name"
  - label: Library upkeep
    app: "Shows missing updates and DLC; verifies, renames, removes duplicates and compresses files"
    vs: "Collections, notes, ratings and a patcher for romhacks"
  - label: Play in the browser
    app: "No; games install on the Switch"
    vs: "Many older systems play in the browser, with synced saves"
chooseApp:
  - "Your library is Switch games and you want to install them on your consoles from one private shop."
  - "You want each file identified from its contents with your console keys, not from its file name."
  - "You want to see which updates and DLC are missing, and to check files as valid, repack, modified or corrupt before you install."
  - "You want the library tidied for you: files renamed and sorted, duplicates and older updates removed, and games compressed to nsz or xcz."
  - "You want your shop behind a sign-in from anywhere, with host verification so nobody else can serve it as their own."
chooseVs:
  - "You collect games for many consoles and want them all in one library, not just the Switch."
  - "You want to play older systems in the browser, with saves and save states that follow you between devices."
  - "You want collections, notes, ratings and a romhack patcher for every game."
  - "You also install on a PS Vita, PS3, PS4 or Nintendo DS: RomM has feeds for pkgj, pkgi, fpkgi and Kekatsu too."
  - "You already run RomM and only need a few Switch games on the console: its Tinfoil feed may be enough."
moving: "There is no importer between the two, but both read plain game files, so moving is a copy. Copy the nsp, nsz, xci and xcz files from RomM's Switch folder into Ownfoil's games folder, upload your own prod.keys under Settings, Titles, and let Ownfoil scan the library; with keys, file names don't matter. In Ownfoil's Setup page, take the shop address and add it to Sphaira or Tinfoil on the Switch. RomM's collections, notes, ratings and accounts don't carry over, so create the users again in Ownfoil. You can also keep RomM for your other consoles and use Ownfoil for the Switch alone."
faq:
  - q: Is Ownfoil better than RomM?
    a: "Ownfoil is better than RomM for a Nintendo Switch library, because it identifies each file with your console keys, checks and tidies the files, and serves a private shop to Sphaira, Tinfoil and CyberFoil. RomM is better for a collection across many consoles, with in-browser play for older systems and synced saves."
  - q: Is Ownfoil free?
    a: "Yes. Ownfoil is free, open-source software under the AGPL-3.0 licence, with no paid edition, and RomM is free and AGPL-3.0 too. To run Ownfoil you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can RomM work as a Tinfoil shop like Ownfoil?
    a: "Yes, in a simpler way. RomM has a Tinfoil feed, but Tinfoil does not send its sign-in to the download links, so RomM's docs say to turn off sign-in on downloads and only do that when RomM is not open to the internet. Ownfoil serves Tinfoil, Sphaira and CyberFoil with sign-in on every download."
  - q: Can I move my Switch games from RomM to Ownfoil?
    a: "Yes. Ownfoil and RomM both read ordinary game files, so you copy the Switch files from RomM's library into Ownfoil's games folder and Ownfoil identifies them on its next scan. RomM's collections, notes and ratings do not carry over."
  - q: Do Ownfoil or RomM come with games?
    a: "No. Neither Ownfoil nor RomM includes games, and Ownfoil includes no console keys. You add backups of games you own, and for Ownfoil the keys dumped from your own Nintendo Switch."
  - q: Can I run Ownfoil and RomM together?
    a: "Yes. Ownfoil and RomM are separate apps, so you can keep RomM for your retro consoles and use Ownfoil for your Switch games, each on its own web address."
sources:
  - title: RomM feed clients (Tinfoil, pkgj, pkgi, fpkgi, Kekatsu)
    url: https://docs.romm.app/latest/ecosystem/feed-clients/
  - title: RomM README
    url: https://github.com/rommapp/romm/blob/5.5.2/README.md
  - title: RomM licence
    url: https://github.com/rommapp/romm/blob/5.5.2/LICENSE
  - title: Ownfoil README
    url: https://github.com/a1ex4/ownfoil/blob/2.5.0/README.md
  - title: Ownfoil usage guide
    url: https://github.com/a1ex4/ownfoil/blob/2.5.0/Usage.md
  - title: Ownfoil licence
    url: https://github.com/a1ex4/ownfoil/blob/2.5.0/LICENSE.md
---

### Ownfoil and RomM pricing

As of December 2026, both are free. Ownfoil is open source under the AGPL-3.0 licence, with no paid edition and no paid features. RomM is also AGPL-3.0 and has no paid features. With either one, your cost is the server and the disk space your games take up, and Switch games are large, so plan the storage first.

### What each one is for

Ownfoil does one job: it manages a Nintendo Switch library and serves it to your consoles. It scans your nsp, nsz, xci and xcz files, works out which game, update or DLC each one holds, and shows the whole library in a web page, with filters for what you own and what is missing.

RomM is a ROM manager for many consoles. It groups your games by platform, fills in titles, cover art and descriptions, and plays many older systems right in the browser with synced saves. The Switch is one platform among many, and in-browser play covers mostly older systems.

### Installing on a Switch: Ownfoil shop or RomM Tinfoil feed

Ownfoil is built around this. Sphaira's built-in Ownfoil menu is the recommended client, and Tinfoil, Sphaira's file browser and CyberFoil also work. Each person signs in with their own account, and Ownfoil's Setup page shows the exact values to enter on the console. You can set a shop name and a message of the day, filter the shop to base games, updates or DLC, and turn on host verification over HTTPS so nobody can serve your shop as their own.

RomM offers a Tinfoil feed at its `/api/feeds/tinfoil` address. Tinfoil signs in to fetch the list but does not send the sign-in to the download links, so RomM's docs say to set `DISABLE_DOWNLOAD_ENDPOINT_AUTH=true`, and to do this only when RomM is not open to the public internet. Reaching it away from home needs a reverse proxy and a certificate the Switch accepts.

### Identifying and checking Switch files

With your own console keys, Ownfoil reads each file to tell what it holds, whatever it is called. Without keys, it falls back to names in the `[TITLEID][vVERSION]` form. Titles, artwork and details come from titledb, refreshed every 12 hours, merged with details read from the files themselves.

RomM's Tinfoil feed needs the Switch title ID in each file name, such as `Super Mario Odyssey [0100000000010000][v0].nsp`. Files without it still show up in Tinfoil, but not in its New Games tab and without matching Switch details.

### Keeping the library tidy

Ownfoil can also look after the Switch files themselves. These tools are optional and most need your keys:

- **Verification** marks each file as valid, repack, modified or corrupt.
- **Duplicates and old updates** can be deleted, keeping the best copy.
- **The organizer** renames and moves files from templates you set.
- **Compression** turns nsp into nsz and xci into xcz, and deletes the original only after the new file checks out.

RomM's strengths lie elsewhere: collections, favourites, notes, play status and ratings for every game, a patcher for fan translations and romhacks, and feeds for PlayStation and Nintendo DS installers as well as Tinfoil.
