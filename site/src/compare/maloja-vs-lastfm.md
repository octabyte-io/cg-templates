---
app: maloja
vs: lastfm
vsUrl: https://www.last.fm
title: "Maloja vs Last.fm: price, features and hosting"
description: "Maloja vs Last.fm: Maloja is a free scrobbler you host yourself for private charts; Last.fm is a social cloud service. Compare price, imports and upkeep."
lede: "Maloja or Last.fm comes down to who keeps your listening history: Maloja is a free, open-source scrobbler that stores every play on your own server, while Last.fm is a hosted service with a social profile, friends and recommendations. Maloja suits one person who wants to own and clean up their charts. Last.fm suits people who want Spotify scrobbling with no setup, phone apps and music discovery."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free to use; an optional paid Pro subscription adds extras such as editing scrobbles"
  - label: Hosting
    app: "On your own server, with your history in one database you can back up"
    vs: "Last.fm's own service only; there is no self-hosted edition"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary"
  - label: Charts and stats
    app: "Top artists, tracks and albums for any period, pulse charts and artist pages"
    vs: "Charts of your top artists, tracks and albums on your profile"
  - label: Social and discovery
    app: "None by design: no friends, profile, recommendations or radio"
    vs: "Public profile, friends, recommendations and artist pages"
  - label: Getting plays in
    app: "Any player or scrobbler that lets you set a ListenBrainz or Last.fm-compatible server"
    vs: "Built into many players; link Spotify once in settings and every device scrobbles"
  - label: Users
    app: "One person per Maloja, with one admin password"
    vs: "An account for each person"
  - label: Maintenance
    app: "Security fixes only while its author builds a successor"
    vs: "A run service, kept up by Last.fm"
chooseApp:
  - "You want your whole listening history on your own server, in a database you can back up and export."
  - "You want to fix, merge and clean up artist and track names yourself, with each artist on a \"feat.\" credit counted on its own."
  - "You want no ads and no subscription for your stats."
  - "You want charts from every player you use, including plays you add by hand for a record or a concert."
  - "You want to keep a Last.fm profile too: Maloja can pass each play on to it."
chooseVs:
  - "You listen mostly on Spotify: Last.fm scrobbles it from every device once you link the two accounts, while Maloja needs a separate scrobbler for Spotify."
  - "You want recommendations, friends and a public profile, which Maloja leaves out on purpose."
  - "You want official phone and desktop apps and nothing to install or look after."
  - "You want a service that is still being developed; Maloja now gets security fixes only."
  - "Several people in your home each want their own charts; Maloja serves one person."
moving: "Maloja can't read your history from Last.fm directly. First make an export file of your scrobbles with a third-party Last.fm exporter (Maloja reads the files from ghan's and benjaminbenben's exporters), then import it into Maloja; it also imports an official Spotify data export, a ListenBrainz export and a Rockbox log. Exporters read your history through Last.fm's API, and since 1 December 2026 Last.fm says API methods other than scrobbling need a Pro account, so an exporter may not work without Pro. After the import, sign in with Maloja's admin password, create an API key, and point each player or scrobbler at Maloja wherever it lets you set your own ListenBrainz or Last.fm-compatible server. Your Last.fm friends, loved tracks and recommendations do not carry over."
faq:
  - q: Is Maloja better than Last.fm?
    a: "Maloja is better than Last.fm for one person who wants to own their listening history, edit it freely and see charts with no ads. Last.fm is better for people who want Spotify scrobbling with no setup, phone apps, friends and recommendations, which Maloja does not have."
  - q: Is Maloja free?
    a: "Yes. Maloja is free, open-source software under the GPL-3.0 licence, with no paid edition, while Last.fm keeps some extras for its paid Pro subscription. To run Maloja you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my Last.fm scrobbles into Maloja?
    a: "Yes, through a file. Export your Last.fm scrobbles with a third-party exporter first, then import that file into Maloja, because Maloja does not read your history from Last.fm itself."
  - q: Can Maloja send my plays to Last.fm?
    a: "Yes. Maloja can pass every play on to Last.fm, so Maloja keeps the master copy and your Last.fm profile keeps updating. It needs a Last.fm API key; existing keys keep scrobbling, but since 1 December 2026 Last.fm requires a Pro account to create a new one."
  - q: Is Maloja still maintained?
    a: "Maloja gets security fixes only. Its author says it installs and works as it is while he builds a successor, maloja-rs, which had no release as of December 2026. Last.fm is a hosted service that its owner keeps running."
  - q: Can Maloja track my Spotify listening like Last.fm?
    a: "Not by itself. Last.fm scrobbles Spotify once you link the accounts, while Maloja needs a separate scrobbler to send it Spotify plays. Maloja can import an official Spotify data export of your past listening."
sources:
  - title: Last.fm
    url: https://www.last.fm
  - title: Last.fm Spotify scrobbling (Last.fm support)
    url: https://support.last.fm/t/spotify-scrobbling/189
  - title: More ways to scrobble (Last.fm support)
    url: https://support.last.fm/t/more-ways-to-scrobble/192
  - title: Changing your Last.fm username (Last.fm support)
    url: https://support.last.fm/t/can-i-change-my-last-fm-username/407
  - title: "API update: Pro will not be required to use scrobbling methods (Team Last.fm)"
    url: https://support.last.fm/t/api-update-pro-will-not-be-required-to-use-scrobbling-methods/121188
  - title: Maloja README
    url: https://github.com/krateng/maloja/blob/v3.2.12/README.md
  - title: Maloja settings
    url: https://github.com/krateng/maloja/blob/v3.2.12/settings.md
  - title: multi-scrobbler repository
    url: https://github.com/FoxxMD/multi-scrobbler
  - title: Maloja scrobbling API
    url: https://github.com/krateng/maloja/blob/v3.2.12/API.md
---

### Maloja and Last.fm pricing

Maloja has no price. It is GPL-3.0 open-source software with no paid edition, cloud plan or locked features, so your only cost is the server it runs on, and a small one is enough.

Last.fm is free to use and sells an optional Pro subscription. As of December 2026, Last.fm's support pages name Pro features such as editing your scrobbles in bulk and changing your username. This page leaves out the Pro price; check the current one on [Last.fm's Pro page](https://www.last.fm/pro).

Since 1 December 2026, Last.fm also requires Pro to create a new API key or to use its API for anything beyond sending scrobbles. Existing keys keep scrobbling, and a key you create keeps scrobbling after Pro ends.

### Who keeps your listening history

Last.fm stores your scrobbles on its own service; there is no edition you can run yourself. Maloja keeps every play in one database on your server. The admin area downloads a full backup or a plain export of all your scrobbles in one click, and your library is not synced with a public music database, so you can tag artists and titles your own way. The catalogue lists every self-hosted option on its [Last.fm alternatives](../../alternatives/lastfm/) page.

Maloja's charts are public: anyone with its web address can read them without signing in, and only the admin area needs the password. It serves one person, with no user accounts.

### Charts and statistics

Both turn plays into charts. Maloja shows your top artists, tracks and albums for today, this week, month, year or all time, pulse charts of plays per day, week, month or year, how an artist or track rose and fell in your charts, and a page for every artist. Each artist on a collaboration counts on their own, and you can link side projects to a main artist. You can drag your own picture onto any artist or album.

Last.fm shows charts on your profile and adds the social side: friends, recommendations and public artist pages.

### Getting your plays in

Last.fm is built into many players and services, and has a Windows scrobbler, Android and iPhone apps and the Web Scrobbler browser extension. Spotify needs only a one-time link in your Last.fm settings, then every device you play Spotify on scrobbles.

Maloja accepts plays over the ListenBrainz and Audioscrobbler (Last.fm-compatible) APIs, so it works with any player or scrobbler that lets you enter your own server address, such as [Navidrome](../../templates/navidrome/). It cannot link to Spotify itself, so Spotify plays need a separate scrobbler, such as [multi-scrobbler](../../templates/multi-scrobbler/), which watches Spotify, Plex, Jellyfin and other players and sends each play to Maloja. You can also add a play by hand on Maloja's web page, and Maloja can forward every play to Last.fm so you keep both.

### Is Maloja still maintained?

Maloja's author says it "is only receiving security updates" and that it installs and works as it is while he builds a successor, maloja-rs. Security releases still come out; version 3.2.12 shipped in December 2026. Expect no new features. Last.fm is a hosted service that its owner keeps running for you.
