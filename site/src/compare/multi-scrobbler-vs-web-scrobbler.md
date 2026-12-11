---
app: multi-scrobbler
vs: web-scrobbler
vsName: Web Scrobbler
vsUrl: https://web-scrobbler.com
title: "multi-scrobbler vs Web Scrobbler: which to use"
description: "multi-scrobbler vs Web Scrobbler: both are free scrobblers. multi-scrobbler runs on a server for every player; Web Scrobbler scrobbles your browser tabs."
lede: "multi-scrobbler and Web Scrobbler are both free, open-source scrobblers, and where you listen decides between them: multi-scrobbler runs on a server and records plays from Spotify, Plex, Jellyfin and other services on any device, while Web Scrobbler is a browser extension that records only music played in your browser. multi-scrobbler suits people who listen in many places or scrobble for a family. Web Scrobbler suits people who listen on music sites and want nothing to host."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition"
  - label: Where it runs
    app: "On your own server, all day, with a web dashboard you open from any device"
    vs: "In your browser: Chrome, Firefox, Edge and Safari, and Opera through the Chrome Web Store"
  - label: Source code
    app: "Open source, MIT"
    vs: "Open source, MIT"
  - label: Plays it catches
    app: "Spotify, Plex, Jellyfin, YouTube Music, Navidrome, Kodi, Sonos and more, on any device that plays to them"
    vs: "Music playing in a browser tab on hundreds of supported sites, such as the Spotify, YouTube and Bandcamp websites"
  - label: Where plays go
    app: "Last.fm, ListenBrainz, Libre.fm, Maloja, Koito, Rocksky and teal.fm, plus Now Playing on Discord"
    vs: "Last.fm, Libre.fm, ListenBrainz, Maloja and Pleroma, plus your own webhooks"
  - label: Fixing track details
    app: "Search patterns, MusicBrainz matching, and editing a play to send it again"
    vs: "Edit a track, regex and bulk edits, and block artists, tracks or channels"
  - label: Several people
    app: "Sources for each person, each sent to their own accounts"
    vs: "One browser profile's accounts"
  - label: Setup
    app: "API keys or a developer app for each service; Spotify's must belong to a Premium account"
    vs: "Install the extension and connect your accounts"
chooseApp:
  - "You listen in apps, not only in a browser: multi-scrobbler reads Spotify, Plex, Jellyfin and other services directly, so plays from your phone, car or TV count too."
  - "You scrobble for a family: each person's sources can go to their own accounts, with nothing to install on their devices."
  - "You want your own copy of every play on your server, with a timeline of what was sent and a queue that retries failed scrobbles."
  - "You use self-hosted players such as Navidrome, Jellyfin or Kodi, or want plays sent to Koito, Rocksky or teal.fm."
  - "You want to import past plays from a Last.fm, ListenBrainz or Koito export and send them on to another service."
chooseVs:
  - "You listen mostly on music websites and want a scrobbler that works in minutes with nothing to host."
  - "You have no Spotify Premium account: Web Scrobbler reads the Spotify web player, while multi-scrobbler needs a Spotify developer app owned by a Premium account."
  - "It covers hundreds of music websites, including small ones that multi-scrobbler has no source for."
  - "You want to love tracks, fix a title or block a channel right from your browser as you listen."
moving: "You don't have to give up Web Scrobbler: multi-scrobbler can take its plays. Add a Web Scrobbler source to multi-scrobbler's settings, then in the extension's settings, under Accounts, choose Add Webhook, enter your multi-scrobbler address followed by /api/webscrobbler and reload the extension. On Firefox the address must be a domain name, which Cloudgate gives every app. Then connect your other services, such as Spotify, Plex or Jellyfin, in multi-scrobbler and remove Last.fm or ListenBrainz from the extension, so each play is sent once, from multi-scrobbler. Your existing scrobbles stay on your Last.fm or ListenBrainz profile; Web Scrobbler's track edits and blocked artists do not carry over."
faq:
  - q: Is multi-scrobbler better than Web Scrobbler?
    a: "multi-scrobbler is better than Web Scrobbler for people who listen in apps, on phones or on media servers, because it reads services such as Spotify, Plex and Jellyfin directly from a server. Web Scrobbler is better for people who listen on music websites and want a free browser extension with nothing to host."
  - q: Is multi-scrobbler free?
    a: "Yes. multi-scrobbler is free and open source under the MIT licence, with no paid edition, just like Web Scrobbler. To run multi-scrobbler you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I use multi-scrobbler and Web Scrobbler together?
    a: "Yes. Web Scrobbler can send its plays to multi-scrobbler through a webhook, so multi-scrobbler collects your browser plays alongside Spotify, Plex and other sources and sends them on to Last.fm, ListenBrainz or Maloja."
  - q: Does Web Scrobbler scrobble the Spotify app on my phone?
    a: "No. Web Scrobbler is a browser extension and reads the Spotify web player in a browser tab, not the Spotify app on a phone or computer. multi-scrobbler reads Spotify's own record of what you play, so it counts every device, but it needs a Spotify developer app owned by a Premium account."
  - q: Can multi-scrobbler scrobble for my whole family?
    a: "Yes. multi-scrobbler can be set up with sources for several people and send each person's plays to their own Last.fm, ListenBrainz or Maloja account, with nothing to install on their devices. Web Scrobbler scrobbles the accounts connected in one browser."
sources:
  - title: Web Scrobbler README
    url: https://github.com/web-scrobbler/web-scrobbler/blob/master/README.md
  - title: Web Scrobbler supported websites (connectors)
    url: https://github.com/web-scrobbler/web-scrobbler/blob/master/src/core/connectors.ts
  - title: Web Scrobbler licence
    url: https://github.com/web-scrobbler/web-scrobbler/blob/master/LICENSE.md
  - title: multi-scrobbler README
    url: https://github.com/FoxxMD/multi-scrobbler/blob/0.21.7/README.md
  - title: multi-scrobbler Web Scrobbler source
    url: https://docs.multi-scrobbler.app/configuration/sources/webscrobbler
  - title: multi-scrobbler Spotify source
    url: https://docs.multi-scrobbler.app/configuration/sources/spotify
---

### How multi-scrobbler and Web Scrobbler work

Web Scrobbler is a browser extension. It watches the music website open in a tab, works out the artist and title, and sends the play to the services you connected. It only sees what plays in that browser, so music on your phone, a smart speaker or a desktop app is not counted.

multi-scrobbler runs all day on a server. It asks each service you connect what you are playing, or receives plays that players send it, and passes each play on to your scrobble services. Because it talks to Spotify, Plex, Jellyfin and the rest directly, it counts plays from any device that uses them, with no app on the device. It has to stay running to catch plays, which is what the server is for.

### Where your plays come from

Web Scrobbler supports hundreds of music websites, from the Spotify, YouTube, YouTube Music, Deezer, SoundCloud and Bandcamp sites to web players for Plex and [Navidrome](../../templates/navidrome/).

multi-scrobbler's sources are services and players: Spotify, Plex, Jellyfin, YouTube Music, Navidrome and other Subsonic servers, Kodi, Sonos, VLC, Chromecast, Apple Music, Deezer, MPD and more. It can also read your Last.fm or ListenBrainz profile as a source, and it accepts plays from Web Scrobbler itself.

### Where your plays go and how they are fixed

Both send plays to Last.fm, Libre.fm, ListenBrainz and a self-hosted [Maloja](../../templates/maloja/). Web Scrobbler adds Pleroma and webhooks; multi-scrobbler adds Koito, Rocksky, teal.fm and Now Playing on Discord, and can send different people's sources to different accounts.

Web Scrobbler lets you edit a track as it plays, set regex and bulk edits, block artists, tracks or channels, and love a track. multi-scrobbler fixes details with search patterns and MusicBrainz matching, shows each play's timeline on its dashboard, skips duplicates and keeps failed scrobbles in a queue that retries by itself.

### multi-scrobbler and Web Scrobbler pricing

As of December 2026, both cost nothing. multi-scrobbler and Web Scrobbler are MIT-licensed with no paid edition; multi-scrobbler's only cost is the small server it runs on.

Two costs can come from the services around them. Since March 9, 2026, a Spotify developer app, which multi-scrobbler needs to read Spotify, works only if a Spotify Premium account owns it. And since 1 December 2026, Last.fm lets only Pro accounts read listening history through its API; free accounts can still send scrobbles from either tool.

### Setup and upkeep

Web Scrobbler installs from your browser's add-on store, then asks you to connect your accounts. multi-scrobbler takes more work: you create an API key or developer app for each service you use, enter them when you deploy, then sign in to its dashboard and press (Re)authenticate for Spotify or Last.fm. After that it runs on its own, and its dashboard works on phones.
