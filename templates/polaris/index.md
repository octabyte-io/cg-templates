---
tagline: A fast self-hosted music server for very large libraries you own.
category: music-audio
alternativeTo: [spotify, apple-music]
ease: some-setup
easeNote: Open Polaris's address right after setup to create the admin, then upload your music at the second, File Browser address.
license: MIT
goodFor: People with a large collection of their own music files who want a fast, simple web player
features:
  - title: Stream your collection
    text: Play FLAC, MP3, Ogg, Opus, WAV, AIFF and other music files in any web browser.
  - title: Browse your way
    text: Find music by album, artist or genre, or walk through your folders as a file tree.
  - title: Stay quick with huge libraries
    text: Polaris is built to stay fast with collections of 100,000 songs or more.
  - title: Search by field
    text: Search all your music at once, or look only in one field such as the artist, album or genre.
  - title: See the song as a waveform
    text: The player shows the playing song's audio waveform, so you can jump straight to any part of it.
  - title: An account for everyone
    text: Each person gets their own playlists, and playlists can be imported and exported.
  - title: Upload music in the browser
    text: A second web address opens File Browser, where you drag in folders of music; Polaris adds new files on its own.
  - title: Light or dark, your colour
    text: Pick a light or dark theme and the accent colour you like.
switching:
  gain:
    - No monthly subscription and no ads, and no paid version to upgrade to
    - You hear your own files in the quality you chose, and nothing vanishes when a licence ends
    - The whole household can have its own accounts and playlists at no extra cost
  different:
    - You bring the music; there is no catalogue to stream from and no discovery or editorial playlists
    - There is an official Android app but no official iPhone app, and Subsonic apps don't work with it
    - Your music must be uploaded to your server, and storage is limited by its disk
    - Spotify and Apple Music playlists can't be imported into Polaris
faq:
  - q: Is Polaris free?
    a: Yes. Polaris is free, open-source software under the MIT licence, with no premium version and no paid features. You pay only for your server and its storage.
  - q: Is Polaris a good alternative to Spotify?
    a: Yes, if you already own your music. Polaris streams your own music files to a browser or Android phone with no subscription and no ads, but it has no music catalogue, so it plays only what you upload.
  - q: How do I sign in to Polaris the first time?
    a: There is no default password. Open Polaris's web address right after setup and a welcome screen asks you to choose a username and password; that first account is the admin. Your music folder is already set up, so there is nothing else to configure.
  - q: How do I add my music to Polaris?
    a: Open the second web address Cloudgate gives this app, which is File Browser, and sign in as admin with the password Cloudgate shows. Drag in your music files or folders; Polaris notices new files and adds them to your library on its own.
  - q: Is there a Polaris app for iPhone or Android?
    a: Yes for Android, no for iPhone. Polaris has an official Android app on Google Play and F-Droid, but no official iPhone app; Polarios is an iPhone app made by another developer, and the web player works in any browser.
  - q: Does Polaris work with Subsonic apps?
    a: No. Polaris has its own documented API rather than the Subsonic API, so Subsonic apps such as Symfonium or DSub can't connect to it. Use the web player, the official Android app or an app built for Polaris.
  - q: How do I back up self-hosted Polaris?
    a: "Polaris keeps its settings, user accounts, playlists and library index in one volume, your music in a second, and thumbnails and waveforms in a cache volume; File Browser keeps its settings in a fourth. Keep a copy of the File Browser admin password from the stack's Variables too. Cloudgate's whole-stack backup, on the stack's Volume backups tab, copies every volume from the same moment to S3-compatible storage (see [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/album-and-playlist.webp
    alt: "The Polaris web player in the light theme: a sidebar with Files, Genres, Artists, Albums, Playlists, Search and Settings; the album page for Aegeus by Heron with its cover and nine tracks; a New Playlist queue on the right with Play Once, Shuffle, Clear, Stats and Save; and a player along the bottom with a blue audio-waveform seek bar playing Kingdom of León"
    caption: "An album page and the play queue, with the waveform player along the bottom."
    credit:
      text: "Polaris · MIT"
      url: https://github.com/agersant/polaris/blob/0.16.1/res/readme/web_ui.png
  - src: screenshots/dark-mode.webp
    alt: "The same Polaris album and playlist view in the dark theme, with the playing track highlighted in blue and the audio-waveform seek bar at the bottom"
    caption: "The dark theme, with the playing song highlighted."
    credit:
      text: "Polaris · MIT"
      url: https://github.com/agersant/polaris/blob/0.16.1/res/readme/dark_mode.png
---

Polaris is a free, open-source, self-hosted music server that streams the music files you own to any web browser or Android phone, a personal alternative to [Spotify](/alternatives/spotify/) or [Apple Music](/alternatives/apple-music/) for your own collection. It plays FLAC, MP3, Ogg, Opus, WAV, AIFF and other formats, and lets you browse by album, artist, genre or folder.

Polaris is built for speed and for very large libraries of 100,000 songs or more. Everyone in the household gets their own account and playlists, and the player shows each song as a waveform you can click to jump around. A family with decades of ripped CDs, for example, could put them all on Polaris and play them from any laptop or Android phone.

There is an official Android app, and the web player works in any browser. Subsonic phone apps don't work with it, and there is no official iPhone app. It has no music catalogue: you bring your own music.

Cloudgate installs Polaris on a server Cloudgate provides or one you connect and gives it a secure web address. Open it right after setup to create the admin account. A second address opens File Browser, where you sign in with the password Cloudgate shows and upload your music; Polaris adds new files by itself.
