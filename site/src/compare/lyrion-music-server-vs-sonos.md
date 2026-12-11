---
app: lyrion-music-server
vs: sonos
vsUrl: https://www.sonos.com/
title: "Lyrion vs Sonos: price, players and setup"
description: "Lyrion Music Server vs Sonos: free, open-source server software for players you build, against ready-made speakers. Compare cost, players and music services."
lede: "Lyrion Music Server or Sonos comes down to building or buying: Lyrion is free, open-source server software that plays your music to Squeezebox and DIY players you set up yourself, while Sonos sells ready-made speakers with its own app. Lyrion suits Squeezebox owners and tinkerers who want one free server for every room. Sonos suits people who want speakers that work out of the box."
checked: 2026-12
glance:
  - label: Price
    app: "Free software with no paid edition; you pay for the server and the players"
    vs: "No software fee; new US speakers from $179 (Roam 2) to $599 (Five) as of December 2026"
  - label: Hosting
    app: "Runs on your own computer, Raspberry Pi or NAS on your home network"
    vs: "Sonos speakers on your home network, set up and controlled with the Sonos app"
  - label: Source code
    app: "Open source, GPL-2.0"
    vs: "Proprietary"
  - label: Speakers and players
    app: "Squeezebox players, Squeezelite and piCorePlayer; AirPlay, Chromecast and UPnP through bridge plugins"
    vs: "Sonos speakers and soundbars; AirPlay 2 from Apple devices"
  - label: Multi-room
    app: "Plays to players in one room or several rooms in sync"
    vs: "Group Sonos products to play the same music in sync"
  - label: Music services
    app: "Internet radio, plus plugins for TIDAL, Qobuz, Deezer, SoundCloud and Spotify (Premium)"
    vs: "Built into the app, including Apple Music, Spotify, Amazon Music, Deezer and YouTube Music"
  - label: Your own music files
    app: "Built for large libraries; browse by album artist, genre, year and classical work"
    vs: "Plays a library shared from a computer or NAS, up to 65,000 tracks"
  - label: Phone apps
    app: "Material Skin in the browser, plus third-party apps such as iPeng and Squeezer, some paid"
    vs: "The Sonos app, with voice control through Sonos Voice Control or Alexa"
chooseApp:
  - "You already own Squeezebox players, or want to build low-cost players from a Raspberry Pi and speakers you choose."
  - "You want no new hardware lock-in: Lyrion is free, open-source software you can keep running for years."
  - "Your music library is large or classical: Lyrion browses by work and album artist and scales to hundreds of thousands of tracks, while a Sonos library stops at 65,000."
  - "You want plugins, scrobbling to Last.fm or ListenBrainz, and a JSON-RPC API for home automation."
chooseVs:
  - "You want speakers that work out of the box, with no server, players or plugins to set up."
  - "You want one polished app from the maker of the speakers, with music services built in and support from Sonos."
  - "You want voice control, soundbars for a TV, or portable speakers such as Roam 2 and Move 2."
  - "You use Apple devices and want AirPlay 2 straight to the speakers."
moving: "Nothing carries over from Sonos to Lyrion Music Server, and Lyrion doesn't control Sonos speakers or Sonos's grouping. Point Lyrion at the same music folder your Sonos system plays from, run a Rescan, and copy any .m3u playlists into Lyrion's playlist folder. Sign in to TIDAL, Qobuz, Deezer or Spotify again through Lyrion's plugins. For each room, add a player: a Squeezebox, or a Raspberry Pi running piCorePlayer connected to your speakers. Run Lyrion at home for this: on Cloudgate only its web address is published, so players can't connect."
faq:
  - q: Is Lyrion Music Server better than Sonos?
    a: "Lyrion Music Server is better than Sonos for people who own Squeezebox players or want to build their own players, because the software is free and handles libraries far past Sonos's 65,000-track limit. Sonos is better for people who want ready-made speakers, one polished app and no setup."
  - q: Is Lyrion Music Server free?
    a: "Yes. Lyrion Music Server is free, open-source software under the GPL-2.0 licence, with no paid edition. Some plugins need a paid account with the service, such as Spotify Premium. To run it you need Cloudgate and a server, which hosted Cloudgate can provide, though Squeezebox and piCorePlayer players can't connect to it there."
  - q: Can Lyrion Music Server control Sonos speakers?
    a: "No. Lyrion Music Server doesn't control Sonos speakers or Sonos's own room grouping. It plays to Squeezebox and DIY players such as piCorePlayer, and to AirPlay, Chromecast and UPnP speakers through bridge plugins."
  - q: Can I move my Sonos music library to Lyrion Music Server?
    a: "Yes, because both read the same music files. Point Lyrion Music Server at the folder your Sonos system plays from and run a Rescan. Sonos favourites, groups and service sign-ins don't carry over."
  - q: Does Lyrion Music Server on Cloudgate play to my speakers?
    a: "No. On Cloudgate only Lyrion Music Server's web address is published, and Squeezebox, Squeezelite and piCorePlayer players connect on a separate port on the home network, so they can't reach it. Lyrion doesn't play music in the browser either. To play in your rooms, run Lyrion on a computer at home."
sources:
  - title: Sonos speakers (US store)
    url: https://www.sonos.com/en-us/shop/speakers
  - title: Sonos S2 guide
    url: https://www.sonos.com/en-us/guides/s2
  - title: Sonos music library limit
    url: https://support.sonos.com/en-us/article/missing-tracks-or-albums-in-sonos-music-library
  - title: Add your music library to Sonos
    url: https://support.sonos.com/en-us/article/add-your-music-library-to-sonos
  - title: Lyrion Music Server
    url: https://lyrion.org/
  - title: Lyrion players and controllers
    url: https://lyrion.org/players-and-controllers/
  - title: Lyrion plugin directory
    url: https://lyrion.org/plugins/directory/
  - title: Lyrion licence (License.txt)
    url: https://github.com/LMS-Community/slimserver/blob/9.1.1/License.txt
---

### What each one is

Sonos is a hardware company. You buy its speakers and soundbars, set them up with the Sonos app, and play music services, radio and your own music files in one room or across the house.

Lyrion Music Server, formerly Logitech Media Server, is only software. It runs on a computer, a Raspberry Pi or a NAS on your home network and sends music to players. The players are Squeezebox hardware, which Logitech stopped making in 2012, or software players such as Squeezelite and piCorePlayer, often on a Raspberry Pi wired to speakers you already own. The LMS Community develops it; Logitech is no longer involved.

### Pricing

As of December 2026, Sonos charges nothing for its software, and you pay for the speakers. On its US store, new speakers run from $179 for Roam 2 to $599 for Five, with Era 300 at $399 on sale and Move 2 at $499. You need a Sonos product in every room you want to play in.

Lyrion Music Server costs nothing, with no paid edition and no paid features. You pay for the machine it runs on and for a player in each room. Some plugins need a paid account with the music service itself, such as Spotify Premium for the Spotty plugin.

### Players and speakers

Sonos plays only to Sonos products, plus AirPlay 2 from Apple devices. Grouping rooms is built into the app.

Lyrion plays to any player that speaks its protocol, in one room or several rooms in sync. Bridge plugins add AirPlay, Chromecast and UPnP speakers. Lyrion doesn't control Sonos speakers or Sonos's own grouping, so it is a way to build a whole-home system, not a new app for an existing Sonos one.

### Music services and your own files

Sonos has a long list of services built in, such as Apple Music, Spotify, Amazon Music, Deezer and YouTube Music. It can also play a music library shared from a computer or NAS, but a Sonos library has a 65,000-track limit, and metadata-heavy files such as classical music can hit it sooner.

Lyrion is built around your own files. It reads their tags and lets you browse by album artist, genre, year, playlist and classical work, and its developers say it scales to libraries of hundreds of thousands of tracks. Internet radio is included, and plugins add TIDAL, Qobuz, Deezer, SoundCloud, Mixcloud and Spotify.

### Apps and everyday use

Sonos has one app for setup, grouping and playback, plus Sonos Voice Control, Amazon Alexa and Google Assistant on supported speakers.

Lyrion's built-in web interface is plain. Material Skin, a modern web interface you add from Manage Plugins, works well on a phone. Phone apps such as iPeng, Squeezer and Orange Squeeze come from other developers, and some are paid.

### Running Lyrion on Cloudgate

[Lyrion Music Server](../../templates/lyrion-music-server/) on Cloudgate gives you a secure web address for the library, settings and plugins, and a File Browser address for uploading music. Players connect on a port Cloudgate doesn't publish, so they can't play from this install, and Lyrion doesn't play music in the browser. For whole-home audio, run Lyrion on your home network. To listen in a browser or on your phone, [Navidrome](../../templates/navidrome/) does that.
