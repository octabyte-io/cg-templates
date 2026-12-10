---
app: holyarrs
vs: sonarr
vsName: Sonarr
vsUrl: https://sonarr.tv
title: "HolyArrs vs Sonarr: one app or the *arr stack"
description: "HolyArrs vs Sonarr: HolyArrs handles TV, films, music, requests and subtitles in one app; Sonarr is the long-standing TV manager. Compare features and moving."
lede: "HolyArrs or Sonarr comes down to one app against a stack: Sonarr manages TV series and is usually paired with Radarr, Lidarr, Prowlarr, Bazarr and Seerr, while HolyArrs does all of those jobs in one app with one login. Sonarr suits people who want a mature, widely documented TV manager and don't mind running several apps. HolyArrs suits people starting out, or tired of six apps, who accept a project that is only weeks old."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition, funded by donations; you pay only for the server"
  - label: Hosting
    app: "Self-hosted in Docker on amd64, arm64 or armv7, with guides for Synology, Unraid, QNAP and TrueNAS"
    vs: "Self-hosted on Windows, Linux, macOS or a NAS; Docker images come from third parties"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, GPL-3.0"
  - label: What it manages
    app: "TV series, films and music, plus indexers, requests and subtitles"
    vs: "TV series; films, music, indexers, subtitles and requests are separate apps"
  - label: Requests
    app: "Built in, with owner approval and trusted users; Plex watchlists can become requests"
    vs: "Usually handled by a separate app such as Seerr"
  - label: Release choice
    app: "Pick rules by size, quality and language, with ready-made sets"
    vs: "Customisable quality profiles and automatic quality upgrades"
  - label: Import
    app: "Reads Sonarr, Radarr, Lidarr, Prowlarr, Bazarr, Seerr, Overseerr, qBittorrent and SABnzbd"
    vs: "Scans an existing TV library and finds missing episodes"
  - label: Maturity
    app: "First release in November 2026, mostly one maintainer"
    vs: "Years of releases; version 4.7.5 is current, with a wiki, forums and Discord"
chooseApp:
  - "You want one app, one login and one port instead of Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr."
  - "You want requests, a calendar, subtitles and alerts built in, so family and friends can ask for a show or film."
  - "You want to browse titles like a streaming app, with trailers, and without finding your own metadata API keys."
  - "You run a small server: HolyArrs' own figures put it at about 93 MiB of memory at idle, against 793 MiB for the six apps."
  - "You want to try it without risk: it only reads your Sonarr setup, so both can run side by side."
chooseVs:
  - "You want a tool with many years of releases, a large wiki and a big community behind it."
  - "You rely on Sonarr features and settings that HolyArrs' import leaves behind, such as tags and history."
  - "You want to choose each piece of your stack separately and swap one without changing the rest."
  - "You don't want to depend on the HolyArrs metadata server, which its maker runs for titles and artwork unless you set your own."
  - "You prefer a project with a team behind it rather than one main maintainer."
moving: "HolyArrs imports from Sonarr directly. Open Settings > Import from other apps, add Sonarr's address and API key (or a Sonarr backup zip), choose what comes over, and select Import. Your library folders, series, quality profiles (as Pick rules), exclusions, naming, indexers and download clients come across; Radarr, Lidarr, Prowlarr, Bazarr and Seerr import the same way. Tags and history stay behind, and passwords and API keys must be typed in again. Media files never move. HolyArrs only reads Sonarr and changes nothing, so keep Sonarr running until you trust the switch, and an import can be undone later."
faq:
  - q: Is HolyArrs better than Sonarr?
    a: "HolyArrs is better than Sonarr if you want one app for TV, films, music, requests and subtitles, with less to set up and maintain. Sonarr is better if you want a mature TV manager with years of releases, a large community and a stack where each app can be swapped on its own."
  - q: Is HolyArrs free?
    a: "Yes. HolyArrs is free and open source under the AGPL-3.0 licence, and Sonarr is free under the GPL-3.0 licence. To run HolyArrs you need Cloudgate and a server, which hosted Cloudgate can provide. You still need a download client such as qBittorrent or SABnzbd."
  - q: Can I import my Sonarr setup into HolyArrs?
    a: "Yes. HolyArrs imports Sonarr's library folders, series, quality profiles, exclusions, naming, indexers and download clients from its address and API key or a backup zip. Tags and history do not come across, and HolyArrs changes nothing in Sonarr, so both can run side by side."
  - q: Does HolyArrs replace Radarr, Prowlarr and Seerr too?
    a: "Yes. HolyArrs covers the jobs of Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr in one app. With its old-app API turned on, tools such as Seerr, Prowlarr, Bazarr, Unpackerr and Homepage can keep talking to it as if it were Sonarr or Radarr."
  - q: Does HolyArrs download files itself?
    a: "No. Like Sonarr, HolyArrs sends releases to a download client such as qBittorrent, Transmission, Deluge, SABnzbd or NZBGet, then files the result in your library. A built-in downloader is planned for a later HolyArrs release."
sources:
  - title: HolyArrs on GitHub (README, 1.3.32)
    url: https://github.com/HolyArrs/HolyArrs/blob/1.3.32/README.md
  - title: HolyArrs
    url: https://holyarrs.com/
  - title: HolyArrs import from other apps
    url: https://docs.holyarrs.com/migrate/
  - title: Sonarr
    url: https://sonarr.tv/
  - title: Sonarr on GitHub
    url: https://github.com/Sonarr/Sonarr
  - title: Sonarr wiki
    url: https://wiki.servarr.com/sonarr
---

### One app or six

This decides most choices. A common home-media setup runs Sonarr for TV, Radarr for films, Lidarr for music, Prowlarr for indexers, Bazarr for subtitles and Seerr for requests. Each has its own login, port, updates and API keys to copy between them. Sonarr is the TV piece of that stack, and it does it well.

[HolyArrs](../../templates/holyarrs/) does all six jobs in one app. Someone asks for a title, HolyArrs searches your sources, picks the best release with your Pick rules, sends it to your downloader and files it in your library, then tells Plex, Jellyfin or Emby. Neither app downloads or plays media itself.

### TV features

Sonarr watches RSS feeds for new episodes and grabs, sorts and renames them. It scans your existing library and finds missing episodes, upgrades files when a better quality turns up (DVD to Blu-ray, for example), tries another release when a download fails, and handles specials and multi-episode releases. Manual search shows every release and why one was skipped. It has a calendar, several series views, notifications, and library updates for Plex and Kodi.

HolyArrs covers the same core: following shows, Pick rules for size, quality and language with ready-made sets such as Standard, 4K and Lite, a calendar of what's airing, and alerts to Discord, email, Telegram, ntfy, Gotify, Pushover or a webhook. It adds an Explore page with trailers, requests for a whole show or one season, and subtitles in the languages you choose.

### Resources and setup

HolyArrs is one image of about 16 MB with a SQLite database. Its own measurements put it at about 93 MiB of memory at idle, against about 793 MiB for the six linuxserver.io images of the usual stack; these are the project's figures. Titles and artwork come from a metadata server its maker runs, so you need no API keys, though your own TMDB key or server also works.

Sonarr runs on Windows, Linux, macOS, Raspberry Pi and NAS systems, with a built-in updater. Its site lists Docker images from third parties only.

### Maturity and support

Sonarr has years of releases, version 4.7.5 is current, and it has a wiki, forums, Discord, a subreddit and an IRC channel. HolyArrs is new: its first release came in November 2026, it ships several releases a week, and one main maintainer writes most of it. Music in Explore is still being built, and there are no phone or TV apps; the web app works on a phone.

### HolyArrs and Sonarr pricing

As of December 2026, both are free and open source with no paid edition. Sonarr uses the GPL-3.0 licence and is funded through donations and Open Collective sponsors. HolyArrs uses the AGPL-3.0 licence and is funded by donations and sponsors. Your cost is the server, plus a download client. With Sonarr, a full setup usually means running and updating five more apps beside it.
