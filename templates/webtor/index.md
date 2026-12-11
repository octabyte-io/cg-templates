---
tagline: "Self-hosted Webtor: stream torrents in your browser, no client."
category: media
alternativeTo: [put-io, seedr]
ease: easy
easeNote: Sign in with the admin password Cloudgate generates, then paste a magnet link or drop a .torrent file to start watching.
license: MIT
goodFor: People who want to stream and download torrents in a browser from their own server, without a torrent client
features:
  - title: Watch while it downloads
    text: Play a video or song from a torrent straight away in the browser, in formats such as MKV, MP4, AVI, MP3 and FLAC.
  - title: Download one file or the whole torrent
    text: Download any single file directly, or the whole torrent as one ZIP with its folders kept.
  - title: Keep a personal library
    text: Add torrents to your library, where films and series are recognised and, with a free TMDB or OMDB key, shown with posters and plots.
  - title: Keep what matters with Vault
    text: Save a torrent's content permanently on your server so it still plays after other people stop sharing it, limited only by your disk.
  - title: Add subtitles
    text: Find subtitles through OpenSubtitles with a free key, or upload your own, and optionally translate them with your own AI key.
  - title: Watch on your TV
    text: The Stremio add-on brings your library to a TV, phone or computer, and WebDAV and an embeddable player cover other devices and websites.
switching:
  gain:
    - No subscription and no storage plan; you are limited only by your server's disk
    - Your torrents and viewing history stay on your own server
    - Vault saves are unlimited on a self-hosted Webtor
  different:
    - No phone or TV apps of its own; you use the browser or Stremio
    - A new torrent plays only as fast as the people sharing it, with no shared cache to start from
    - You look after the server, its disk and its bandwidth
faq:
  - q: Is Webtor free?
    a: Yes, the self-hosted Webtor is free and open source under the MIT licence, with no subscription tiers and unlimited Vault saves. You pay only for your server; optional add-ons such as AI subtitle translation are billed by the AI provider you choose.
  - q: Is Webtor a good alternative to Put.io?
    a: Yes, if you want Put.io's job, fetching torrents and streaming them in a browser, on your own server with no subscription. Put.io has its own TV and phone apps and a remote cache; Webtor uses the browser and its Stremio add-on, and a new torrent waits for peers before it plays.
  - q: How do I sign in to Webtor the first time?
    a: Cloudgate generates an admin password and shows it after setup; open your Webtor address and enter that password, with no username. Every page needs it, so nobody else can use your Webtor. You can change it on your profile page, but the password set in Cloudgate wins on each restart.
  - q: Can I watch a torrent without downloading it first?
    a: Yes, Webtor starts playing a video or audio file while the torrent is still downloading to your server, so nothing is installed or saved on your own device. You can also download a single file directly or the whole torrent as a ZIP.
  - q: Can I watch Webtor on my TV or phone?
    a: Yes, through the browser on a phone or computer, or on a TV with Webtor's Stremio add-on, which shows your library in Stremio. Webtor has no app of its own for phones or TVs.
  - q: Is it legal to stream torrents with Webtor?
    a: Webtor is legal software, but it streams whatever torrent you give it, so use it only for content you have the right to download and share, such as Creative Commons films or Linux images. As the person running the server, you are responsible for what is streamed on it.
  - q: How do I back up self-hosted Webtor?
    a: "Back up Webtor's database volume (webtor-pgdata), which holds your account, library and settings, and its storage volume (webtor-storage), which holds Vault saves, uploaded subtitles, .torrent files and posters, and keep a copy of the PRIVATE_TRACKERS_KEY variable. The cache volume (webtor-data) can be left out. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/torrent-files.webp
    alt: "Webtor's page for the Creative Commons film Sintel in the dark theme, with Save to Vault and Add to library buttons, the main file Sintel.mp4 with Stream, Download and File info buttons, and the torrent's file list of a poster and subtitles in five languages, with a download for the whole torrent"
    caption: "A torrent's page: stream the film, download one file, or save it all to Vault."
  - src: screenshots/home.webp
    alt: "Webtor's home page reading Stream & download torrents in your browser, with a box for a magnet link or infohash, a drop zone for a .torrent file, and a top bar with Discover, Library, Vault, notifications and the admin account"
    caption: "The home page: paste a magnet link or drop a .torrent file to begin."
---

Self-hosted Webtor is a free, open-source web app that streams and downloads torrents in your browser from your own server, a private alternative to cloud torrent services such as Put.io and Seedr. You paste a magnet link or drop a .torrent file, and a film or song starts playing before the download finishes, with no torrent client on your computer or phone.

Any single file can be downloaded directly, or the whole torrent as one ZIP. Torrents you add go into a personal library that recognises films and series, and Vault keeps a torrent's content on your server so it still plays after others stop sharing it. A film club, for example, could save a set of Creative Commons films to Vault and stream them at each screening, even once nobody shares them any more.

Webtor works in any desktop or phone browser and has a Stremio add-on for watching on a TV. Subtitles come from OpenSubtitles or your own files, and posters from TMDB or OMDB, each with a free key. Use it only for content you have the right to download and share.

Cloudgate installs Webtor on your server with a secure web address and generates the admin password that locks every page. A new torrent plays only as fast as the people sharing it.
