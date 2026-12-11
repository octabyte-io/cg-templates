---
app: lidify
vs: aurral
vsName: Aurral
vsUrl: https://aurral.org
title: "Lidify vs Aurral: Lidarr add-on or music app"
description: "Lidify vs Aurral: both are free and MIT licensed. Lidify suggests new artists for your Lidarr; Aurral is a whole music app with its own library and player."
lede: "Lidify or Aurral comes down to whether you keep Lidarr: Lidify is a small add-on that suggests artists similar to your Lidarr library and adds them to Lidarr in one click, while Aurral 3 is a whole music app that finds, downloads and plays music without Lidarr. Lidify suits Lidarr users who want a simple discovery page. Aurral suits people who want one app for discovery, downloads, playlists and listening, for a household."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid features; you pay only for the server"
    vs: "Free, with every feature; optional Aurral Connect remote address at $5 a month or $50 a year"
  - label: Hosting
    app: "On your own server, next to a Lidarr you already run"
    vs: "On your own server as one Docker container, or the nightly Aurral Desktop app for macOS, Windows or Linux"
  - label: Source code
    app: "Open source, MIT"
    vs: "Open source, MIT"
  - label: What it does
    app: "Suggests artists similar to the ones you pick and sends them to Lidarr"
    vs: "Discovery, downloads, library management, tagging, playlists, Flows and a built-in player"
  - label: Lidarr
    app: "Required; Lidarr fetches the albums with its own indexers and download client"
    vs: "Optional since Aurral 3; a Lidarr plugin can take album requests"
  - label: Where suggestions come from
    app: "Similar artists from ListenBrainz, or Last.fm with your own API key"
    vs: "Your library, listening history and similar-artist data from ListenBrainz and Deezer"
  - label: Users and sign-in
    app: "No accounts or login of its own; Cloudgate puts a password in front of it"
    vs: "Local accounts for several users, with optional aurral.org sign-in"
  - label: Playback and mobile
    app: "None; play the music with a server such as Navidrome"
    vs: "Built-in player, a Subsonic API and the Aurral Pocket app for iPhone and Android"
chooseApp:
  - "You already run Lidarr and want to keep it in charge of your music, downloads and quality profiles."
  - "You want only a discovery page: pick artists you own, see similar ones, add the good ones in one click."
  - "You want a small app with almost nothing to set up beyond your Lidarr address and API key."
  - "You already have a music server, such as Navidrome, for listening."
chooseVs:
  - "You don't run Lidarr and want one app that finds, downloads, tags and plays your music."
  - "You want suggestions that learn from what you play, with a reason shown for every pick."
  - "You want scheduled discovery playlists (Flows), daily mixes and playlist imports from Spotify, YouTube Music, Last.fm or ListenBrainz."
  - "Several people share the server and each wants their own account, history and recommendations."
  - "You want a built-in player, Subsonic apps or a phone app, rather than a separate music server."
moving: "There is little to move, because Lidify keeps no music or history of its own: it reads your artists from Lidarr and sends new ones back to Lidarr. If you used Aurral with Lidarr, your music is already in Lidarr's folders, so point Lidify at the same Lidarr with its address and API key, load your artists and start a search. Aurral's playlists, Flows, listening history, friends and its own Library folder do not carry over to Lidify, and Lidify has no player, so pair it with a music server such as Navidrome. You can also keep both: Aurral can read Lidarr's folders without changing them, and each Aurral Flow can publish a list that Lidarr reads as a Custom List."
faq:
  - q: Is Lidify better than Aurral?
    a: "Lidify is better than Aurral for Lidarr users who only want artist suggestions added to Lidarr in one click, with nothing else to run. Aurral is better than Lidify for people who want one app that also downloads, organises and plays music for several users, with or without Lidarr."
  - q: Is Lidify free?
    a: "Yes. Lidify is free and open source under the MIT licence, with no paid features, and ListenBrainz, which it uses for suggestions, is free too. Aurral is also free and MIT licensed. To run Lidify you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Aurral still need Lidarr?
    a: "No. Since Aurral 3.0, Lidarr is optional in Aurral: it manages its own library and talks to download sources directly, and a Lidarr plugin can hand album requests to an existing Lidarr. Lidify, by contrast, always needs a Lidarr server."
  - q: Does Lidify play music like Aurral?
    a: "No. Lidify only suggests artists and adds them to Lidarr; it has no player and stores no music. Aurral has a built-in player with synced lyrics and a Subsonic API, while Lidify users play their music through a server such as Navidrome."
  - q: Can I use Lidify and Aurral together?
    a: "Yes, through Lidarr. Lidify adds artists to Lidarr, and Aurral can play Lidarr's folders as read-only folders and send album requests to Lidarr with its Lidarr plugin. Most people pick one, since both suggest new artists."
sources:
  - title: Aurral README
    url: https://github.com/lklynet/aurral
  - title: Aurral FAQ
    url: https://docs.aurral.org/faq/
  - title: Aurral Lidarr integration
    url: https://docs.aurral.org/integrations/lidarr/
  - title: Aurral Discover
    url: https://docs.aurral.org/using/discover/
  - title: Aurral Docker setup
    url: https://docs.aurral.org/getting-started/docker/
  - title: Aurral product scope
    url: https://docs.aurral.org/scope/
  - title: Lidify README
    url: https://github.com/TheWicklowWolf/Lidify/blob/v0.2.13/README.md
  - title: Lidify issue on the Spotify API
    url: https://github.com/TheWicklowWolf/Lidify/issues/24
---

### What Lidify and Aurral are for

Lidify and Aurral both help you find new artists for a music collection you own, but they are different sizes of tool.

Lidify is a companion to Lidarr, the self-hosted music collection manager. It loads the artists in your Lidarr library, you tick the ones to base suggestions on, and it shows similar artists as cards with a picture, genres and listener numbers. One click sends an artist to Lidarr, which follows them and can search for their albums. Lidify does not download, store or play anything itself.

Aurral 3 is a whole music app. Its own docs describe the goal as replacing Spotify with music you own: it finds new music, downloads and checks the files, tags them, manages a library, builds playlists and plays them. Lidarr is optional.

### Lidify and Aurral pricing

As of December 2026, both apps are free and open source under the MIT licence.

- **Lidify**: no paid features. Suggestions come from ListenBrainz, which is free, or from Last.fm with a free API account.
- **Aurral**: every feature is free. Aurral Connect is an optional paid add-on that gives your server an address such as home.aurral.dev, so it works away from home with no router setup. It costs $5 a month or $50 a year after a 14-day free trial, and covers everyone on the server. Your own domain or Tailscale does the same job for free.

Your other cost is the server. Lidify is a small Python app, but it needs a Lidarr server, and Lidarr needs its own indexers and download client to fetch albums.

### How each one suggests new artists

Lidify starts from the artists you pick in Lidarr and asks ListenBrainz (or Last.fm) for similar artists. A preview button shows a short Wikipedia biography. Spotify no longer works with Lidify since changes to Spotify's API in November 2024.

Aurral picks seed artists for each user from favourites, listening history (from Aurral, ListenBrainz, Koito or a Spotify import) and a sample of the library, then ranks similar artists from ListenBrainz data and Deezer. Each pick names the artists it came from, such as "like Slowdive", and you can ask for more or less like it. Discover also shows trending artists, new releases and, with Ticketmaster set up, nearby concerts.

### Lidarr, downloads and your files

With Lidify, Lidarr stays in charge of everything: quality profiles, metadata profiles, the root folder and whether to search for missing albums are Lidarr settings you choose in Lidify.

Aurral 3 manages its own library and downloads from slskd, Usenet, qBittorrent, Tidarr, deemix or plugins, with yt-dlp as a fallback. Its docs say most new users are better off without Lidarr. If you keep Lidarr, Aurral can play its folders read-only without changing a file, and the official Lidarr plugin hands full album requests to Lidarr. Aurral's docs also say it is not built for Lidarr power users who want to control every release profile.

### Users, sign-in and listening

Lidify has no accounts or login, so anyone who reaches it can change its settings, including your Lidarr API key. Cloudgate puts a password in front of it.

Aurral has local accounts for several users, an optional aurral.org account for friends and sign-in, a built-in player with synced lyrics and radio, a Subsonic API, and the Aurral Pocket phone app. Lidify users play their music in a separate server such as [Navidrome](../../templates/navidrome/).
