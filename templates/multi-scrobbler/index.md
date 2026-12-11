---
title: "multi-scrobbler: self-hosted Last.fm scrobbler"
tagline: Record every song you play, everywhere, on Last.fm or ListenBrainz.
category: music-audio
ease: some-setup
easeNote: Fill in the keys for the music services you use when you deploy, sign in as admin, then press (Re)authenticate on the Spotify or Last.fm card.
license: MIT
goodFor: Listeners who play music in several apps and want every play recorded on Last.fm, ListenBrainz or their own Maloja
features:
  - title: Catch plays from many places
    text: Spotify, Plex, Jellyfin, YouTube Music, Navidrome and other Subsonic servers, Kodi, Sonos, VLC, Chromecast, Apple Music, Deezer and more.
  - title: Send them where you keep your history
    text: Scrobble to Last.fm, ListenBrainz, Libre.fm, Maloja, Koito, Rocksky or teal.fm, and show what's playing on Discord.
  - title: No app on every device
    text: multi-scrobbler talks to each service directly, so plays are counted wherever you listen, with no scrobbler app on your phone or computer.
  - title: Scrobble for the whole family
    text: Set up sources for several people and send each person's plays to their own account.
  - title: Fix track details
    text: Clean up titles and artists with search patterns or MusicBrainz matching, or edit a play by hand and send it again.
  - title: Nothing gets lost
    text: Failed scrobbles wait in a queue and retry by themselves, and duplicates are skipped.
  - title: Move your history
    text: Import past plays from a service or from a Last.fm, ListenBrainz or Koito export file, then send them to another service.
  - title: See what happened
    text: A dashboard that works on phones shows each source and service, every play and its timeline, and the logs.
faq:
  - q: What is multi-scrobbler?
    a: multi-scrobbler is a free, self-hosted scrobbler. It watches what you play on services and players such as Spotify, Plex, Jellyfin and YouTube Music, and sends each play to scrobble services such as Last.fm, ListenBrainz or a self-hosted Maloja.
  - q: Is multi-scrobbler free?
    a: Yes, multi-scrobbler is free and open source under the MIT licence, with no paid edition. You pay only for your server, and some services you scrobble to, such as Last.fm, have their own paid plans.
  - q: How do I sign in to multi-scrobbler the first time?
    a: Sign in with the username admin and the password Cloudgate shows for the app; Cloudgate sets that password at the first start. You can change it later under Settings, Account.
  - q: How do I connect Spotify to multi-scrobbler?
    a: Create an app in Spotify's developer dashboard with a Spotify Premium account, since Spotify only lets apps owned by Premium accounts work from 9 March 2026. Set its redirect address to this app's address followed by /callback, and enter its client ID and secret when you deploy. Then open the dashboard and press (Re)authenticate on the Spotify card to let multi-scrobbler read what you play.
  - q: Can multi-scrobbler import my Last.fm history?
    a: Yes, from an export file. From 1 December 2026, Last.fm lets only Pro accounts read listening history through its API, so free accounts import a file made with an export tool such as lastfm.ghan.nl instead. Scrobbling new plays to Last.fm still works with a free account.
  - q: Does multi-scrobbler replace Last.fm?
    a: No, it sends your plays to Last.fm, ListenBrainz or another service rather than replacing them. For a self-hosted history with charts, pair it with [Maloja](/templates/maloja/), which multi-scrobbler can send every play to.
  - q: How do I back up self-hosted multi-scrobbler?
    a: "Back up multi-scrobbler's one volume (multi-scrobbler-config), which holds its database of plays, the sign-in data, saved service logins and logs, and keep a copy of the ADMIN_PASSWORD and AUTH_SECRET variables and the service keys you entered. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back; see also [how backups work](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The multi-scrobbler dashboard in a dark theme with cards for sources (Spotify with a song playing and a progress bar, Plex, Navidrome through Subsonic, Jellyfin, an endpoint source and Web Scrobbler) and for services (Maloja, Last.fm, ListenBrainz, Koito, teal.fm and Rocksky), each with its status and counts of queued, failed and scrobbled plays"
    caption: "The dashboard: every source you listen on and every service your plays go to."
    credit: { text: "multi-scrobbler · MIT", url: https://github.com/FoxxMD/multi-scrobbler }
  - src: screenshots/source-plays.webp
    alt: "The page for a Spotify source in multi-scrobbler, with counts of discovered, queued and failed plays, the song playing now, and a list of 244 plays grouped by day with search, a state filter and a date range"
    caption: "Each source keeps a searchable list of the plays it found."
    credit: { text: "multi-scrobbler · MIT", url: https://github.com/FoxxMD/multi-scrobbler }
  - src: screenshots/play-timeline.webp
    alt: "The timeline of one play in multi-scrobbler, discovered from Spotify, queued, then matched with MusicBrainz, shown as a coloured before-and-after view of the track details with the MusicBrainz IDs added"
    caption: "A play's timeline shows each step, including corrections from MusicBrainz."
    credit: { text: "multi-scrobbler · MIT", url: https://github.com/FoxxMD/multi-scrobbler }
---

multi-scrobbler is a free, open-source, self-hosted scrobbler: it records every song you play on Spotify, Plex, Jellyfin, YouTube Music, Navidrome and many other players, and sends each play to Last.fm, ListenBrainz, Maloja or other scrobble services. It replaces having a scrobbler app or plugin on every phone, computer and media server you use.

It works by talking to each service directly, so plays are counted wherever you listen. It fixes track details, retries failed scrobbles and skips duplicates. A family that listens on one Spotify account in the car, Plex at home and a work laptop, for example, could have every play land on each person's own ListenBrainz profile without installing anything on their devices.

When you deploy, Cloudgate asks for Spotify, Jellyfin, Plex, Last.fm, ListenBrainz and Maloja, using the keys each service gives you; other players and services can be added later by editing its settings. Spotify needs an app made in its developer dashboard by a Spotify Premium account. Last.fm's free accounts can still scrobble, but from 1 December 2026 reading history through its API needs Last.fm Pro.

Cloudgate installs multi-scrobbler on a server Cloudgate provides or one you connect, turns on its login and gives it a secure web address. Sign in as admin and authenticate Spotify or Last.fm from the dashboard.
