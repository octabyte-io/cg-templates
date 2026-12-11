---
tagline: Save new uploads from YouTube channels you follow, automatically.
category: media
alternativeTo: [4k-video-downloader, youtube-premium]
ease: easy
easeNote: Sign in as admin with the password Cloudgate shows you, then add a YouTube channel or playlist and pick the quality.
license: AGPL-3.0-only
goodFor: People who watch YouTube channels through Plex or Jellyfin and want each new upload saved automatically
features:
  - title: Follow channels and playlists
    text: Add a YouTube channel or playlist as a source and TubeSync checks it on the schedule you set, then downloads each new video on its own.
  - title: Pick the quality per source
    text: Choose the resolution, format and 60 fps for each source, or save just the audio for talks and podcasts.
  - title: Ready for Plex and Jellyfin
    text: After downloads, TubeSync can tell Plex or Jellyfin to refresh a library, and it can write NFO files, thumbnails and subtitles next to each video.
  - title: Skip sponsor segments
    text: Turn on SponsorBlock for a source to cut the parts you choose, such as sponsor reads and intros, from the saved videos.
  - title: Keep only what you want
    text: Filter videos by title, skip older uploads, and delete old downloads automatically so the disk doesn't fill up.
  - title: Retries on its own
    text: Failed downloads are tried again later, and the Tasks page shows what is scheduled and what has finished.
  - title: A dashboard for your library
    text: See how many sources and videos you have, the latest and largest downloads, and how much disk space they use.
switching:
  gain:
    - New uploads from the channels you follow are saved on their own, with no one pressing Download
    - Files stay on your own server for good, instead of expiring inside the YouTube app
    - Watch through Plex or Jellyfin without ads, in the quality you picked
    - No subscription or licence; you pay only for your server and disk
  different:
    - YouTube only, channels and playlists; there is no box to paste a single video or other sites
    - It has no player of its own; you watch through Plex, Jellyfin or the files
    - One shared password, with no separate user accounts
    - When YouTube changes, downloads can stop working until a newer version of the template is installed
faq:
  - q: Is TubeSync free?
    a: Yes. TubeSync is free, open-source software under the AGPL-3.0 licence, with no paid edition or locked features. You pay only for your server and the disk space your videos use.
  - q: Is TubeSync a good alternative to 4K Video Downloader?
    a: Yes, if what you want is to follow YouTube channels and playlists and keep every new upload, on a server rather than on one computer. TubeSync works unattended on a schedule and feeds Plex or Jellyfin. It is YouTube-only and has no box for saving a single video, so for one-off downloads from many sites a tool such as MeTube fits better.
  - q: Can TubeSync replace YouTube Premium downloads?
    a: Partly. YouTube Premium's offline downloads live inside the YouTube app and expire, while TubeSync keeps permanent files on your server that you watch through Plex or Jellyfin without ads. It does not replace YouTube Music or YouTube's own player and recommendations.
  - q: Is it legal to download YouTube videos with TubeSync?
    a: It depends on the video, not on TubeSync, which is only a download tool. Use it for your own videos or ones you have permission to keep, such as your channel's uploads or videos under a licence that allows copies. YouTube's terms forbid downloading unless YouTube offers a download option or you have permission, and copyright still applies to what you save. This is not legal advice; check the terms and the licence of what you download.
  - q: How do I sign in to TubeSync the first time?
    a: With the user name admin and a password Cloudgate creates; your browser asks for them before TubeSync opens, and Cloudgate shows them with the app's sign-in details. TubeSync has no accounts of its own, so everyone you give this password to shares the same sources and downloads.
  - q: Does TubeSync work with Plex and Jellyfin?
    a: Yes. Add your Plex or Jellyfin server on the Media Servers page and TubeSync asks it to refresh a library after new downloads. The media server must be able to read TubeSync's download folder, which is simplest when it runs on the same server.
  - q: How do I back up self-hosted TubeSync?
    a: "Back up TubeSync's two volumes: tubesync-config, which holds its database, sources, settings and thumbnails, and tubesync-downloads, which holds the saved videos and audio. Keep a copy of the HTTP_PASS and DJANGO_SECRET_KEY variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together; see [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack) in Cloudgate's user guide."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "TubeSync dashboard with a red header and tabs for Dashboard, Sources, Media, Tasks and Media Servers; cards showing 1 source, 14 media items downloaded, 1 scheduled task with 185 completed and 245.1 MB used; and lists of the latest and largest downloads from a playlist, with their sizes and 1080p quality"
    caption: "The dashboard: your sources, downloads, scheduled tasks and disk use at a glance."
    credit:
      text: "TubeSync · AGPL-3.0"
      url: https://github.com/meeb/tubesync/blob/v0.19.4/docs/desktop/dashboard.png
  - src: screenshots/source-details.webp
    alt: "A TubeSync source page for a YouTube playlist: its address, the folder it saves to under /downloads/video, buttons to view its media and tasks, and a table with the type, name, 14 media items, key, folder, the file-name pattern and an example file name in 1080p VP9 Opus at 60 fps"
    caption: "A source: where its videos are saved, how files are named and the quality it keeps."
    credit:
      text: "TubeSync · AGPL-3.0"
      url: https://github.com/meeb/tubesync/blob/v0.19.4/docs/desktop/source-details.png
---

TubeSync is a free, open-source, self-hosted YouTube PVR: it follows the YouTube channels and playlists you choose and saves each new upload to your own server, ready to watch in Plex or Jellyfin. It replaces downloading videos one at a time with an app such as [4K Video Downloader](/alternatives/4k-video-downloader/), or keeping offline copies that expire with [YouTube Premium](/alternatives/youtube-premium/). People often call it "Sonarr for YouTube". [Youtarr](/templates/youtarr/) does a similar job.

You add a channel or playlist, pick the quality and how often to check, and TubeSync does the rest: it downloads new videos, retries the ones that fail, and asks your media server to refresh. A cooking school, for example, could add its own channel so every new lesson is kept on its server in 1080p and shows up in the Jellyfin library its staff already use.

Use it for videos you made or have permission to keep. YouTube's terms forbid downloading unless YouTube offers it or you have permission, and copyright applies to what you save.

TubeSync works only with YouTube and is built on yt-dlp, the widely used open-source download tool. Cloudgate installs it on a server Cloudgate provides or one you connect, with a secure web address and a password in front of it, because TubeSync has no accounts of its own. Plan enough disk space for the videos you keep.
