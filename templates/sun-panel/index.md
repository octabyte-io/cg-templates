---
tagline: A self-hosted start page for your server, NAS and every app you use.
category: monitoring
alternativeTo: [start-me]
ease: some-setup
easeNote: You sign in with the default admin account, change its email and password straight away, then add your apps and links by clicking.
license: Freeware
goodFor: Homelab and NAS owners who want a polished start page set up by clicking
features:
  - title: Put every app on one page
    text: Add cards for your apps and links, each with an icon, and sort them into groups you can drag between.
  - title: Use the right address at home or away
    text: Each card can hold a home-network address and an internet address, and Sun-Panel picks the one that works from where you are.
  - title: See how your server is doing
    text: Small status cards show CPU, memory and disk use on the same page as your links.
  - title: Open a site without leaving the page
    text: Open a card in a small window over your start page instead of a new tab.
  - title: Make it look like yours
    text: Choose card styles and sizes, set an image or video wallpaper, and add your own styling.
  - title: Give each person their own panel
    text: Every account gets its own separate page of cards, so family or colleagues each keep their own.
  - title: Back up and restore in one go
    text: Export the whole panel as a backup file and restore it later, or bring in icons from an older Sun-Panel.
switching:
  gain:
    - No ads and no outside account; your links and settings stay on your server
    - Live CPU, memory and disk use next to your links
    - Separate home-network and internet addresses for each app
    - Set up entirely by clicking, with no files to edit
  different:
    - Sun-Panel is closed source since version 1.4, unlike most self-hosted start pages
    - Some features are kept for a paid PRO licence, and which ones is not clearly documented
    - Nothing imports your start.me pages; you add your links again
    - Much of its documentation and community help is in Chinese
faq:
  - q: Is Sun-Panel free?
    a: Yes, Sun-Panel is free to download and use, and you pay only for the server it runs on. Its maker also sells a paid PRO licence that unlocks some extra features.
  - q: Is Sun-Panel open source?
    a: No, not any more. Sun-Panel's maker closed the source after version 1.3.0 to add paid PRO features, so the version this template runs (2.0.2) is free to use but its code is not published. The older 1.3.0 code is still public under the MIT licence.
  - q: Is Sun-Panel a good alternative to start.me?
    a: Yes, if you want a start page on your own server with no ads and no outside account, plus server status and separate home and internet addresses for your apps. It has no start.me importer, and if open-source code matters to you, Dashy is the open-source start.me alternative in this catalogue.
  - q: How do I sign in to Sun-Panel the first time?
    a: Sun-Panel starts with one admin account, email admin@sun.cc and password 12345678. Sign in and change both in your account settings straight away, before you share the address with anyone, because everyone knows that default login.
  - q: Can Sun-Panel manage my Docker containers?
    a: Not in this template. Sun-Panel's container cards need full control of the server's Docker, which Cloudgate does not give it, so the panel shows your links and server status but cannot start or stop other apps.
  - q: Does Sun-Panel connect to outside servers?
    a: Yes, when it starts Sun-Panel tries to reach its maker's licence server for the PRO features. If that server can't be reached, Sun-Panel keeps running normally; your links and settings stay on your own server.
  - q: How do I back up self-hosted Sun-Panel?
    a: "Back up Sun-Panel's one data volume (sun-panel-conf), which holds its settings, accounts, cards, uploaded icons and wallpapers. Sun-Panel can also export your panel as a backup file. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together; see [How backups work](/guides/backup-and-restore/) and Cloudgate's guide to [backing up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "A dark Sun-Panel start page with the title Sun-Panel and a clock, a search box, a system status row with bars for CPU, root disk, memory and a mounted disk, and a grid of app cards for SSH, OpenWRT, Files, Home Assistant, Notes, Translation, ChatGPT, Google, Docker and a calendar over a purple and pink wave wallpaper"
    caption: "The start page: a search box, server status and a card for every app (shown in the older version 1 design)."
    credit: { text: "Sun-Panel · MIT", url: "https://github.com/hslr-s/sun-panel/blob/v2.0.2/doc/images/main-dark.png" }
  - src: screenshots/app-cards.webp
    alt: "Sun-Panel with solid-colour detail cards for apps such as Jellyfin, Navidrome, Portainer, Nextcloud, Nginx, Docker, PostgreSQL and Home Assistant, some labelled in Chinese"
    caption: "The detail card style, with a name and short note on each app (older version 1 design)."
    credit: { text: "Sun-Panel · MIT", url: "https://github.com/hslr-s/sun-panel/blob/v2.0.2/doc/images/solid-color-info.png" }
---

Sun-Panel is a free, self-hosted start page for your server, NAS or home lab: one page of cards linking every app you run, with a search box and live CPU, memory and disk use. It is a private alternative to start.me and other browser start pages, with no ads and no outside account; if you want open-source code, [Dashy](/templates/dashy/) does the same job.

You build the page by clicking: add a card, pick an icon, drag it into a group, and choose a card style or a wallpaper. Each card can keep a home-network address and an internet address, and Sun-Panel opens the one that works from where you are. A small design studio, for example, could set Sun-Panel as every computer's browser home page, with cards for the file server, the shared calendar and the invoicing app that work both in the office and from home.

Each account gets its own panel, the page adapts to phones, and you can export your whole panel as a backup file. Sun-Panel has been closed source since version 1.4: it is free to use, but its maker does not publish the code, and a paid PRO licence unlocks some extras.

Cloudgate installs Sun-Panel on your server with a secure web address. Sign in with the default admin account and change its email and password straight away.
