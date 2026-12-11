---
tagline: Save YouTube and Bilibili videos on your server and watch ad-free.
category: media
alternativeTo: [youtube-premium, 4k-video-downloader]
ease: some-setup
easeNote: Open Settings, then Security, straight after setup, turn on login protection and set the admin password; then paste your first video link.
license: MIT
goodFor: People who want their own ad-free copies of favourite channels, with a player the whole family can use
features:
  - title: Save a video from a link
    text: Paste a link from YouTube, Bilibili, Twitch or hundreds of other sites, or several links at once, and MyTube downloads them to your server.
  - title: Follow channels
    text: Subscribe to YouTube, Bilibili and Twitch channels and playlists, and new videos download by themselves.
  - title: Watch in a familiar player
    text: A YouTube-style player with keyboard shortcuts, subtitles, playback speed and an Up Next list.
  - title: Skip the sponsor reads
    text: SponsorBlock skips sponsor segments, intros and reminders to subscribe, by itself or with a button.
  - title: Keep it organised
    text: Sort videos with tags and collections, mark favourites, and upload your own video files too.
  - title: Share safely
    text: Turn on a password or passkeys for yourself, and give family or friends read-only visitor accounts.
  - title: Use your own apps
    text: Watch on MyTube's iPhone and iPad app, its Android app, or any browser, and follow new videos in a feed reader through private RSS links.
switching:
  gain:
    - Your own copy of each video, kept on your server even if it disappears online
    - No ads, no monthly fee, and sponsor segments skipped
    - New videos from your channels download by themselves
    - Read-only accounts let your family watch without changing anything
  different:
    - Videos fill up your server's disk, so storage is the real cost
    - Downloads stop working when a site blocks your server, until MyTube's downloader is updated
    - No YouTube Music, comments or recommendations
    - It opens without a password until you set one in Settings
faq:
  - q: Is MyTube free?
    a: Yes, MyTube is free and open source under the MIT licence, with no paid plan or donations. You pay only for your server and the disk space your videos use.
  - q: Is MyTube a good alternative to YouTube Premium?
    a: Yes, if you mainly want ad-free videos you can keep. MyTube downloads videos from channels you follow and plays them without ads, with sponsor segments skipped, but it has no YouTube Music, comments or recommendations, and each video takes up space on your server.
  - q: How do I sign in to MyTube the first time?
    a: MyTube has no password at first, so anyone with the address can use it. Straight after setup, open Settings, then Security, turn on login protection and set the admin password in the same save; you can add passkeys and visitor accounts afterwards.
  - q: Can MyTube download new videos from a channel automatically?
    a: Yes. Subscribe to a YouTube, Bilibili or Twitch channel or playlist and MyTube checks it and downloads new videos as they come out.
  - q: Is there a MyTube app for phones?
    a: Yes. MTB, MyTube's app for iPhone and iPad, is on the App Store, and an Android app is available from its GitHub page. The website also works in a phone's browser.
  - q: How is MyTube different from MeTube and Tube Archivist?
    a: "[MeTube](/templates/metube/) only downloads: you paste a link and fetch the file. [Tube Archivist](/templates/tube-archivist/) archives whole YouTube channels with search. MyTube sits between them, with downloads, channel subscriptions and a YouTube-style player for watching at home."
  - q: How do I back up self-hosted MyTube?
    a: "Back up MyTube's two volumes: mytube-uploads with your videos, thumbnails and subtitles, and mytube-data with the database, settings and logins. Keep a copy of the JWT_SECRET and CSRF_SECRET variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both volumes from the same moment to S3-compatible storage on a schedule; see also [how backups work](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/library.webp
    alt: "The MyTube library in a dark theme, with a sidebar of collections, tags and authors, tabs for All Videos, Collections, History and Favorite, a link and search bar at the top, and a grid of videos such as Field Recording Session: Rain on the Studio Roof and Twitch Stream Highlights: Refactoring Night, each with its length, author, date and views"
    caption: "Your video library, sorted with collections, tags and authors."
    credit: { text: "MyTube · MIT", url: https://github.com/franklioxygen/MyTube }
  - src: screenshots/player.webp
    alt: "The MyTube player showing Laminating Croissant Dough, Step by Step from Hearth & Crumb Bakery, with play, seek, speed, quality, subtitle and full-screen buttons, a star rating, and an Up Next list with videos such as Sourdough Basics: Feeding Your Starter and Dialling In Espresso at Home"
    caption: "The player, with the next videos lined up beside it."
---

MyTube is a free, open-source, self-hosted video downloader and player: paste a link from YouTube, Bilibili, Twitch or hundreds of other sites and it saves the video to your server, then plays it in a YouTube-style player with no ads. It is an alternative to paying for YouTube Premium downloads or a desktop downloader such as 4K Video Downloader.

You can follow channels and playlists so new videos download by themselves, skip sponsor segments with SponsorBlock, sort videos into tags and collections, and upload your own files. Visitor accounts let other people watch without changing anything. A family that relies on a few cooking and craft channels, for example, could keep every new episode on their own server and watch on a laptop, a tablet or a phone, even if a video is later taken down.

MyTube works in any browser and has apps for iPhone, iPad and Android. Download only videos you are allowed to keep, and plan for disk space: each video is stored on your server.

Cloudgate installs MyTube on a server Cloudgate provides or one you connect and gives it a secure web address. MyTube opens without a password, so go to Settings, then Security, straight away to turn on login protection.
