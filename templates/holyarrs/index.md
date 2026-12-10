---
tagline: One self-hosted app in place of Sonarr, Radarr, Seerr and more.
category: media
ease: some-setup
easeNote: Open HolyArrs after setup, create the owner account, then add your download client, your sources and your media folders, or import them from Sonarr and Radarr.
license: AGPL-3.0-only
goodFor: Plex, Jellyfin or Emby households who want one app instead of Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr
features:
  - title: Browse like a streaming app
    text: Explore films and shows with trailers on hover and a New & Popular page, then add a title in one click.
  - title: Take requests from family and friends
    text: People ask for a film, a whole show or one season, and you approve it, or let trusted people skip the queue.
  - title: Choose which release wins
    text: Ready-made quality sets such as Standard, 4K, Lite and Lossless first, or your own rules for size, quality and language.
  - title: Subtitles without a second app
    text: HolyArrs finds subtitles in the languages you pick and keeps them with the file.
  - title: A calendar of what's airing
    text: See upcoming episodes and releases for everything you follow.
  - title: Alerts where you already look
    text: Get messages on Discord, email, Telegram, ntfy, Gotify, Pushover or a webhook.
  - title: Bring your old setup
    text: Import from Sonarr, Radarr, Lidarr, Prowlarr, Bazarr, Seerr, Overseerr, qBittorrent and SABnzbd; HolyArrs only reads them, and an import can be undone.
  - title: Keep your other tools working
    text: Seerr, Prowlarr, Bazarr, Unpackerr and Homepage can keep talking to HolyArrs as if it were the old apps.
faq:
  - q: Is HolyArrs free?
    a: Yes, HolyArrs is free and open source under the AGPL-3.0 licence. There are no paid plans and no cloud version; the project is funded by donations and sponsors. You pay only for your server.
  - q: Can HolyArrs replace Sonarr and Radarr?
    a: Yes, HolyArrs does the jobs of Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr in one app with one sign-in. It is very new, though, with version 1.0 out in November 2026, while those apps have years of history, so you may want to try it next to your current setup first.
  - q: Does HolyArrs download or play films itself?
    a: No. HolyArrs picks a release and hands it to your download client, such as qBittorrent, Transmission, Deluge, SABnzbd or NZBGet, then files the finished download in your library. To watch, you need a media server such as Plex, Jellyfin or Emby, which HolyArrs tells when something new arrives.
  - q: How do I sign in to HolyArrs the first time?
    a: There is no default password. The first person to open HolyArrs' web address creates the owner account, with a password of at least 8 characters, so open it straight after setup. A short setup then asks about your folders, download client and sources, and every step can be skipped.
  - q: Can I import my Sonarr and Radarr setup into HolyArrs?
    a: Yes, HolyArrs imports from Sonarr, Radarr, Lidarr, Prowlarr, Bazarr, Seerr, Overseerr, qBittorrent and SABnzbd. It only reads the old apps, so they keep running, and an import can be undone. Tags, history and passwords or keys don't come across and must be entered again.
  - q: Is there a HolyArrs app for phones?
    a: No, there are no phone or TV apps yet. The HolyArrs website works in a phone's browser.
  - q: How do I back up self-hosted HolyArrs?
    a: "Back up HolyArrs' config volume (holyarrs-config), which holds its databases, settings and master key (holyarrs.key), and its data volume (holyarrs-data) if your media and downloads live there. Also keep the master key somewhere safe on its own, with Settings > Backups > Download key kit, because HolyArrs' own backups leave it out. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/home.webp
    alt: "The HolyArrs home page after the first sign-in, with a sidebar for Home, Explore, New & Popular, Movies, TV shows, Music, Stats, Calendar, Requests, Downloads, History, Status, Plugins and Settings, a Good evening greeting, a Welcome to HolyArrs checklist to choose a library folder, add a source, add a downloader and add a first title, and cards for New & Popular, Library, Requests, Calendar and disk usage"
    caption: "The home page of a new HolyArrs, with a checklist for the first steps."
  - src: screenshots/quality-sets.webp
    alt: "HolyArrs Settings, Downloads, Quality tab, with tabs for Downloaders, Sources, Quality, Search and Schedules, and a list of ready-made quality sets: Standard, 4K, Lite and Best for films and TV, and Lossless first, Lossy 320 or V0 and Any for music, each with a Change button"
    caption: "Ready-made quality sets decide which release HolyArrs picks for films, shows and music."
---

HolyArrs is a free, open-source, self-hosted app that finds, requests and organizes your shows, films and music in one place, doing the jobs of Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr.

You browse titles like a streaming app and add what you want, or let family and friends ask, with your approval. HolyArrs searches your sources, picks the best release by your rules, sends it to your download client, fetches subtitles and files the result in your library, then tells Plex, Jellyfin or Emby it has arrived. A family could, for example, let the children request a cartoon series; a parent approves it on their phone, and it appears in Jellyfin with subtitles in the right language.

HolyArrs doesn't download or play anything itself: it needs a download client such as qBittorrent or SABnzbd, and a media server to watch on. It is very new, with version 1.0 released in November 2026 and mostly one maintainer, and it can import your existing Sonarr and Radarr setup without changing it. Titles and posters come from the project's own metadata service, so no API keys are needed.

Cloudgate installs HolyArrs on a server Cloudgate provides or one you connect and gives it a secure web address. Open it straight away and create the owner account.
