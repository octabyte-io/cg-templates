---
tagline: Self-hosted autobrr grabs new tracker releases seconds after upload.
category: media
ease: some-setup
easeNote: Create your admin account on autobrr's first screen, then add your tracker accounts, a download client and the filters for what you want grabbed.
license: GPL-2.0-or-later
goodFor: Private-tracker and Usenet users who want new releases grabbed seconds after upload, straight into their download client or Sonarr and Radarr
features:
  - title: Catch releases the moment they appear
    text: autobrr listens to the IRC channels where private trackers announce each new upload, with over 100 trackers supported, so a match is sent on within seconds instead of waiting for the next RSS check.
  - title: Feeds for indexers without IRC
    text: RSS, Torznab and Newznab feeds cover trackers and Usenet indexers that don't announce on IRC, and magnet links work too.
  - title: Filters that pick exactly what you want
    text: Match on resolution, source, codec, size, seasons and episodes, release groups and freeleech, with regular expressions for anything more specific.
  - title: Send matches to your download client
    text: Releases go to qBittorrent, Deluge, rTorrent, Transmission, Porla, aria2, SABnzbd or NZBGet, to a watch folder, a custom script or a webhook.
  - title: Works with Sonarr, Radarr and the other *arr apps
    text: Push releases to Sonarr, Radarr, Lidarr, Readarr, Whisparr and Sportarr so they decide what to keep and organise it.
  - title: Know why a release was or wasn't grabbed
    text: The dashboard shows stats and recent activity, and the release history and logs explain why each release matched or was rejected.
  - title: Notifications where you want them
    text: Get alerts on Discord, Telegram, Notifiarr, Pushover, Gotify, ntfy or through Shoutrrr.
  - title: Sign in your way
    text: Use autobrr's built-in login or single sign-on with OpenID Connect, and API keys for other tools; the pages fit phone screens, in dark or light theme.
faq:
  - q: Is autobrr free?
    a: Yes, autobrr is free and open source under the GPL-2.0-or-later licence, with no paid edition or paid-only features; the project is funded by donations. You pay only for the server it runs on.
  - q: Is autobrr a replacement for autodl-irssi?
    a: Yes, autobrr does the job autodl-irssi does, watching tracker IRC announce channels and grabbing releases that match your filters, but with a web interface instead of an irssi plugin. It also reads RSS, Torznab and Newznab feeds, and because it acts on the announcement itself, it grabs a release seconds after upload instead of at the next RSS check in Sonarr or Radarr.
  - q: How do I sign in to autobrr the first time?
    a: Open your autobrr web address straight after setup; the first screen asks for a username and password and creates the admin account. Whoever reaches that screen first becomes the admin, so do it right away. There is no default login, and autobrr has one admin account.
  - q: Do I need a private tracker account to use autobrr?
    a: Yes, autobrr needs your own accounts on private trackers that announce on IRC, or on RSS, Torznab or Newznab indexers, plus a download client to send releases to. Nothing is grabbed until you add them. Many private trackers have rules about automated downloading, so check yours first.
  - q: Does autobrr download the files itself?
    a: No, autobrr only finds releases and sends them on. Your torrent client or Usenet downloader does the downloading, and Sonarr, Radarr or a similar app can sort the files into your library.
  - q: Which download clients and apps does autobrr work with?
    a: autobrr works with qBittorrent, Deluge, rTorrent, Transmission, Porla and aria2 for torrents, SABnzbd and NZBGet for Usenet, and Sonarr, Radarr, Lidarr, Readarr, Whisparr and Sportarr. It can talk to clients on other servers, such as a seedbox, and can also use watch folders, scripts and webhooks.
  - q: How do I back up self-hosted autobrr?
    a: "Back up autobrr's one volume (autobrr-config), which holds its settings file and the database with your filters, trackers, download clients and release history. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: autobrr dashboard in the dark theme, with navigation for Dashboard, Filters, Releases, Settings and Logs, stat cards for filtered releases, rejected pushes and approved pushes, and a recent activity table of releases with their age, action status and indexer, plus a tooltip showing an approved qBittorrent download for one filter.
    caption: The dashboard counts what your filters caught and shows each recent release and what happened to it.
    credit: { text: "autobrr · GPL-2.0-or-later", url: https://github.com/autobrr/autobrr }
  - src: screenshots/dashboard-light.webp
    alt: The same autobrr dashboard in the light theme, with the stat cards and the recent activity table of releases.
    caption: autobrr also has a light theme, and its pages fit phone screens.
    credit: { text: "autobrr · GPL-2.0-or-later", url: https://github.com/autobrr/autobrr }
---

Self-hosted autobrr is free, open-source download automation for torrents and Usenet: it watches the IRC channels where private trackers announce new uploads, checks each release against your filters and sends the matches to your download client seconds after upload. It is the modern, web-based replacement for autodl-irssi ([autobrr vs autodl-irssi](/compare/autobrr-vs-autodl-irssi/)).

Trackers that don't announce on IRC, and Usenet indexers, are covered through RSS, Torznab and Newznab feeds. Filters can pick by resolution, source, size, release group, freeleech and more, and the release history shows why each release was grabbed or skipped. Someone building ratio on a private tracker could, for example, grab only freeleech 1080p releases from a few favourite groups the moment they appear, before the rush of other downloaders.

autobrr only finds and sends releases: it works with qBittorrent, Deluge, rTorrent, Transmission, SABnzbd, NZBGet and others, and with Sonarr, Radarr and the other *arr apps, including clients on a separate seedbox. You need your own tracker or indexer accounts, and alerts can go to Discord, Telegram, ntfy and more.

Cloudgate installs autobrr on your server with a secure web address. Open it straight away to create your admin account, then add your trackers, a download client and your filters.
