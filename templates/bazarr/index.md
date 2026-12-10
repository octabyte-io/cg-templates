---
tagline: Automatic subtitles for the films and series in Sonarr and Radarr.
category: media
ease: some-setup
easeNote: Sign in as admin, choose your subtitle languages and sites, then connect your own Sonarr and Radarr, which this catalogue doesn't include.
license: GPL-3.0-only
goodFor: Households already running Sonarr and Radarr who want subtitles in their languages found and kept up to date
features:
  - title: Find missing subtitles on its own
    text: Bazarr checks every film and episode Sonarr and Radarr know about and downloads subtitles that are missing in your languages.
  - title: Choose languages per film or series
    text: Language profiles hold one or more of 184 languages, with options for forced-only or hearing-impaired subtitles.
  - title: Upgrade to a better match
    text: When a subtitle that fits the file better turns up, Bazarr replaces the one it downloaded earlier.
  - title: Search about 60 subtitle sites
    text: Turn on the sites you like, such as OpenSubtitles.com, Addic7ed, YIFY Subtitles or SubDL, and it searches them all.
  - title: Pick a subtitle yourself
    text: Search by hand or upload your own file when you want a particular version.
  - title: Sync and translate subtitles
    text: Bazarr can shift a subtitle to match the film's audio and translate it into another language.
  - title: Use subtitles already in the file
    text: It spots subtitle tracks already inside your video files and can use them instead of downloading new ones.
  - title: Keep a history and get notified
    text: See what was downloaded, from which site and when, get notifications, and refresh Plex or Jellyfin libraries.
faq:
  - q: Is Bazarr free?
    a: Yes, Bazarr is free and open source under the GPL-3.0 licence, with no paid plan or paid features. Some subtitle sites it uses need a free account, and OpenSubtitles.org works only for its paying VIP members.
  - q: Do I need Sonarr or Radarr to use Bazarr?
    a: Yes. Bazarr adds subtitles only to the series and films that Sonarr and Radarr manage, and it doesn't scan your folders on its own. This catalogue has no Sonarr or Radarr template, so Bazarr is for people who already run them and can let Bazarr see the same media files.
  - q: How do I sign in to Bazarr the first time?
    a: Sign in with the username admin and the password Cloudgate shows for the app. Bazarr has no login out of the box, so Cloudgate turns its login form on at the first start; you can change the password later in Bazarr's security settings.
  - q: Which subtitle sites does Bazarr use?
    a: Bazarr can search about 60 subtitle sites, including OpenSubtitles.com, Addic7ed, YIFY Subtitles, SubDL, TVSubtitles and Titlovi. You choose which ones to turn on, and some need an account with that site.
  - q: Can Bazarr sync or translate subtitles?
    a: Yes, Bazarr can shift a subtitle's timing to match the film's audio, and it can translate subtitles into another language, using Google Translate by default.
  - q: Does Bazarr work with Plex and Jellyfin?
    a: Yes. Bazarr saves subtitles next to your video files, where Plex, Jellyfin, Emby or Kodi pick them up, and it can ask Plex or Jellyfin to refresh their libraries after a download.
  - q: How do I back up self-hosted Bazarr?
    a: "Back up Bazarr's config volume (bazarr-config), which holds its settings, language profiles, history and login, and keep a copy of the ADMIN_PASSWORD variable. The movie and TV volumes (bazarr-movies and bazarr-tv) hold your media and its subtitles. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/language-profiles.webp
    alt: "Bazarr's Settings, Languages page with a table of language profiles, one named English and Spanish with EN and ES tags and one named French (forced only) with an FR forced tag, an Add New Profile button, options to pick a profile automatically from Sonarr and Radarr tags, and the settings sidebar listing Library, Integrations, Languages, Providers, Subtitles, Notifications and Application"
    caption: "Language profiles decide which subtitle languages each film or series gets."
  - src: screenshots/subtitle-providers.webp
    alt: "Bazarr's Settings, Providers page with five subtitle sites turned on as cards, Gestdown (Addic7ed proxy), YIFY Subtitles, Embedded Subtitles, SubDL and TVSubtitles, a card to add another, and tabs for Translation, Protection, Metadata and Advanced"
    caption: "Turn on the subtitle sites Bazarr should search."
  - src: screenshots/subtitle-settings.webp
    alt: "Bazarr's Settings, Subtitles page showing where subtitle files are saved, next to the video file, the hearing-impaired file extension, re-encoding to UTF-8, and how to handle subtitles already inside video files, with options to ignore PGS, VobSub or ASS tracks"
    caption: "Choose where subtitles are saved and how Bazarr treats subtitles already in your files."
---

Bazarr is a free, open-source, self-hosted subtitle manager that works alongside Sonarr and Radarr: it finds and downloads subtitles for your films and series in the languages you choose, and swaps them for better ones when they turn up. It replaces searching subtitle websites by hand for every new episode.

You create language profiles, such as English and Spanish, or French for foreign-language scenes only, and turn on the subtitle sites Bazarr should search. Bazarr then checks every title Sonarr and Radarr know about, downloads what's missing, and can sync a subtitle to the audio or translate it. A family that watches in two languages, for example, could have every new episode arrive with English and Spanish subtitles, ready to pick from on the TV.

Bazarr needs Sonarr or Radarr, which aren't in this catalogue: it learns about your films and series from them and must see the same media files. Subtitles are saved next to the video files, so Plex, Jellyfin, Emby and Kodi show them.

Cloudgate installs Bazarr on a server Cloudgate provides or one you connect, turns on its login and gives it a secure web address. Sign in as admin, then connect Sonarr and Radarr in Bazarr's settings.
