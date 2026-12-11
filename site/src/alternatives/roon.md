---
apps:
  lyrion-music-server:
    fit: "On your home network, a free home music server like Roon: it organises your music files by album, artist, genre, year and classical work, adds internet radio and plugins for TIDAL, Qobuz and Deezer, and plays to Squeezebox and DIY players such as piCorePlayer, in one room or several rooms in sync, with plugins that bridge to AirPlay, Chromecast and UPnP speakers. Its interface is plainer than Roon's, many phone apps are made by other developers, and it doesn't play music in the browser itself. On Cloudgate only its web address is published, so players can't connect and it can't play to your rooms."
    import: no
moving: |
  There is nothing to export from Roon: Lyrion reads the same music files, so point it at a copy of your library. To play music in your rooms, run Lyrion on a computer on your home network, next to your players; on Cloudgate only the web interface is published, so Squeezebox, Squeezelite and piCorePlayer players can't connect. Upload your music folders, press Rescan in Lyrion's Settings, then add the TIDAL or Qobuz plugin from Manage Plugins if you stream from them. For each room, use a Squeezebox or a computer such as a Raspberry Pi running piCorePlayer or Squeezelite, or add the AirPlay, Chromecast or UPnP bridge plugin for speakers you already own. Material Skin, a modern web interface, works on phones and tablets as the remote.
faq:
  - q: "Can Lyrion Music Server play to several rooms in sync like Roon?"
    a: "Yes, on your home network. Lyrion plays to Squeezebox players and software players such as Squeezelite and piCorePlayer, in one room or several rooms in sync. Players can't connect to it on Cloudgate, where only the web address is published."
  - q: "Does Lyrion Music Server work with TIDAL and Qobuz?"
    a: "Yes, through plugins. Lyrion has plugins for TIDAL, Qobuz, Deezer, SoundCloud and internet radio, each of which needs an account with that service."
  - q: "What do I play music on with Lyrion Music Server?"
    a: "On Squeezebox players or DIY players such as a Raspberry Pi with piCorePlayer, or on AirPlay, Chromecast and UPnP speakers through bridge plugins. Lyrion doesn't play music in the browser itself; it sends music to players."
  - q: "Does Lyrion Music Server show album information like Roon?"
    a: "Partly. Lyrion reads the tags in your files and lets you browse by album artist, genre, year, compilation and classical work, with artist portraits, but its interface is plainer than Roon's and it has less music discovery."
---

Roon is a paid home music system: server software that organises your music library and streaming services with rich album and artist information, and plays them to network players and speakers around the home, in several rooms at once.

People look for an alternative when they don't want another subscription for playing music they already own. Lyrion Music Server, which used to be Logitech Media Server, does the server's job for free: it plays your library, internet radio and TIDAL or Qobuz to Squeezebox and DIY players in sync across rooms. The trade-offs are a plainer interface, less discovery, and a server that has to sit on your home network to reach your players; on Cloudgate players can't connect to it.
