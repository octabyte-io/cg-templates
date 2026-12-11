---
app: lingarr
vs: bazarr
vsUrl: https://www.bazarr.media/
title: "Lingarr vs Bazarr: subtitle translation compared"
description: "Lingarr vs Bazarr: Lingarr translates the subtitles you have into your languages; Bazarr finds and downloads subtitles. Compare jobs, services and setup."
lede: "Lingarr or Bazarr depends on whether subtitles exist in your language: Bazarr finds and downloads subtitles from about 60 subtitle sites, while Lingarr translates the subtitles you already have into other languages, automatically and with the service you choose. Bazarr suits anyone whose languages are covered by subtitle sites. Lingarr suits people who need a language those sites don't offer, and the two often run side by side."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; paid translation services bill you for your own key"
    vs: "Free, with no paid edition; some subtitle sites need an account"
  - label: Hosting
    app: "Self-hosted in Docker"
    vs: "Self-hosted on Windows, Linux, macOS, Raspberry Pi or Docker"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Open source, GPL-3.0"
  - label: Main job
    app: "Translates existing subtitle files into the languages you choose"
    vs: "Finds, downloads and upgrades subtitles from about 60 subtitle sites"
  - label: Translation
    app: "LibreTranslate, local AI through Ollama, DeepL, OpenAI, Anthropic, Gemini, Google, Microsoft and more"
    vs: "Google Translate by default, or Gemini or a Lingarr server"
  - label: Automation
    app: "Translates on a schedule or when Radarr or Sonarr adds a title"
    vs: "Searches for missing subtitles on its own; translation is an action you start"
  - label: Sync to audio
    app: "None"
    vs: "Syncs subtitles to the audio with ffsubsync"
  - label: What it needs
    app: "Radarr or Sonarr, a translation service and the same media files"
    vs: "Sonarr or Radarr and the same media files"
chooseApp:
  - "Subtitle sites don't have your language, but English or another subtitle is there to translate."
  - "You want a whole library translated on a schedule, or each new episode as soon as it arrives."
  - "You want to choose the translation service, from a free LibreTranslate or local AI model to DeepL or OpenAI, with backups if one fails."
  - "You want a queue and statistics showing what was translated, by service and language."
chooseVs:
  - "Subtitles in your languages exist: a downloaded subtitle written by people is usually better than a machine translation."
  - "You want subtitles found and kept up to date across about 60 sites, and swapped for better matches."
  - "You want subtitles synced to the audio, or made with Whisper when no site has them."
  - "An occasional translation with Google Translate or Gemini is enough, so one app covers it."
moving: "There is little to move, because Lingarr and Bazarr do different jobs. Keep Bazarr fetching subtitles, and add Lingarr for the languages subtitle sites don't cover: connect it to the same Radarr and Sonarr, let it see the same media folders, choose a translation service and set your source and target languages. Bazarr can also send its translations to Lingarr: in Bazarr's translator settings, choose Lingarr and enter its address. Nothing in Bazarr's history or settings needs to come across."
faq:
  - q: Is Lingarr better than Bazarr?
    a: "Lingarr is better than Bazarr at translating subtitles: it works through a whole library on a schedule, with many translation services and fallbacks. Bazarr is better at finding subtitles, with about 60 subtitle sites and audio sync, and for most languages a downloaded subtitle beats a machine translation."
  - q: Is Lingarr free?
    a: "Yes. Lingarr is free and open source under the AGPL-3.0 licence, and Bazarr is free under the GPL-3.0 licence. LibreTranslate and local AI models cost nothing to use with Lingarr, while DeepL, OpenAI and similar services bill your own account. To run Lingarr you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Lingarr replace Bazarr?
    a: "No. Lingarr translates subtitles you already have but doesn't find or download any, while Bazarr downloads them from subtitle sites. Most people who use Lingarr keep Bazarr to fetch the subtitle that Lingarr then translates."
  - q: Can Bazarr translate subtitles without Lingarr?
    a: "Yes. Bazarr can translate a subtitle with Google Translate by default, or with Gemini, and it can use a Lingarr server as its translator. Lingarr adds automatic translation of the whole library and many more services."
  - q: Do Lingarr and Bazarr both need Radarr and Sonarr?
    a: "Yes, in practice. Both Lingarr and Bazarr learn about your films and series from Radarr and Sonarr and must see the same media files. This catalogue has no Radarr or Sonarr template, so both are for people who already run them."
sources:
  - title: Lingarr on GitHub (README)
    url: https://github.com/lingarr-translate/lingarr
  - title: Lingarr documentation
    url: https://lingarr.com/docs
  - title: Bazarr on GitHub (README)
    url: https://github.com/morpheus65535/bazarr
  - title: Bazarr translator settings (source)
    url: https://github.com/morpheus65535/bazarr/blob/master/bazarr/app/config.py
  - title: Bazarr
    url: https://www.bazarr.media/
---

### Two different jobs

Bazarr is a subtitle finder. It checks every film and episode Sonarr and Radarr know about, searches the subtitle sites you turn on and downloads what's missing in your languages, then swaps a subtitle for a better match when one turns up.

Lingarr is a subtitle translator. It looks at the subtitles already next to each video and translates them into the languages you choose. It doesn't search subtitle sites at all. A Dutch household, for example, could let Bazarr fetch an English subtitle and Lingarr turn it into Dutch overnight.

### Price

Both are free and open source with no paid edition: Lingarr under the AGPL-3.0 licence and Bazarr under the GPL-3.0 licence. Your cost is the server.

The extra cost with Lingarr is the translation service. LibreTranslate, which you run yourself, and local AI models through Ollama cost nothing to use. DeepL, OpenAI, Anthropic, Gemini and other paid services bill your own account. With Bazarr, some subtitle sites need a free account, and OpenSubtitles.org works only for its paying VIP members.

### Translation

Lingarr works with LibreTranslate, local AI models through Ollama or any OpenAI-compatible service, DeepL, OpenAI, Anthropic, Gemini, DeepSeek, Mistral, xAI, Google, Bing, Yandex and Microsoft. You set a main service and backups it tries in order. It translates on a schedule in your time zone, or as soon as Radarr or Sonarr adds a film or episode, and you can include or leave out each title. It can pull text subtitles out of the video file first; picture-based subtitles such as PGS are skipped.

Bazarr translates a subtitle when you start it, with Google Translate by default, or with Gemini or a Lingarr server. It also syncs subtitles to the audio with ffsubsync and can make subtitles with Whisper, through a separate service, when no site has one.

### Setup

Both need Radarr or Sonarr, which this catalogue doesn't include, and must see the same media files. Lingarr also needs a translation service: LibreTranslate isn't part of its template, so deploy it from the catalogue or use another service. Machine translation quality depends on the service you pick.
