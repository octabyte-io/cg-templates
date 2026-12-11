---
tagline: Self-hosted music server for Squeezebox, once Logitech Media Server.
category: music-audio
alternativeTo: [sonos, roon]
ease: some-setup
easeNote: Sign in with the password Cloudgate shows, upload music at the second, File Browser address, then press Rescan in Lyrion's Settings.
license: GPL-2.0-only
goodFor: Squeezebox owners and people building their own network music players who want one free server for their music and radio
features:
  - title: Your music library, organised
    text: Lyrion reads the tags in your music files and lets you browse by album, album artist, genre, year, playlist, compilation and classical work.
  - title: Upload music in the browser
    text: A second web address opens File Browser, where you drag in folders of music; press Rescan in Lyrion's Settings and the new albums appear.
  - title: Radio and music services through plugins
    text: Add internet radio and plugins for TIDAL, Qobuz, Deezer, SoundCloud, Mixcloud and Spotify, which needs a Spotify Premium account.
  - title: Made for Squeezebox and DIY players
    text: On a home network, Lyrion feeds Squeezebox players and software players such as Squeezelite and piCorePlayer, in one room or several rooms in sync.
  - title: A plugin page built in
    text: Turn on extras from Manage Plugins in Settings, such as the Material Skin interface or bridges to AirPlay, Chromecast and UPnP speakers.
  - title: Scrobble what you play
    text: Log your listening to Last.fm or ListenBrainz with the built-in scrobbling plugin.
switching:
  gain:
    - No subscription or licence fee; Lyrion is free, open-source software
    - Your own music files in the quality you chose, kept on your own server
    - Plugins for TIDAL, Qobuz, Deezer, internet radio and more
    - Works with Squeezebox hardware and low-cost DIY players such as a Raspberry Pi with piCorePlayer
  different:
    - "On Cloudgate only the web address is published: Squeezebox, Squeezelite and piCorePlayer players can't connect, and nothing on your home network finds the server"
    - Lyrion doesn't play music in the browser itself; it sends music to players
    - It doesn't control Sonos speakers or Sonos's own grouping
    - The built-in interface is plain, and many phone apps are made by other developers, some of them paid
faq:
  - q: Is Lyrion Music Server the same as Logitech Media Server?
    a: Yes. Lyrion Music Server is the new name of Logitech Media Server, which was earlier called SlimServer, SqueezeCenter and Squeezebox Server. Logitech is no longer involved; the LMS Community develops it, and version 8.5.0 removed every dependency on MySqueezebox.com.
  - q: Is Lyrion Music Server free?
    a: Yes. Lyrion Music Server is free, open-source software under the GPL-2.0 licence, with no paid edition or paid features. Some plugins need a paid account with the music service itself, such as Spotify Premium for the Spotty plugin. You pay only for your server.
  - q: Can my Squeezebox or piCorePlayer connect to Lyrion on Cloudgate?
    a: No. Squeezebox hardware, Squeezelite and piCorePlayer players connect on a separate player port that Cloudgate doesn't publish, and players find a server only on the same home network, so they can't reach this install. On Cloudgate you get the web interface, library browsing, settings, plugins and controller apps over the secure web address; to play to your own players, run Lyrion on a computer on your home network.
  - q: Is Lyrion Music Server a good alternative to Roon or Sonos?
    a: Partly. On your own network, Lyrion is a free, open-source home music server that plays your library, radio and services such as TIDAL and Qobuz to Squeezebox and DIY players in several rooms in sync, which is what many people use Roon or Sonos for. Its interface is plainer than Roon's, it doesn't control Sonos speakers, and on Cloudgate players can't connect at all.
  - q: How do I sign in to Lyrion Music Server the first time?
    a: "Open Lyrion's web address and your browser asks for a username and password: enter admin and the password Cloudgate shows for this app. The first-run setup wizard is already done, with the music folder set. You can change the password in Settings, Advanced, Security."
  - q: How do I add my music to Lyrion Music Server?
    a: "Open the second web address Cloudgate gives this app, which is File Browser, sign in as admin with the password Cloudgate shows, and drag in folders such as Artist/Album. Then open Lyrion's Settings and press Rescan on the Basic Settings tab; Lyrion doesn't spot new files on its own, but the bundled Rescan Music Library plugin can rescan every day."
  - q: How do I back up self-hosted Lyrion Music Server?
    a: "Back up Lyrion's config volume (lyrion-config), which holds its settings, library database and plugins, its music volume (lyrion-music), its playlists volume (lyrion-playlists) and File Browser's volume (filebrowser-data), and keep a copy of the LMS_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back. See [How backups work](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/default-web-interface.webp
    alt: "Lyrion Music Server's built-in Default web interface: a Home list on the left with My Music, Radio, My Apps, Favorites and Extras, the footer 6 albums with 26 songs by 6 artists, a player panel on the right with play and volume controls, and Help and Settings links at the bottom"
    caption: "Lyrion's built-in web interface, with your library on the left and the player panel on the right."
  - src: screenshots/settings.webp
    alt: "Lyrion Music Server's Basic Settings tab, with tabs for Player, My Music, Interface, Manage Plugins, Advanced and Information, showing the language, the media library name, the music folder /music with a Rescan button, and the playlists folder /playlist"
    caption: "Basic Settings, where you press Rescan after uploading music."
  - src: screenshots/library-home.webp
    alt: "The Material Skin plugin's home screen for Lyrion in a dark theme, with a New Music row of six album covers such as Afterglow by Velvet Static and Low Tide Songs by The Harbour Lights, an Explore row with My Music, Radio, Favorites and Apps, and No Player in the top bar"
    caption: "The optional Material Skin plugin, a modern interface you add from Manage Plugins; it isn't included."
  - src: screenshots/album.webp
    alt: "An album page in the Material Skin plugin for Low Tide Songs (2019) by The Harbour Lights, Folk, five tracks lasting 16:45, from Morning Ferry to Last Boat Home, with Append, Next and Play buttons"
    caption: "An album page in the optional Material Skin plugin."
---

Lyrion Music Server is free, open-source, self-hosted music server software, formerly Logitech Media Server, that streams your music collection, internet radio and services such as TIDAL and Qobuz to Squeezebox and other network players, much like Roon or Sonos do for a whole home. It builds a library of albums, artists, genres and playlists from your files' tags, and plugins add music services, scrobbling and a modern interface.

On a home network, a café with Squeezebox players in the dining room and on the terrace could play the same radio station in both rooms, in sync, from one server. Lyrion also works with low-cost players you build yourself, such as a Raspberry Pi running piCorePlayer, and with phone controller apps such as iPeng and Squeezer.

Cloudgate installs Lyrion on a server Cloudgate provides or one you connect and gives it a secure web address, so you can browse and manage the library, settings and plugins. Players connect on a port Cloudgate doesn't publish, so Squeezebox and piCorePlayer players can't play from this install, and Lyrion doesn't play music in the browser. If you want to listen in a browser or on your phone, [Navidrome](/templates/navidrome/) does that. A second address opens File Browser for uploading music; after an upload, press Rescan in Lyrion's Settings.
