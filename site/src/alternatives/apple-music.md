---
apps:
  koel:
    fit: "Plays the music files you own in a polished web player, with playlists, smart playlists, podcasts, internet radio and offline listening in the browser, and you upload songs straight in the app. It has no catalogue, radio stations made for you or editorial playlists. The official phone app is paid; free Subsonic-compatible apps also connect."
    import: no
  black-candy:
    fit: "Plays the music files you own in a clean web player and in its own free iPhone and Android apps, with playlists, favourites and an account for each person, and it can stream lossless files as smaller MP3s. Koel's web player does more, with podcasts, radio and uploads in the browser. It has no catalogue or recommendations, so music from Apple Music's catalogue can't be added."
    import: no
  mstream:
    fit: "Streams the music files you own to a web player and to mStream's own free iPhone and Android apps, which connect by scanning a QR code, with an Auto DJ, lyrics and playlists you can share by link. It has no catalogue or recommendations, and it is plainer to look at than Koel."
    import: no
  ampache:
    fit: "Serves your own music, and video if you like, to a web player and to many apps at once, including DAAP apps that show it like a shared iTunes library, with smart playlists, podcasts and internet radio. It imports playlist files such as .m3u. It has no catalogue or recommendations, and its web page looks older than Koel's."
    import: partly
  lightweight-music-server:
    fit: "Plays the music files you own in the browser and in Subsonic-compatible apps, with playlists, podcasts, lyrics and a radio mode, and suggests similar artists and albums from your own library. It reads detailed tags such as mood, release type and composer or conductor, so a well-tagged collection is easy to browse. It has no catalogue, no phone app of its own and a plainer interface than Koel."
    import: no
  polaris:
    fit: "Plays the music files you own in a fast web player built for very large collections, 100,000 songs and more, browsing by album, artist, genre or folder, with a waveform seek bar, an account and playlists for each person, and a free official Android app. It has no official iPhone app (a third-party app, Polarios, connects to it), no Subsonic support and no catalogue, so you bring the music."
    import: no
  meelo:
    fit: "Plays the music files you own, and the music videos that go with them, in a web player and its own Android and iPhone apps, organised like a collector would: album editions kept together, song versions, B-sides, rare tracks and live recordings sorted apart, with synced lyrics. The Android app comes from its releases page and the iPhone app is a TestFlight beta. It has no catalogue and no Subsonic support, and it is heavier to run than Koel."
    import: no
moving: |
  Koel, Black Candy, mStream and Ampache play music files, so start with the ones you have: ripped CDs, songs you bought as downloads, or a family collection. Songs bought from the iTunes Store without copy protection can be uploaded too; Apple Music streams and downloads can't. Open Koel's Upload screen and drag in your files or whole folders. Koel has no playlist import, so rebuild your favourite playlists by hand or let smart playlists fill by rules such as genre or year. For Black Candy, upload the same files at the File Browser address Cloudgate sets up, press Sync in Black Candy's Settings, then install the free Black Candy app on your iPhone and sign in with your server's address. With Koel, open it in your phone's browser, or sign in to a Subsonic-compatible app with your email and Koel's Subsonic key. In mStream, sign in as admin, upload files or whole folders in its File Explorer, and scan its Quick Connect QR code with the mStream app on each phone. In Ampache, add songs on its Upload page, and import playlist files such as .m3u from its Playlist menu once their songs are in the library.

  For LMS, upload your files through the File Browser address Cloudgate sets up, add the music folder as a library and run the first scan; it also reads .m3u playlist files you put in the music folder. Then open LMS in your phone's browser, or sign in to a Subsonic-compatible app with an API key you create in its settings.

  For Polaris, create your account on its first visit, then upload your files through the File Browser address Cloudgate sets up; Polaris scans new files by itself. On an iPhone, open it in Safari or use the third-party Polarios app; on Android, use the free Polaris app.

  For Meelo, create your account on its first visit; the first one becomes the admin. Upload your music, music videos included, through the File Browser address Cloudgate sets up, then in Meelo open Settings, Libraries, create a library for that folder and press Scan. Rebuild your playlists by hand. On an iPhone, install Meelo's app through TestFlight or use the web player in Safari.
faq:
  - q: "Should I choose Koel or Black Candy?"
    a: "Choose Koel for the richer web player, with smart playlists, podcasts, internet radio and uploads in the browser. Choose Black Candy if you mostly listen on your phone and want a free official iPhone and Android app."
  - q: "Can Koel play songs from the Apple Music catalogue?"
    a: "No. Koel has no music catalogue; it plays only the files you upload. It replaces Apple Music for the music you already own."
  - q: "Is there a Koel app for iPhone?"
    a: "Yes, the official Koel Player app, but it is paid. For free, use Koel's web player in Safari or a Subsonic-compatible app such as Amperfy or substreamer."
  - q: "Can the whole family share Koel?"
    a: "Yes. Each person gets their own sign-in with private playlists, favourites and listening stats. In the free edition everyone shares one music library; separate libraries for each person come with the paid Koel Plus licence."
  - q: "Which of these apps is free on iPhone?"
    a: "mStream: its official iPhone and Android apps are free and open source. Koel's official app is paid, and Ampache works with Subsonic-compatible and other apps made by others. Polaris has a free official Android app; on iPhone it relies on Safari or the third-party Polarios app."
  - q: "Should I choose Koel, mStream or Ampache?"
    a: "Koel for the most polished web player. mStream for a light server with free official phone apps. Ampache for the widest choice of apps and extras such as video, smart playlists built in the browser and playlist import."
  - q: "Should I choose Koel or Meelo?"
    a: "Choose Koel for a polished web player with uploads in the browser, podcasts and internet radio. Choose Meelo if you collect several editions of albums, live recordings and music videos and want them kept apart and organised, with its own Android and iPhone apps."
  - q: "Should I choose Koel or LMS?"
    a: "Choose Koel for a polished web player with uploads in the browser and internet radio. Choose LMS if your files are carefully tagged and you want to browse by mood or composer and get suggestions from your own library, with every feature free."
---

Apple Music is Apple's music streaming service: for a monthly fee you play songs from its catalogue on Apple devices, Android, the web and speakers, and it can also keep your own song files in the same library.

People look for an alternative for a few reasons. The subscription never ends, the catalogue is rented, so songs can disappear when a licence runs out, and the music you own sits next to it in Apple's service. Collectors and families with their own files want to hear them in the quality they ripped or bought them, on any device. A self-hosted music server such as Koel or Black Candy streams that collection to every browser and phone with no subscription, though it can't replace Apple Music's catalogue or its recommendations. LMS suits a carefully tagged collection, with browsing by mood or composer and suggestions drawn from your own library. Polaris suits a very large collection, with a fast web player that browses by album, artist, genre or folder. Meelo suits collectors, with album editions, B-sides and music videos kept next to the songs.
