---
apps:
  lyrion-music-server:
    fit: "On your home network, a free server for multi-room music you build yourself: it plays your music files, internet radio and plugins for TIDAL, Qobuz, Deezer and Spotify to Squeezebox players and DIY players, such as a Raspberry Pi with piCorePlayer, in several rooms in sync, and bridge plugins add AirPlay, Chromecast and UPnP speakers. It is software, not speakers, it doesn't control Sonos speakers or Sonos's own grouping, and on Cloudgate only its web address is published, so players can't connect."
    import: no
moving: |
  Nothing carries over from Sonos: Lyrion plays your own music files and the services you add as plugins. Run it on a computer on your home network, because players find and reach the server only there; on Cloudgate only the web interface is published. Upload your music, press Rescan in Lyrion's Settings, and add plugins for TIDAL, Qobuz, Deezer or Spotify, which needs Spotify Premium. For each room, set up a player: a Squeezebox, or a Raspberry Pi running piCorePlayer connected to your speakers. Material Skin, a modern web interface Lyrion selects at setup, works as the remote on your phone.
faq:
  - q: "Can Lyrion Music Server control my Sonos speakers?"
    a: "No. Lyrion doesn't control Sonos speakers or Sonos's own grouping. It plays to Squeezebox and DIY players, and to AirPlay, Chromecast and UPnP speakers through bridge plugins."
  - q: "What hardware do I need for multi-room music with Lyrion Music Server?"
    a: "A player in each room, such as a Squeezebox or a Raspberry Pi with piCorePlayer connected to speakers, and a computer on your home network to run Lyrion. Lyrion plays to them in one room or several rooms in sync."
  - q: "Can I use Spotify with Lyrion Music Server?"
    a: "Yes, with a Spotify Premium account and the Spotty plugin. Lyrion also has plugins for TIDAL, Qobuz, Deezer, SoundCloud and internet radio."
  - q: "Does Lyrion Music Server on Cloudgate play to my speakers?"
    a: "No. On Cloudgate only Lyrion's web address is published, and players connect on a separate port and find a server only on the same home network, so they can't reach it. To play in your rooms, run Lyrion on a computer at home."
---

Sonos sells wireless speakers and soundbars with its own app, which plays music services, radio and your music library in one room or across the house, with rooms grouped to play in sync.

People look for an alternative when they would rather build multi-room audio from parts they choose, keep using older or DIY hardware, or not depend on one company's app. Lyrion Music Server, which used to be Logitech Media Server, is the free, open-source server behind that kind of setup: it plays your music, radio and streaming services to Squeezebox players and low-cost DIY players, such as a Raspberry Pi with piCorePlayer, in sync across rooms. The trade-off is that you choose and set up the players and speakers yourself, Lyrion doesn't control Sonos speakers, and the server has to run on your home network; on Cloudgate players can't connect to it.
