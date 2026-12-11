---
tagline: A self-hosted YouTube DVR that saves new videos from your channels.
category: media
alternativeTo: [youtube-premium, 4k-video-downloader]
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate shows you, add the YouTube channels or playlists to follow, then connect Plex, Jellyfin or Emby if you use one.
license: ISC
goodFor: People with Plex, Jellyfin or Emby who want chosen YouTube channels and playlists saved automatically, with family-friendly libraries
features:
  - title: Follow channels and playlists
    text: Subscribe to a YouTube channel or playlist and Youtarr downloads its new videos, shorts or streams on the schedule you set.
  - title: Bring your YouTube subscriptions
    text: Import the channels you already follow from a Google Takeout file instead of adding them one by one.
  - title: Ready for your media server
    text: Videos are saved in one folder per channel with posters and details, and Youtarr can refresh your Plex, Jellyfin or Emby library and turn subscribed playlists into playlists there.
  - title: Watch in the browser
    text: Browse and play everything you've saved in Youtarr's own web page, on a computer or a phone, with no media server needed.
  - title: Pick the quality, skip the sponsors
    text: Choose 360p up to 4K for everything or per channel, save MP3 audio as well, and cut sponsored segments with SponsorBlock.
  - title: Curated libraries for the family
    text: Group channels into separate folders, such as one for the kids, and set content ratings per channel or video.
  - title: Clean up on its own
    text: Remove old or watched videos by age, free space or watched status, preview what would go first, and pause downloads at a storage limit.
  - title: Notifications and add-ons
    text: Get a message in Discord, Slack, Telegram or email when videos arrive, follow an RSS feed of new downloads, or connect Sonarr and Radarr.
switching:
  gain:
    - Videos are saved as real files on your own server and never expire
    - New uploads from the channels you follow arrive on their own, without ads
    - Watch in Plex, Jellyfin, Emby or Youtarr's own player, on any device that reaches them
    - No subscription; Youtarr is free and you pay only for your server and disk
  different:
    - It only plays what it has already downloaded; there's no YouTube home feed or recommendations
    - It doesn't replace YouTube Music or background play in the YouTube app
    - One admin account, with no separate user accounts
    - When YouTube changes how it works, downloads can stop until the download tool is updated
faq:
  - q: Is Youtarr free?
    a: Yes. Youtarr is free and open source under the ISC licence, with no paid edition or locked features. The project accepts donations, and you pay only for your server and the disk space your videos use.
  - q: Is Youtarr a good alternative to YouTube Premium?
    a: Partly. YouTube Premium's offline downloads live inside the YouTube app and need the subscription, while Youtarr keeps permanent files on your own server that you watch without ads in Plex, Jellyfin, Emby or its own player. It does not replace YouTube Music, and it can't play anything it hasn't downloaded yet.
  - q: How do I sign in to Youtarr the first time?
    a: "With the user name admin and the password Cloudgate shows with the app's sign-in details; there is no setup wizard to go through. Cloudgate sets this password every time Youtarr starts, so a password you change inside Youtarr goes back to Cloudgate's after a restart. To change it for good, change ADMIN_PASSWORD on the stack's Variables tab and deploy again; see [set variables for the Compose file](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) in Cloudgate's user guide."
  - q: Can I import my YouTube subscriptions into Youtarr?
    a: Yes. Youtarr imports the channels you subscribe to from a Google Takeout export or a one-time cookies file. Videos you downloaded in the YouTube app don't carry over.
  - q: Does Youtarr work with Plex, Jellyfin and Emby?
    a: Yes. Youtarr saves videos in one folder per channel with posters and details, can refresh a Plex, Jellyfin or Emby library after downloads, and can turn subscribed YouTube playlists into playlists there. The media server must be able to read Youtarr's video folder, which is simplest when it runs on the same server; a media server on another machine doesn't see the videos on its own.
  - q: Is it legal to download YouTube videos with Youtarr?
    a: It depends on the video, not on Youtarr, which is only a download tool. Youtarr is not affiliated with YouTube or Plex and is meant for personal use with content you have the right to download, and you must follow YouTube's terms and copyright law. This is not legal advice.
  - q: How do I back up self-hosted Youtarr?
    a: "Back up Youtarr's volumes: youtarr-videos, which holds the saved videos in one folder per channel; youtarr-db-data, its MariaDB database with your channels, settings and download history; and youtarr-config, youtarr-images and youtarr-jobs for its settings, thumbnails and download jobs. Keep the ADMIN_PASSWORD and DB_ROOT_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/settings.webp
    alt: "Youtarr's Settings overview in a dark theme, with top navigation for Channels & Playlists, Videos, Downloads and Settings, and settings grouped into Downloads & library (Core, YT-DLP, Cookies, SponsorBlock, YouTube API), Automation & storage (Scheduling, Auto Removal, Storage Limits, Maintenance & Rescan), Media servers (Plex, Jellyfin, Emby, Watch Status), Integrations (API Keys & Bookmarklet, Notifications, RSS Feeds, Sonarr / Radarr) and System"
    caption: "Settings: downloads, schedules, storage, media servers and integrations in one place."
  - src: screenshots/scheduling.webp
    alt: "Youtarr's Scheduling settings page listing tasks in two groups: Downloads and sync (automatic downloads, watch status sync) and Maintenance (automatic video cleanup daily at 02:00, rescanning files on disk, automatic yt-dlp updates, checking YouTube cookies, checking channels for new videos every hour and more), each with its schedule, next run, last run and a Run now button"
    caption: "Scheduling: when Youtarr checks channels, downloads, cleans up and updates."
  - src: screenshots/plex-settings.webp
    alt: "Youtarr's Plex settings page explaining the optional Plex integration (library refresh after downloads, choosing a library, native playlists in Plex), with fields for the Plex server IP, port 32400, HTTPS, a Plex API key with a Get Key button, Test Connection and Select Default Library"
    caption: "Plex settings: connect a Plex server so new videos show up in its library."
---

Youtarr is a free, open-source, self-hosted YouTube DVR: it downloads each new video from the YouTube channels you subscribe to onto your own server, and turns your YouTube playlists into playlists in Plex, Jellyfin or Emby, or plays the videos in its own web player. It keeps offline copies that never expire, instead of downloads locked inside the app with [YouTube Premium](/alternatives/youtube-premium/).

You subscribe to a channel, or import the ones you already follow from Google Takeout, pick the quality and a schedule, and Youtarr does the rest. A family could, for example, keep a hand-picked set of children's channels in a separate "kids" library, with sponsor segments cut and old videos cleared out automatically when the disk fills up.

Youtarr is not affiliated with YouTube or Plex, and it's meant for personal use with content you have the right to download. It is YouTube-only and built on yt-dlp, the widely used open-source download tool. Videos are saved in one folder per channel, which a media server on the same server can read, and Youtarr can send notifications or work with Sonarr and Radarr. For other ways to save YouTube channels, see [TubeSync](/templates/tubesync/) and [Tube Archivist](/templates/tube-archivist/).

Cloudgate installs Youtarr on a server Cloudgate provides or one you connect, with a secure web address and a sign-in. Plan enough disk space for the videos you keep.
