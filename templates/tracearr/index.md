---
tagline: Self-hosted stats and sharing alerts for Plex, Jellyfin and Emby.
category: media
ease: some-setup
easeNote: On the first visit, pick your media server, create the owner account, connect the server and, if you like, import your Tautulli or Jellystat history.
license: AGPL-3.0-only
goodFor: People who share Plex, Jellyfin or Emby servers with family and friends and want one place to see who watches what and catch shared passwords
features:
  - title: Every server on one dashboard
    text: Watch live streams and server health for several Plex, Jellyfin and Emby servers at once, instead of one tool per server.
  - title: A full watch history
    text: See who watched what, when, on which device and roughly where, for everyone who uses your servers.
  - title: Playback statistics
    text: Charts show which streams play directly and which are converted on the fly, with codecs, resolutions and the devices that struggle.
  - title: One person, counted once
    text: Someone with both a Plex and a Jellyfin login shows up as one person, and you can merge or split accounts by hand.
  - title: Catch account sharing
    text: Rules for impossible travel, too many streams at once or plays from the wrong country can notify you, message the viewer or stop the stream.
  - title: Know your libraries
    text: Browse films, shows and music across servers, with duplicates, titles nobody watches and how much storage each one takes.
  - title: Alerts and newsletters
    text: Get alerts on Discord, ntfy, Gotify, Pushover, email, webhooks or your phone, and send members a scheduled newsletter of what's new.
  - title: Bring your old history
    text: Import watch history from Tautulli, a Jellystat backup or Jellyfin's Playback Reporting plugin.
faq:
  - q: Is Tracearr free?
    a: Yes, Tracearr is free and open source under the AGPL-3.0 licence, with no paid tier or paid features. You pay only for the server it runs on.
  - q: Is Tracearr a good alternative to Tautulli or Jellystat?
    a: Yes, Tracearr is a good alternative if you run more than one media server or more than one kind. Tautulli covers Plex only and Jellystat covers Jellyfin and Emby only; Tracearr watches Plex, Jellyfin and Emby in one install, adds account-sharing detection and trust scores, and imports history from both. It needs more server resources than Tautulli.
  - q: How do I sign in to Tracearr the first time?
    a: "You create the owner account in a four-step setup on your first visit to your Tracearr address: pick your media server type, create the owner account (or continue with your Plex account), connect the server and import history. The first account becomes the only owner; after that, sign-up closes and everyone else signs in with their own media-server account, so finish setup right after you deploy."
  - q: Can I import my Tautulli or Jellystat history into Tracearr?
    a: Yes, Tracearr imports watch history from Tautulli, from a Jellystat backup file and from the Jellyfin or Emby Playback Reporting plugin. You can run the import during setup or skip it and do it later.
  - q: Can Tracearr stop Plex password sharing?
    a: "Yes, Tracearr's automations watch for signs of shared accounts, such as impossible travel between two plays, too many streams at once or plays from a blocked country, and give each person a trust score. A rule can notify you, send a message to the viewer or stop the stream."
  - q: What server size do I need for Tracearr?
    a: A medium server with 2 GB of memory. Tracearr itself needs about 1 GB, and it runs with a time-series database and a cache that Cloudgate sets up alongside it.
  - q: How do I back up self-hosted Tracearr?
    a: "Back up the database volume (tracearr-db), which holds your watch history, settings and rules, plus tracearr-backups (Tracearr's own backups) and tracearr-images (cached artwork), and keep a copy of the stack's JWT_SECRET, COOKIE_SECRET, BETTER_AUTH_SECRET and DB_PASSWORD variables. The Redis volume holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots: []
---

Tracearr is a free, open-source, self-hosted monitoring dashboard for Plex, Jellyfin and Emby that shows who is streaming what across all your media servers, keeps a full watch history and flags shared accounts. Its makers built it to replace [Tautulli](/templates/tautulli/), which covers only Plex ([Tracearr vs Tautulli](/compare/tracearr-vs-tautulli/)), and [Jellystat](/templates/jellystat/), which covers only Jellyfin and Emby, with one install for every server.

You see live streams and server health, statistics on playback and your libraries, and a page for each person that counts their Plex and Jellyfin logins as one. Rules spot account sharing, such as plays from two cities an hour apart or more streams than you allow, and can warn you, message the viewer or stop the stream. A family that shares one Plex server with friends and keeps a Jellyfin server for the grandparents, for example, could follow both in one place and get a Discord alert when a login turns up in another country.

Tracearr also works with Emby, tofa and Silo, sends alerts to Discord, ntfy, Pushover and email, mails members a newsletter of new titles, and has apps for iPhone and Android.

Cloudgate installs Tracearr on your server with its database and a secure web address. Open the address straight away to create the owner account, then connect your media server.
