---
tagline: A self-hosted comic book manager that fills and sorts your library.
category: reading
ease: some-setup
easeNote: Sign in as admin, add your free ComicVine API key under Settings, General, then add your first volume.
license: GPL-3.0-only
title: "Kapowarr: self-hosted Sonarr for comic books"
goodFor: Comic collectors who want their comic folders filled, renamed and sorted automatically, often next to a reader such as Kavita or Komga
features:
  - title: Add a series from ComicVine
    text: Search ComicVine for a volume, choose whether to monitor it, and Kapowarr lists every issue with its title and release date.
  - title: Fetch missing issues
    text: One click searches for every missing issue you monitor, and a regular check picks up new issues as they become available.
  - title: Choose a download yourself
    text: Manual Search lists the results for a volume or an issue so you can pick the one you want.
  - title: Rename and sort files
    text: Files and folders are renamed to a pattern you set, such as series name, year and issue number.
  - title: Convert and unpack archives
    text: Kapowarr can turn CBR files into CBZ by your preference and split archives that hold several issues.
  - title: Import the comics you already have
    text: Library Import scans your folders, suggests a ComicVine match for each file, and lets you correct it before importing.
  - title: Handle trades and one-shots
    text: Trade paperbacks, one-shots, hardcovers and omnibus editions are recognised as their own kind of volume.
  - title: Use direct downloads or torrents
    text: Built-in support covers direct downloads and services such as Mega, MediaFire and Pixeldrain, and you can connect qBittorrent or Transmission.
faq:
  - q: Is Kapowarr free?
    a: Yes, Kapowarr is free and open source under the GPL-3.0 licence, with no paid plan or paid features. You pay only for your server, and the ComicVine account it needs is free.
  - q: Does Kapowarr need a ComicVine API key?
    a: Yes. Kapowarr gets its series and issue details from ComicVine, so you need a free ComicVine account and its API key. Paste the key into Settings, General before you add your first volume.
  - q: How do I sign in to Kapowarr the first time?
    a: Sign in with the username admin and the password Cloudgate shows for the app. Kapowarr has no login out of the box, so Cloudgate turns its login on at the first start and adds the comics folder as your root folder.
  - q: Can I read comics in Kapowarr?
    a: No, Kapowarr manages and downloads your comics but has no reader. Pair it with a reading server such as Kavita or Komga pointed at the same comic files; this template doesn't connect one for you.
  - q: Can I import my existing comic collection into Kapowarr?
    a: Yes. Library Import scans your root folder for files Kapowarr doesn't know yet, proposes a ComicVine match for each, and lets you import them as they are or import and rename them. Big imports can be slow because ComicVine limits how fast it answers.
  - q: Is Kapowarr a good alternative to Mylar3?
    a: Yes, for many collectors. Both are free, open-source comic downloaders; Kapowarr has the familiar Sonarr-style screens and uses direct downloads and torrents, while Mylar3 also supports Usenet and has weekly pull lists and story arcs. If you rely on Usenet, Mylar3 is the better fit.
  - q: How do I back up self-hosted Kapowarr?
    a: "Back up Kapowarr's database volume (kapowarr-db), which holds your settings, library, login and queue, and the comics volume (kapowarr-comics), which holds your files; the downloads volume (kapowarr-downloads) only holds files on their way in. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/library.webp
    alt: "Kapowarr's Volumes page in poster view with eight sample comic volumes, such as The Copper Fox, Harbor Lights and Night Ferry, each with a coloured cover, a bar of downloaded issues out of the total, its year and whether it is monitored, totals of 8 volumes, 132 issues and 103 downloaded below, and the side menu with Volumes, Add Volume, Library Import, Activity, Settings and System"
    caption: "Your comic library at a glance, with how many issues of each volume you have."
  - src: screenshots/volume.webp
    alt: "A Kapowarr volume page for The Copper Fox (2019) with its cover, year, volume number, size and folder, a description, buttons for Refresh & Scan, Search Monitored, Manual Search, Preview Rename and Preview Convert, and a table of issues with titles, release dates, a tick or cross for downloaded, and a search button per issue"
    caption: "Each volume lists its issues, which ones you have, and buttons to search for the rest."
  - src: screenshots/media-management-settings.webp
    alt: "Kapowarr's Settings, Media Management page, File Naming section, with renaming of downloaded files turned on, a volume folder pattern of series name, volume number and year, file name patterns for issues and special versions, the list of variables you can use, and issue number padding"
    caption: "Set how Kapowarr names your comic folders and files."
  - src: screenshots/download-clients.webp
    alt: "Kapowarr's Settings, Download Clients page listing the built-in clients Mega, MediaFire, WeTransfer, Pixeldrain and GetComics, a button to add a torrent client, and an empty Remote Path Mappings table"
    caption: "Built-in download services, plus a place to connect a torrent client."
---

Kapowarr is a free, open-source, self-hosted comic book library manager, often called Sonarr for comics: you choose the series you collect, and it downloads the missing issues, then renames and sorts them into a tidy library on your own server. It replaces tracking new releases and filing comic files by hand.

You add a volume by searching ComicVine, and Kapowarr lists every issue, shows which ones you already have, and fetches the rest. Files are renamed to your own pattern, CBR files can be turned into CBZ, and trade paperbacks and one-shots are recognised. A collector following a dozen ongoing series, for example, could have each new issue added to the right folder, named the same way as the rest, without checking release lists every week.

Kapowarr is a manager, not a reader: open your comics with a reading server such as [Kavita](/templates/kavita/) or [Komga](/templates/komga/) pointed at the same files. If you already have a collection, Library Import matches your files to ComicVine and can rename them. It works in any web browser and has no phone app.

Cloudgate installs Kapowarr on a server Cloudgate provides or one you connect, turns on its login, sets up a comics folder and gives it a secure web address. Sign in as admin, then add your free ComicVine API key under Settings, General.
