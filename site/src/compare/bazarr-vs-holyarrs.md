---
app: bazarr
vs: holyarrs
title: "Bazarr vs HolyArrs: subtitles for your library"
description: "Bazarr vs HolyArrs: Bazarr adds subtitles to Sonarr and Radarr; HolyArrs replaces that stack and has subtitles built in. Compare providers, sync and setup."
lede: "Bazarr or HolyArrs depends on whether you keep Sonarr and Radarr: Bazarr is a subtitle add-on for those two apps, while HolyArrs replaces them, and Bazarr, with one app that has subtitles built in. Bazarr suits people who already run Sonarr and Radarr and want the widest choice of subtitle sites. HolyArrs suits people starting fresh, or tired of running six apps, who want subtitles to come with the rest."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; you pay only for the server"
  - label: Hosting
    app: "Self-hosted on Windows, Linux, macOS, Raspberry Pi or Docker"
    vs: "Self-hosted in Docker on amd64, arm64 or armv7, with NAS guides"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Open source, AGPL-3.0"
  - label: What it needs
    app: "Sonarr and/or Radarr: it only handles titles they manage"
    vs: "A downloader and a media server; it replaces Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr"
  - label: Subtitle sites
    app: "About 60 providers, from OpenSubtitles.com to regional and anime sites"
    vs: "10 built-in sites, including OpenSubtitles.com, SubDL, Gestdown and Podnapisi, plus plugins"
  - label: Sync
    app: "Syncs subtitles to the audio with ffsubsync"
    vs: "Shifts timing by up to 10 minutes and changes frame rate; does not listen to the audio"
  - label: Translation
    app: "Google Translate by default, or Gemini or a Lingarr server"
    vs: "Your own translator: an AI service with the OpenAI chat API, or Lingarr"
  - label: Maturity
    app: "Years of releases; version 1.6.2 came out in September 2026"
    vs: "First release in November 2026, with frequent releases since"
chooseApp:
  - "You already run Sonarr and Radarr and want to keep them."
  - "You want the most subtitle sites: Bazarr lists about 60 providers, including many regional and anime sites."
  - "You want subtitles synced to the audio track with ffsubsync, or made with Whisper when no site has them."
  - "You want a subtitle tool with a long track record."
chooseVs:
  - "You want one app instead of six: HolyArrs handles TV, films, music, indexers, requests and subtitles in one place."
  - "You are starting a media setup from scratch and don't want to run Sonarr and Radarr at all."
  - "You want subtitle choices made per title alongside quality rules, requests and the calendar, with one login."
  - "The ten built-in subtitle sites cover your languages."
moving: "Moving from Bazarr to HolyArrs usually means moving off Sonarr and Radarr too. In HolyArrs, open Settings > Import from other apps and add Bazarr, Sonarr and Radarr with their addresses and API keys. From Bazarr, HolyArrs brings over your default subtitle languages; from Sonarr and Radarr, your library folders, titles, quality profiles and download clients. Subtitle site logins, tags and history stay behind, so enter your site accounts again. HolyArrs only reads the old apps, so you can run both until you trust it. If you keep Sonarr and Radarr, there is nothing to move: Bazarr stays the subtitle tool, and HolyArrs' old-app API lets Bazarr keep working against HolyArrs if you switch later."
faq:
  - q: Is Bazarr better than HolyArrs for subtitles?
    a: "Bazarr has more subtitle options than HolyArrs: about 60 providers, audio-based sync with ffsubsync and Whisper as a fallback. HolyArrs has 10 built-in subtitle sites and timing fixes, but it also replaces Sonarr, Radarr and the rest, so it is better if you want one app for everything."
  - q: Is Bazarr free?
    a: "Yes. Bazarr is free and open source under the GPL-3.0 licence, and HolyArrs is free under the AGPL-3.0 licence. Some subtitle sites need an account, such as OpenSubtitles.org for VIP users. To run Bazarr you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Bazarr work without Sonarr or Radarr?
    a: "No. Bazarr only manages the series and films that Sonarr and Radarr index, and its Series and Movies pages stay hidden until you connect one of them. HolyArrs needs neither, because it manages TV and films itself."
  - q: Does HolyArrs replace Bazarr?
    a: "Yes, for most people. HolyArrs finds subtitles in the languages you choose, with forced and hearing-impaired options, translation and timing fixes. It can import Bazarr's default languages, and its old-app API keeps tools that talk to Bazarr working."
  - q: Can I use Bazarr with HolyArrs?
    a: "Yes. HolyArrs has an old-app API that, once turned on, lets Bazarr, Seerr, Prowlarr, Unpackerr and Homepage keep working against it. That lets you keep Bazarr's wider choice of subtitle sites while HolyArrs handles the rest."
sources:
  - title: Bazarr on GitHub (README, v1.6.2)
    url: https://github.com/morpheus65535/bazarr/blob/v1.6.2/README.md
  - title: Bazarr
    url: https://www.bazarr.media/
  - title: HolyArrs on GitHub (README, 1.3.32)
    url: https://github.com/HolyArrs/HolyArrs/blob/1.3.32/README.md
  - title: HolyArrs subtitles
    url: https://docs.holyarrs.com/library/subtitles/
  - title: HolyArrs subtitle scoring and sites
    url: https://docs.holyarrs.com/library/subtitle-scoring/
  - title: HolyArrs
    url: https://holyarrs.com/
---

### Add-on or all-in-one

This is the choice that decides most setups. Bazarr is a companion to Sonarr (TV) and Radarr (films). It learns about your episodes and films from them, then finds subtitles for the files they manage. It does not scan your disks by itself, so without Sonarr or Radarr it has nothing to work on. Neither has a template on Cloudgate, so Bazarr is for people who already run them.

[HolyArrs](../../templates/holyarrs/) does the jobs of Sonarr, Radarr, Lidarr, Prowlarr, Bazarr and Seerr in one app. It finds and requests titles, picks releases, sends them to your downloader, fetches subtitles and files the result. Subtitles are one part of it, not a separate tool.

### Subtitle sites and languages

Bazarr lists about 60 subtitle providers, among them OpenSubtitles.com, Addic7ed, Gestdown, SubDL, Titlovi, YIFY Subtitles and many regional and anime sites, plus subtitles already inside the video file. It supports 184 languages. Some providers need an account, and OpenSubtitles.org is for VIP users only.

HolyArrs has 10 built-in subtitle sites: OpenSubtitles.com, subdl, Gestdown, Titlovi, Podnapisi, NapiProjekt, Napisy24, Assrt, TVsubtitles and Addic7ed, and plugins can add more. You set up to 10 default languages and can change them per title.

Both let you ask for forced subtitles (foreign speech and signs only) or hearing-impaired ones, search by hand and pick a result.

### Sync, translation and clean-up

Bazarr syncs subtitles to the audio with ffsubsync, so a subtitle that drifts gets lined up with the speech. It can translate a subtitle into another language with Google Translate, Gemini or a [Lingarr](../../templates/lingarr/) server, and it can fall back to Whisper speech recognition, through a separate service, when no site has a file. It replaces a subtitle when a better one turns up.

HolyArrs fixes timing by shifting a subtitle by up to 10 minutes or changing its frame rate, but it does not listen to the audio. It translates through a translator you bring: an AI service that uses the OpenAI chat API, or Lingarr. It can also clean SRT files, removing ads, hearing-impaired text and formatting tags.

### Maturity and support

Bazarr has been around for years, and its stable releases are infrequent: version 1.6.2 came out in September 2026, with a long beta line since. HolyArrs is new. Its first release came in November 2026, it has shipped more than 30 releases since, and one main maintainer writes most of it.

### Bazarr and HolyArrs pricing

As of December 2026, both are free and open source with no paid edition. Bazarr uses the GPL-3.0 licence and takes donations through PayPal. HolyArrs uses the AGPL-3.0 licence and is funded by donations and sponsors. Your cost is the server, and with Bazarr, the servers for Sonarr and Radarr too.
