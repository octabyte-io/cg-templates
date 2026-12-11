---
tagline: A self-hosted scrobbler that keeps your music listening history.
category: music-audio
alternativeTo: [lastfm]
ease: some-setup
easeNote: Sign in with the password Cloudgate shows, create an API key, then point your music player or scrobbler at Maloja.
license: GPL-3.0-only
goodFor: Music fans who want to own their listening history and charts instead of keeping them on Last.fm
features:
  - title: See your own music charts
    text: Top artists, tracks and albums for today, this week, this month, this year or all time, as picture tiles or ranked lists.
  - title: Follow your listening over time
    text: Pulse charts count your plays per day, week, month or year, and show how an artist or song climbed or fell in your charts.
  - title: Credit every artist on a song
    text: Each artist on a collaboration or "feat." credit counts in the charts, and side projects can be linked to a main artist.
  - title: Scrobble from the players you use
    text: Any app that can send plays to a ListenBrainz or Last.fm-compatible server of your choice can send them to Maloja.
  - title: Bring your history with you
    text: Import a Last.fm export file, an official Spotify data export, a ListenBrainz export or a Rockbox log.
  - title: Add plays by hand
    text: Log a vinyl record, a concert or anything else that can't scrobble from the web page.
  - title: Keep Last.fm up to date too
    text: Maloja can pass every play on to your Last.fm profile, so you keep the master copy and your old profile.
  - title: Back up and export in one click
    text: The admin area downloads a full backup or a plain export of all your scrobbles.
switching:
  gain:
    - Your whole listening history stays on your server, with no ads
    - You can fix, merge and clean up artists and titles yourself
    - Year-round charts from every player you use, not only one service
    - You can still send your plays on to Last.fm if you want
  different:
    - One person per Maloja; there are no accounts, friends or social profile
    - No recommendations, radio or music discovery, by design
    - Last.fm history comes in only through a file made with a third-party exporter
    - The app gets security fixes only while its author builds a successor
faq:
  - q: Is Maloja free?
    a: Yes, Maloja is free, open-source software under the GPL-3.0 licence, with no paid edition, cloud plan or paid features. You pay only for your server.
  - q: Is Maloja a good alternative to Last.fm?
    a: Yes, if you mainly want your own listening statistics. Maloja keeps your scrobbles on your server, shows charts and play history with no ads, and can still forward plays to Last.fm with a Last.fm API key (since December 2026 a new key needs Last.fm Pro), but it has no friends, social profile, recommendations or radio, and it serves one person.
  - q: Is Maloja still maintained?
    a: Only for security. Maloja's author says it is receiving security updates only while he works on a successor, maloja-rs, which has no release yet. It installs and works as it is, and security releases still come out regularly.
  - q: How do I sign in to Maloja the first time?
    a: "Open Maloja's web address, go to /login and enter the admin password Cloudgate shows; there is no username. Cloudgate sets that password again every time Maloja starts, so a password changed inside Maloja does not stick: change ADMIN_PASSWORD on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) instead. Your charts are public, so anyone with the address can read them without signing in."
  - q: Can I import my Last.fm or Spotify history into Maloja?
    a: Yes. Maloja imports an official Spotify data export, a ListenBrainz export, a Rockbox log or another Maloja's export. For Last.fm you first need an export file from a third-party exporter, because Maloja does not read your history from Last.fm directly.
  - q: How do I send my plays to Maloja?
    a: Sign in, create an API key in the admin area, then enter Maloja's address and that key in any player or scrobbler that lets you set your own ListenBrainz or Last.fm-compatible server. A music server such as [Navidrome](/templates/navidrome/) can send its plays to a ListenBrainz-compatible server, and for services that can't send plays themselves, such as Spotify, Plex or YouTube Music, [multi-scrobbler](/templates/multi-scrobbler/) watches what you play and sends each play to Maloja. You can also add plays by hand on Maloja's web page.
  - q: How do I back up self-hosted Maloja?
    a: "Back up its one data volume (maloja-data), which holds the scrobble database, settings, API keys, your own images and the backups made in the admin area, and keep a copy of the stack's ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/start-page.webp
    alt: "The Maloja start page in its dark theme, with Top Artists tiles led by Mira Solano, a Last Scrobbles list of recent plays with times, play counts for today, this week, month, year and all time (1,425), Top Tracks tiles and a Pulse bar chart of plays per year from 2015 to 2026"
    caption: "The start page: your top artists and tracks, recent plays and play counts."
  - src: screenshots/artist-page.webp
    alt: "The Maloja artist page for Mira Solano, with 308 scrobbles, the number 1 rank, yearly medal badges, the album Copper Season, a ranked list of top tracks including the shared credit Felix Arden, Mira Solano - Two Lamps, and Pulse and Performance charts"
    caption: "An artist page with plays, rank, top tracks and charts over time."
  - src: screenshots/monthly-pulse.webp
    alt: "The Maloja monthly Pulse page, with a bar for each month from December 2022 onward showing the number of plays, and switches for daily, weekly, monthly, quarterly and yearly steps"
    caption: "Pulse: how many songs you played each month."
---

Maloja is a free, open-source, self-hosted scrobbler: a music scrobble database that records every song you play and turns that history into your own listening charts, like a private Last.fm that you own. Your players send Maloja a "scrobble" for each track, and it shows your top artists, tracks and albums for any week, month or year, how your listening changed over time, and a page for every artist.

It is a personal tool, with one admin and no social features, radio or recommendations. A record-shop owner, for example, could log what plays in the shop from the streaming app and the turntable, then see which artists the shop actually played most this year.

Maloja accepts plays from any app that lets you set your own ListenBrainz or Last.fm-compatible server, including music servers such as [Navidrome](/templates/navidrome/). It can import Spotify, ListenBrainz and Last.fm history files, and pass each play on to Last.fm. Its author now ships security fixes only while he builds a successor, but Maloja installs and works as it is.

Cloudgate installs Maloja on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in with the password Cloudgate shows, create an API key, and connect your player.
