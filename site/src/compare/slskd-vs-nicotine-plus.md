---
app: slskd
vs: nicotine-plus
vsName: Nicotine+
vsUrl: https://nicotine-plus.org
title: "slskd vs Nicotine+: Soulseek on a server or PC"
description: "slskd vs Nicotine+: both are free Soulseek clients. slskd runs on a server and you use it in a browser; Nicotine+ is a desktop app. Compare features and setup."
lede: "slskd and Nicotine+ are both free, open-source clients for the Soulseek network, and where you want the client to run decides between them: slskd runs all day on a server and you use it from any web browser, while Nicotine+ is a desktop app for Windows, macOS and Linux. slskd suits people who want Soulseek on a home server or NAS, reachable from anywhere. Nicotine+ suits people who use Soulseek at their own computer."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; runs on your own computer"
  - label: Hosting
    app: "On a server, in Docker or as a binary for Linux, macOS or Windows"
    vs: "Installed on Windows, macOS, Linux, BSD, Haiku or illumos"
  - label: Source code
    app: "Open source, AGPL-3.0 with added terms"
    vs: "Open source, GPL-3.0 or later"
  - label: How you use it
    app: "A web interface in any browser, on a computer or phone"
    vs: "A GTK desktop window; a headless mode is run from a terminal"
  - label: Soulseek features
    app: "Search, downloads, uploads, shares, browsing users, chat rooms and private messages"
    vs: "Search, downloads, uploads, shares, browsing users, chat rooms, private messages and a wishlist"
  - label: Automation
    app: "REST API with API keys, webhooks and scripts on events"
    vs: "Plugins written in Python, with chat commands"
  - label: Remote access
    app: "Built to be reached over the internet, behind a sign-in and a reverse proxy"
    vs: "Used on the computer it runs on"
chooseApp:
  - "You want Soulseek running all day on a home server or NAS, not on your desktop."
  - "You want to search and queue downloads from a phone or another computer through a browser."
  - "You want other self-hosted tools to use Soulseek through an API, as Shelfmark does."
  - "You want webhooks or scripts to run when a download finishes."
chooseVs:
  - "You use Soulseek at one computer and want a normal desktop app."
  - "You want Nicotine+'s wishlist, which keeps searching for items in the background."
  - "You want plugins, such as the Leech Detector that messages users who download but don't share."
  - "You don't want to run or secure a server, and Nicotine+ installs from Flathub, Snap, a Windows installer or a macOS installer."
  - "You want a client that has been released for years: Nicotine+ 3.3.11 came out in September 2026."
moving: "Your Soulseek account belongs to the network, not to the client, so you sign in to slskd with the same Soulseek username and password you use in Nicotine+. In slskd, add those credentials in Options (or as settings), then add the folders you share. If you move your music to the server, point slskd's shares at the new folders and let it rescan. slskd's docs list no import from Nicotine+, so buddy lists, wishlists, plugin settings and chat history stay in Nicotine+. On Cloudgate, slskd's Soulseek listen port is not opened to the internet, so transfers with users who are also behind a firewall can fail."
faq:
  - q: Is slskd better than Nicotine+?
    a: "slskd is better than Nicotine+ if you want Soulseek on a server that runs all day and that you use from a browser anywhere. Nicotine+ is better if you use Soulseek at your own computer and want a desktop app with a wishlist and plugins."
  - q: Is slskd free?
    a: "Yes. slskd is free and open source under the AGPL-3.0 licence, and Nicotine+ is free under the GPL-3.0 licence; Soulseek accounts are free too. To run slskd you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I use my Nicotine+ Soulseek account in slskd?
    a: "Yes. A Soulseek username and password work in any Soulseek client, so slskd and Nicotine+ can use the same account. Add your shared folders again in slskd, because slskd's docs list no import from Nicotine+."
  - q: Does Nicotine+ have a web interface?
    a: "Nicotine+'s documentation describes a GTK desktop app and a headless mode you run from a terminal, not a web interface. slskd is the Soulseek client built around a web interface you can open from any browser."
  - q: Do I need to open a port for slskd?
    a: "For the best results, yes. slskd listens for other Soulseek users on port 50300, and its docs say that port should be reachable from the internet. Without it, slskd can still search and download, but transfers with users who are also behind a firewall can fail. slskd and Nicotine+ connect to the same Soulseek network, so the users and files you can reach are the same."
sources:
  - title: slskd on GitHub (README, 0.26.2)
    url: https://github.com/slskd/slskd/blob/0.26.2/README.md
  - title: slskd configuration
    url: https://github.com/slskd/slskd/blob/0.26.2/docs/config.md
  - title: slskd system requirements
    url: https://github.com/slskd/slskd/blob/0.26.2/docs/system_requirements.md
  - title: Nicotine+
    url: https://nicotine-plus.org/
  - title: Nicotine+ on GitHub
    url: https://github.com/nicotine-plus/nicotine-plus
  - title: Nicotine+ downloads
    url: https://github.com/nicotine-plus/nicotine-plus/blob/master/doc/DOWNLOADS.md
  - title: Nicotine+ release notes
    url: https://github.com/nicotine-plus/nicotine-plus/blob/master/NEWS.md
---

### Server and browser, or desktop app

This decides most choices. slskd is a client-server app: it runs as a background service or a Docker container, and you open it in a web browser. It is designed to be reached over the internet, with a sign-in and support for reverse proxies, so you can check a download from your phone while the server does the work.

Nicotine+ is a desktop app written in Python with a GTK window. You install it on Windows 10 or later, macOS 11 or later, Linux (Flathub, Snap, Debian packages, a PPA or pip), BSD, Haiku or illumos. It also has a headless mode run from a terminal, but it is made to be used at the computer it runs on.

Both connect to the same Soulseek network and work with other Soulseek clients, so the people and files you can reach are the same.

### Soulseek features

Both cover what Soulseek users expect: searching, downloading, uploading, sharing folders, browsing other users' shares, chat rooms and private messages. slskd says it does almost everything the official Soulseek client can, with several searches at once, result filters and downloads grouped by user and folder.

Nicotine+ adds a wishlist that keeps searching for items and notifies you when results arrive, a plugin system with chat commands, and plugins such as the Leech Detector.

slskd goes further on the server side. You can share folders with exclusions and aliases, set upload slots, speed limits and user groups, keep a blocklist, and share files from several machines as one Soulseek user with its relay.

### Automation and other apps

slskd has a REST API with API keys, webhooks and scripts that run on events such as a finished download, and optional Prometheus metrics. Other self-hosted apps use it as their Soulseek source: [Shelfmark](../../templates/shelfmark/), for example, can fetch books and audiobooks through slskd. It can also wait for a VPN container such as Gluetun and use its forwarded port.

Nicotine+ is extended through Python plugins inside the app.

### What a server needs

slskd asks for at least 512 MB of memory and 150 MB of disk, on a Raspberry Pi 2 or better, and its data should be on a local disk, not a network share. Its Soulseek listen port, 50300, should be reachable from the internet for the best connections. Change its default `slskd` / `slskd` sign-in before you expose it; on Cloudgate the template sets its own password.

### slskd and Nicotine+ pricing

As of December 2026, both are free and open source with no paid edition. slskd uses the AGPL-3.0 licence with added terms, and Nicotine+ the GPL-3.0 licence or later. Soulseek accounts are free. With slskd you pay for the server it runs on; Nicotine+ runs on a computer you already have.
