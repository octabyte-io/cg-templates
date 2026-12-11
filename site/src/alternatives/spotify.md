---
apps:
  navidrome:
    fit: "Streams the music files you own, MP3, FLAC and more, to any browser and to many Subsonic-compatible apps for iPhone, Android, desktop and car, with an account for each person. It has no catalogue, radio or editorial playlists, so it only replaces Spotify if you already have your music as files."
    import: no
  koel:
    fit: "A richer web player for the music files you own: playlists, smart playlists, podcasts, internet radio, an equalizer and offline listening in the browser, and you upload songs straight in the app. Subsonic-compatible apps connect too, and the official phone app is paid. It has no catalogue or recommendations, and in the free edition everyone shares one library."
    import: no
  black-candy:
    fit: "The simplest server here, with its own free official apps for iPhone and Android: it streams the music files you own, MP3, FLAC and more, to the browser and those apps, with playlists, favourites and an account for each person. It has no catalogue or recommendations, and no Subsonic support, scrobbling or smart playlists."
    import: no
  swing-music:
    fit: "A modern web player for the music files you own, with folder browsing, collections, listening stats, synced lyrics from .lrc files and Last.fm scrobbling, plus a free official Android app that pairs by QR code. It has no catalogue, no Subsonic support and no iPhone app, and its mixes, recommendations, share links and transcoding need a paid licence."
    import: no
  mstream:
    fit: "A light server for the music files you own, with its own free, open-source phone apps for iPhone and Android that connect by scanning a QR code, plus a web player with an Auto DJ, a folder browser, lyrics and playlists you can share by link. It has no catalogue or recommendations, and Subsonic apps no longer connect to it, so you listen through mStream's own apps or the browser."
    import: no
  ampache:
    fit: "The broadest of these servers: a web player with smart playlists, podcasts and internet radio, uploads in the browser, shared links, and votes on what plays next, and it can also hold videos. Many kinds of apps connect at once, including Subsonic, Ampache and DAAP apps. It is heavier, with an older-looking web page, and like the others it has no catalogue, so you bring the music."
    import: no
  gonic:
    fit: "The lightest server here: it streams the music files you own to Subsonic-compatible apps on phones, desktops and the web, with folder browsing for libraries organised in folders, podcasts, internet radio and an account for each person. It has no player of its own, only an admin page, so everyone listens through a Subsonic app, and like the others it has no catalogue or recommendations."
    import: no
  feishin:
    fit: "A Spotify-style player for the music server you run: it connects to Navidrome, Jellyfin or another Subsonic-compatible server and gives you home, album and artist pages, a queue, synced lyrics, smart playlists with Navidrome, ratings and scrobbling, in the browser and as a desktop app. It stores no music, so you install it alongside a server, and it has no phone app or catalogue."
    import: no
  lightweight-music-server:
    fit: "A light server for well-tagged music collections: browse by genre, mood, release type and artist roles such as composer or conductor, get suggestions of similar artists and albums from your own library, and let radio mode keep the queue going. It streams to any browser and to Subsonic-compatible apps, and logs plays to ListenBrainz or Last.fm. It has no catalogue, no phone app of its own and a plainer interface, and one main developer."
    import: no
  audiomuse-ai:
    fit: "Adds Spotify-style discovery to a music server you already run, such as Navidrome, Jellyfin, Emby, Plex or Lyrion: it analyses how every song sounds and makes playlists of similar songs, a playlist from one favourite track, a path between two songs, a map of your collection and search by mood. Playlists appear in your music server's apps. It stores and plays no music and has no catalogue, so it only finds songs you own, and the first analysis can take hours to days."
    import: no
  polaris:
    fit: "A fast server built for very large collections of your own music files, 100,000 songs and more, with a clean web player that browses by album, artist, genre or folder, a waveform seek bar and a free official Android app. It has no Subsonic support, so Subsonic apps don't connect, no official iPhone app, and no scrobbling, smart playlists or lyrics; like the others it has no catalogue, so you bring the music."
    import: no
  meelo:
    fit: "A music server for collectors: several editions of one album kept together, song versions, B-sides and rare tracks, live recordings sorted apart, and music videos shown next to the songs, with synced lyrics and scrobbling to ListenBrainz or Last.fm. It streams to the browser and its own Android and iPhone apps, but the Android app comes from its releases page and the iPhone app is a TestFlight beta. It has no catalogue and no Subsonic support, and it runs several services, so it is heavier than Navidrome."
    import: no
moving: |
  Navidrome, Koel, Black Candy, mStream and Ampache play music files, so start with the ones you have: ripped CDs, downloads you bought, or a family collection. For Navidrome, upload them through the File Browser address Cloudgate sets up, in folders such as Artist/Album, and Navidrome adds them by itself; in Koel, drag files or whole folders onto its Upload screen. Spotify playlists can't be exported as files, so rebuild your favourites by hand; Navidrome can also import .m3u playlists exported from iTunes or Apple Music. For Black Candy, upload the files at the File Browser address Cloudgate sets up, then press Sync in Black Candy's Settings so it adds them. Then install a Subsonic-compatible app on each phone and sign in with your Navidrome username and password, or with your email and Koel's Subsonic key; for Black Candy, install its free app for iPhone or Android and sign in with your server's address. In mStream, sign in as admin, upload files or whole folders in its File Explorer, and scan its Quick Connect QR code with the mStream app on each phone. In Ampache, add songs on its Upload page, and import playlist files such as .m3u from its Playlist menu once their songs are in the library.

  For Swing Music, upload your files at the File Browser address Cloudgate sets up, then run a scan from Swing Music's settings so it adds them. On Android, install its app and pair it by scanning the QR code in Swing Music's settings; on an iPhone, use the web player in the browser.

  For gonic, upload your music at its second, File Browser address, keeping one album per folder such as Artist/Album, and gonic adds new files by itself. Rebuild your playlists in your Subsonic app, then sign in from each phone or computer with gonic's address, your username and password.

  Feishin is a player rather than a server: set up Navidrome or Jellyfin with your music first, then open Feishin, add that server's address and sign in with your account there.

  For LMS, upload your files through the File Browser address Cloudgate sets up, add the music folder as a library and run the first scan; it reads .m3u playlist files you put in the music folder. Sign in from a Subsonic-compatible app with an API key you create in LMS's settings.

  AudioMuse-AI is an add-on rather than a server: set up Navidrome or another supported music server with your files first, then connect AudioMuse-AI to it in its setup wizard and run the first analysis, which can take hours to days for a large library. Its playlists are saved to your music server, so you play them in the apps you already use.

  For Polaris, create your account on its first visit, then upload your music through the File Browser address Cloudgate sets up; Polaris scans new files by itself. Rebuild your playlists in its web player, and on Android install the free Polaris app and sign in with your server's address.

  For Meelo, create your account on its first visit; the first one becomes the admin. Upload your music through the File Browser address Cloudgate sets up, then in Meelo open Settings, Libraries, create a library for that folder and press Scan. Meelo reads the tags inside your files, so tidy them first. Rebuild your playlists by hand, and on phones install Meelo's Android app from its releases page or its iPhone app through TestFlight.
faq:
  - q: "Which self-hosted music server should I choose?"
    a: "Choose Navidrome for a light server that is free in every feature and works with many Subsonic-compatible apps. Choose Koel if you want a richer web player with podcasts, radio and uploads in the browser; its official phone app and extras such as separate libraries for each person are paid. Choose Black Candy for a simple server with its own free iPhone and Android apps, if you don't need Subsonic apps or scrobbling. Choose Swing Music for a modern web player with folder view, collections and listening stats, and a free Android app; it has no Subsonic support or iPhone app, and its mixes and recommendations are paid. Choose mStream for a light server with its own free iPhone and Android apps that connect by QR code. Choose Ampache if many kinds of apps need to connect at once, or you want podcasts, internet radio and video too. Choose gonic if you only listen through Subsonic apps and want the lightest server, with folder browsing and podcasts but no player of its own. Choose Polaris for a very large collection and a fast, simple web player, if you don't need Subsonic apps. Choose Meelo if you collect several editions, live recordings and music videos and want them organised in detail, and don't need Subsonic apps."
  - q: "Does Navidrome recommend new music like Spotify?"
    a: "No. Navidrome has no music catalogue, so it can't suggest songs you don't already have. It can play random albums, show your most played and recently added music, and fill smart playlists by rules you set, such as a genre or a year."
  - q: "Can Navidrome keep a listening history like Spotify?"
    a: "Yes. Each account keeps its own play counts, favourites and recently played list, and Navidrome can log what you play to Last.fm or ListenBrainz."
  - q: "Which of these has its own free phone app?"
    a: "mStream: its official iPhone and Android apps are free and open source, and connect by scanning a QR code. Navidrome and Ampache rely on Subsonic-compatible apps made by others, and Koel's official app is paid. Polaris has a free official app for Android only."
  - q: "When is Ampache a better choice than Navidrome?"
    a: "When you want more than music streaming: podcasts, internet radio, smart playlists built in the web page, uploads, votes on what plays next, or connecting iTunes-style DAAP apps. Navidrome is lighter and simpler for music alone."
  - q: "Where does Feishin fit?"
    a: "Feishin is a player for a music server you already run, such as Navidrome or Jellyfin, with a look closer to Spotify's: home and artist pages, synced lyrics and a full-screen player. Use it in the browser or as a desktop app, with Navidrome as the server behind it."
  - q: "Can I get Spotify-style playlists from my own music?"
    a: "Yes, with AudioMuse-AI next to your music server. It analyses how your songs sound and makes playlists of similar songs, a playlist from one track and a path between two songs, which then appear in your music server's apps. It only works with music you own, so it never suggests songs outside your library."
  - q: "When is Meelo a better choice than Navidrome?"
    a: "When you are a collector: Meelo keeps every edition of an album together, shows B-sides, rare tracks and music videos next to the songs, and lets you filter live recordings and instrumentals. Navidrome is lighter and works with dozens of Subsonic apps, which Meelo doesn't support."
  - q: "When is LMS a better choice than Navidrome?"
    a: "When your files are carefully tagged and you want to browse by mood, release type or composer and get suggestions of similar artists and albums from your own library, with a radio mode that keeps the queue going. Navidrome is the more widely used of the two and has a larger community."
---

Spotify is a music streaming service: for a monthly fee you can play almost any song from its catalogue on your phone, computer, speakers or car, with playlists and recommendations made for you.

People look for an alternative for a few reasons. The subscription never ends, and the songs you listen to are only rented, so albums can disappear when a licence runs out. Some collectors want to hear their own files, in the quality they bought or ripped them, rather than a streamed copy. And a family with a large music collection already owns the music it wants. A self-hosted music server such as Navidrome, Koel, Black Candy or Swing Music streams that collection to every device with no subscription, though it can't replace Spotify's catalogue or its discovery features. LMS suits a carefully tagged collection, with browsing by mood or composer and suggestions drawn from your own library, and AudioMuse-AI adds playlists based on how your songs sound to the server you choose. Polaris is built for very large collections, with a fast web player and a free Android app, and Meelo suits collectors, with album editions, B-sides and music videos kept next to the songs.
