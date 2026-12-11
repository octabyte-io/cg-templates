---
tagline: A self-hosted Twitch VOD archiver that keeps the chat as well.
category: media
alternativeTo: [4k-video-downloader]
ease: some-setup
easeNote: Register a free Twitch application for its client ID and secret, sign in with the password Cloudgate shows you, then add the channels to watch.
license: GPL-3.0-only
title: "Ganymede: self-hosted Twitch VOD archiver"
goodFor: Streamers and communities keeping a permanent copy of Twitch streams, with their chat
features:
  - title: Save past broadcasts and live streams
    text: Archive Twitch past broadcasts, highlights, uploads and clips, or record a live stream as it airs.
  - title: Watch channels automatically
    text: Add a channel and Ganymede checks it on a schedule for new live streams, past broadcasts, highlights and uploads.
  - title: Replay the chat beside the video
    text: The built-in player replays the Twitch chat in time with the video, just as viewers saw it.
  - title: Keep a chat video too
    text: Each archive also gets the chat rendered as a video, so it can be shown without Ganymede.
  - title: Choose what to keep
    text: Filter by video age, title or game category, and keep the most-viewed clips from recent days.
  - title: Files that outlast the app
    text: Every video is saved in its own folder as ordinary MP4 and JSON files, with names you can set.
  - title: Playlists, users and sign-in options
    text: Make playlists, pick up where you stopped, add users with roles, and sign in through your own single sign-on if you like.
switching:
  gain:
    - Your streams stay as long as you want, instead of until Twitch deletes them
    - The chat is kept and replayed with every video, not lost with the broadcast
    - New streams from the channels you watch are saved without anyone clicking download
    - Plain video and chat files on your own storage that open without Ganymede
  different:
    - It works with Twitch only; it does not download from YouTube or other sites
    - You need your own Twitch application's client ID and secret before it can archive anything
    - Long streams take a lot of disk space, about 31 GB of working space for an 8-hour stream
    - Rendering chat videos keeps the server busy, so archives take a while to finish
faq:
  - q: Is Ganymede free?
    a: Yes. Ganymede is free, open-source software under the GPL-3.0 licence, with no paid edition. You pay only for your server and the storage your archive uses.
  - q: Can Ganymede record Twitch live streams automatically?
    a: Yes. Add a channel to Ganymede's watched channels and it checks on a schedule, records new live streams as they air, and saves new past broadcasts, highlights, uploads and top clips, filtered by age, title or game category if you choose.
  - q: Does Ganymede save the Twitch chat?
    a: Yes. Ganymede downloads the chat of every archived video, replays it beside the video in its own player, and also renders it as a separate chat video. The chat is kept as an ordinary file next to the video.
  - q: Is it allowed to archive other people's Twitch streams?
    a: It depends on the stream and on you. Downloading from Twitch may break Twitch's terms of service, and streams stay under their owners' copyright, so use Ganymede for your own channel or for streams you have permission to keep.
  - q: How do I sign in to Ganymede the first time?
    a: "Sign in to Ganymede as admin with the password Cloudgate created, which is shown on the app's variables page; Cloudgate replaces Ganymede's well-known default password for you. Before you deploy, register a free application at dev.twitch.tv/console/apps to get the Twitch client ID and secret Cloudgate asks for. Archived videos can be watched by anyone with the app's address until the admin changes that in Ganymede's settings."
  - q: What server size and storage does Ganymede need?
    a: Ganymede's makers ask for at least 50 GB of free storage, and one 8-hour stream needs about 31 GB of working space while it is processed. Cloudgate asks for a medium server and lets Ganymede download and render one chat at a time to keep memory use down. Plan the disk for every stream you want to keep.
  - q: How do I back up self-hosted Ganymede?
    a: "Back up Ganymede's ganymede-videos volume, which holds every archived video, chat and thumbnail, its PostgreSQL volume (ganymede-db-data) with your users, channels and settings, and its ganymede-config volume, and keep a copy of the DB_PASSWORD, TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET variables. The temp and logs volumes hold only working files. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule; leave room in the bucket for the videos."
screenshots: []
---

Ganymede is a free, open-source, self-hosted Twitch VOD archiver: it saves Twitch past broadcasts, highlights, clips and live streams to your own server with their chat, so they stay after Twitch deletes them. Twitch removes past broadcasts after a set time, about two months at most, depending on the account; Ganymede keeps your copy for as long as you want.

You add the channels to watch, and Ganymede records new live streams as they air and picks up new videos on a schedule. In its web player the chat replays beside the video, and each archive also gets a chat video for use elsewhere. A streamer who teaches cooking live, for example, could keep every past show with its viewer questions, and cut highlights from it months later.

Use it for your own channel or streams you have permission to keep: downloading from Twitch may break Twitch's terms, and streams remain under their owners' copyright.

Files are saved as ordinary video and chat files in one folder per stream, so they remain usable without Ganymede. It runs in any web browser. Cloudgate installs it on a server Cloudgate provides or one you connect, with its database and a secure web address; it needs a lot of disk space, so pick a server with room to grow.
