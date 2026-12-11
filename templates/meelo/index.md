---
tagline: A self-hosted music server for collectors, with music videos.
category: music-audio
alternativeTo: [spotify, apple-music]
ease: some-setup
easeNote: Open the address right after setup to create the admin account, upload your music at the second, File Browser address, then add a library and press Scan.
license: GPL-3.0-only
goodFor: Music collectors with several editions, live recordings and music videos who want them organised properly
features:
  - title: Stream your own collection
    text: Play your albums in the browser, with search, playlists, shuffle and a player that keeps going as you browse.
  - title: Music videos next to the songs
    text: Videos show up on their album, artist and song pages, kept apart from interviews, trailers and behind-the-scenes clips.
  - title: Every edition of an album
    text: Keep a deluxe edition, a remaster and a live version of one album together, with only the main one shown while you browse.
  - title: Find the rarities
    text: B-sides appear on the album's page and rare tracks on the artist's page, and featured artists and duets are spotted for you.
  - title: Filter by kind of recording
    text: Pick out live recordings, instrumentals and other album and song types, and the songs found only on a compilation.
  - title: Details and lyrics filled in
    text: Genres and descriptions come from sources such as MusicBrainz and Wikipedia, with lyrics from your files or LRCLib, including lyrics that scroll with the song.
  - title: Scrobble your plays
    text: Send what you listen to ListenBrainz; Last.fm works too once you add a Last.fm API key to the app's settings.
  - title: Phone apps
    text: Meelo has an Android app, downloaded from its releases page, and an iPhone app through Apple's TestFlight.
switching:
  gain:
    - No subscription and no ads, for music you already own
    - Albums, editions, live recordings and music videos sorted the way a collector would
    - Your library and listening stay on your own server
  different:
    - There is no catalogue; you bring your own, well-tagged music files
    - Setup takes a few steps, and the server runs several parts at once
    - It doesn't work with Subsonic apps, only its own website and apps
    - The Android app isn't on Google Play and the iPhone app is a TestFlight beta
faq:
  - q: Is Meelo free?
    a: Yes, Meelo is free and open source under the GPL-3.0 licence, with no paid edition. You pay only for your server and the storage your music needs.
  - q: Is Meelo a good alternative to Spotify?
    a: Yes, for music you already own. Meelo streams your own files to a browser or phone with no subscription and organises them in more detail than most music servers, but it has no catalogue, so it plays only what you upload.
  - q: How do I sign in to Meelo the first time?
    a: Meelo has no default password. Open its web address right after setup and create an account; the first account is the admin. Later sign-ups wait until the admin turns them on under Settings, Users.
  - q: How do I add my music to Meelo?
    a: Upload your music at the second, File Browser address Cloudgate gives you, signing in as admin with the password Cloudgate shows. Then in Meelo open Settings, Libraries, create a library for the folder and press Scan. Meelo reads the tags inside your files, so tidy tags give the best results.
  - q: How is Meelo different from Navidrome?
    a: Meelo goes deeper on organising a collection, with album editions, song versions, B-sides, rare tracks and music videos, while [Navidrome](/templates/navidrome/) is lighter and works with dozens of Subsonic apps on phones and desktops. Meelo only works with its own website and apps.
  - q: What server size do I need for Meelo?
    a: A server with 2 GB of memory is enough to start; Meelo used about 870 MB when idle in Cloudgate's test, and scanning a library or converting files for playback uses more. Plan the disk for your music collection.
  - q: How do I back up self-hosted Meelo?
    a: "Back up the music volume (meelo-music), the database volume (meelo-db) with your library, users and playlists, and the config volume (meelo-config) with downloaded artwork; the search, queue and transcoder volumes are rebuilt by themselves. Keep a copy of the JWT_SIGNATURE and DB_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule; see also [how backups work](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/album.webp
    alt: "The Meelo album page for Arcade Summer by Pixel Parade, from 2022 in the Synth Pop genre, with the cover, play and shuffle buttons, a track list that starts with Neon Pier (Official Music Video) marked as a video, then six songs with Two Player Mode playing, a Music Videos row below and the player bar at the bottom"
    caption: "An album's page, with its music video listed next to the songs."
  - src: screenshots/artist.webp
    alt: "The Meelo artist page for The Harbour Lights, with Top Songs such as Fog Bell, Fog Bell (Live) and Lantern Street, a Studio Albums row with Low Tide Sessions from 2021 and a Live Albums row with Low Tide Sessions (Live at the Boathouse)"
    caption: "An artist's page keeps studio and live albums apart."
---

Meelo is a free, open-source, self-hosted music server for collectors: it streams the music and music videos you own to your browser and phone, like a private Spotify or Apple Music for your own files. It is built for big, varied collections, where one album has several editions and one song has live and instrumental versions.

Meelo keeps each album's editions together, shows B-sides on the album's page and rare tracks on the artist's page, and puts music videos right next to their songs. It fills in genres, descriptions and lyrics, including lyrics that scroll with the song, and can send your plays to ListenBrainz. A record collector who has ripped CDs, live bootlegs and a shelf of music videos, for example, could browse them all as one tidy library instead of a long list of duplicates.

Meelo reads the tags inside your music files, so well-tagged files give the best results. You listen in the browser or in Meelo's Android and iPhone apps.

Cloudgate installs Meelo on a server Cloudgate provides or one you connect, with everything it needs, and gives it a secure web address. Open it right after setup to create the admin account, upload your music at the second, File Browser address, then add a library and press Scan.
