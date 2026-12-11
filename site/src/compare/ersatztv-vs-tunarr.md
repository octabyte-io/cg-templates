---
app: ersatztv
vs: tunarr
vsName: Tunarr
vsUrl: https://tunarr.com
title: "ErsatzTV vs Tunarr: your own live TV channels"
description: "ErsatzTV vs Tunarr: both are free, Zlib-licensed apps that turn your films and shows into live TV channels. Compare scheduling, sources, players and setup."
lede: "ErsatzTV and Tunarr both turn the films and shows you own into free live TV channels with a programme guide, and the main difference is how you build a schedule: ErsatzTV adds YAML and Python scripted schedules, while Tunarr is built around slot tools such as time slots and block shuffle. ErsatzTV suits people who want scripted control and a ready Cloudgate template. Tunarr suits former dizqueTV users who like slot-based scheduling."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; sponsorship on GitHub; you pay only for the server"
  - label: Hosting
    app: "Self-hosted: Docker, or packages for Windows, macOS and Linux; a Cloudgate template"
    vs: "Self-hosted: Docker, or binaries for Windows, macOS and Linux; Unraid and Proxmox guides"
  - label: Source code
    app: "Open source, Zlib"
    vs: "Open source, Zlib"
  - label: Media sources
    app: "Plex, Jellyfin, Emby and local folders with NFO metadata"
    vs: "Plex, Jellyfin, Emby and local folders"
  - label: Scheduling
    app: "Classic, block, sequential (YAML) and scripted (Python) schedules, plus dizqueTV JSON import"
    vs: "Time slots, slot editor, block and cyclic shuffle, slot linking and mid-roll breaks"
  - label: Watching
    app: "HDHomeRun tuner for Plex, Jellyfin and Emby; M3U and XMLTV for IPTV apps"
    vs: "HDHomeRun tuner for Plex, Jellyfin and Emby; M3U and XMLTV for IPTV apps"
  - label: Hardware transcoding
    app: "NVENC, QSV, VAAPI, AMF, VideoToolbox and Vulkan"
    vs: "NVENC, VAAPI, Intel QuickSync and VideoToolbox"
  - label: Coming from dizqueTV
    app: "Imports a dizqueTV schedule as JSON"
    vs: "Started as a fork of dizqueTV and can take over a dizqueTV config folder"
chooseApp:
  - "You want the most ways to build a channel: fixed times, blocks, YAML sequences or a Python script."
  - "You want filler presets that pad each programme to the half hour with trailers or old adverts, like real TV."
  - "You use AMD or Vulkan hardware for transcoding, which ErsatzTV lists and Tunarr's docs do not."
  - "You want to deploy it in a few clicks with Cloudgate, behind a password, with a second address for uploading videos."
chooseVs:
  - "You are moving from dizqueTV: Tunarr began as a fork of it and can take over its config folder."
  - "You prefer slot-based tools such as time slots, block shuffle, cyclic shuffle and slot linking."
  - "You run Unraid or Proxmox: Tunarr documents both, with a helper script for a Proxmox LXC."
  - "You feed IPTV tools such as Dispatcharr, Threadfin or xTeVe, which Tunarr names in its docs."
moving: "There is no one-click move from Tunarr to ErsatzTV. Point ErsatzTV at the same Plex, Jellyfin or Emby server, or the same local folders, and it reads the same films and shows with their posters and descriptions. Then recreate each channel with its number and logo, and rebuild its schedule in ErsatzTV. If your channels still live in dizqueTV, ErsatzTV can import a dizqueTV schedule as JSON. Finally, swap the tuner or M3U and XMLTV addresses in Plex, Jellyfin, Emby or your IPTV app for ErsatzTV's. Tunarr's slot settings, filler lists and watch progress do not carry over."
faq:
  - q: Is ErsatzTV better than Tunarr?
    a: "Neither ErsatzTV nor Tunarr is better for everyone. ErsatzTV is the better pick if you want many scheduling styles, including YAML and Python scripts, and detailed filler. Tunarr is the better pick if you come from dizqueTV or like slot-based scheduling tools."
  - q: Is ErsatzTV free?
    a: "Yes. ErsatzTV is free and open source under the Zlib licence, with no paid edition, and Tunarr is free under the same licence. To run ErsatzTV you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Do ErsatzTV and Tunarr work with Plex and Jellyfin?
    a: "Yes, both do. ErsatzTV and Tunarr read films and shows from Plex, Jellyfin, Emby or local folders, and both appear in Plex, Jellyfin and Emby as an HDHomeRun live TV tuner. Both also publish an M3U channel list and an XMLTV guide for IPTV apps such as TiviMate or VLC."
  - q: Can I import my Tunarr channels into ErsatzTV?
    a: "No, ErsatzTV has no Tunarr importer, so you recreate your channels and schedules by hand. ErsatzTV can import a dizqueTV schedule as JSON, and it reads the same Plex, Jellyfin, Emby or local libraries Tunarr used."
  - q: Is ErsatzTV or Tunarr a dizqueTV alternative?
    a: "Yes, ErsatzTV and Tunarr are both dizqueTV alternatives. Tunarr began as a fork of dizqueTV and can take over a dizqueTV config folder. ErsatzTV was inspired by dizqueTV and pseudotv-plex and can import a dizqueTV schedule as JSON."
sources:
  - title: Tunarr website and docs
    url: https://tunarr.com/
  - title: Tunarr on GitHub
    url: https://github.com/chrisbenincasa/tunarr
  - title: Tunarr installation
    url: https://tunarr.com/getting-started/installation/
  - title: Tunarr scheduling tools
    url: https://tunarr.com/configure/scheduling/
  - title: Tunarr clients
    url: https://tunarr.com/configure/clients/
  - title: ErsatzTV docs
    url: https://ersatztv.org/docs/
  - title: ErsatzTV README
    url: https://github.com/ErsatzTV/ErsatzTV/blob/v26.15.0/README.md
  - title: ErsatzTV changelog
    url: https://github.com/ErsatzTV/ErsatzTV/blob/v26.15.0/CHANGELOG.md
---

### ErsatzTV and Tunarr pricing

As of December 2026, neither app costs anything. Both are open source under the Zlib licence, with no paid edition and no features kept for a paid plan. ErsatzTV takes donations through GitHub Sponsors and PayPal; Tunarr takes sponsorship on GitHub.

Your cost is the server and the disk for your videos. Live TV means converting video while people watch, so the processor, or a graphics card, sets how many viewers each app can serve at once.

### Building a schedule

This is where the two differ most.

- **ErsatzTV** offers classic schedules (fixed or dynamic start times, shuffle, flood and fixed counts), block schedules, sequential schedules written in YAML and scripted schedules written in Python. It can also import a dizqueTV schedule as JSON. Collections, smart collections built from a search, playlists and Trakt lists feed the schedules.
- **Tunarr** offers time slots for traditional start times, a slot editor with fixed or dynamic slots played in order or at random, block shuffle, cyclic shuffle, slot linking to share episode progress, and tools to replicate or consolidate a schedule. Its library has filler lists, playlists and smart collections.

Both can add filler between programmes. ErsatzTV sets pre-rolls, mid-rolls, post-rolls and padding to the half hour; Tunarr has filler content and mid-roll breaks.

### Watching the channels

The two apps reach the same players. Each pretends to be an HDHomeRun tuner, so Plex, Jellyfin and Emby add it as live TV with a guide. Each also publishes an M3U channel list and an XMLTV guide, so IPTV apps such as TiviMate and VLC can open them. ErsatzTV's docs also name Kodi and Channels; Tunarr's name UHF, Dispatcharr, Threadfin and xTeVe.

### Transcoding and hosting

Both bundle FFmpeg in their Docker images. ErsatzTV lists hardware transcoding with NVENC, QSV, VAAPI, AMF, VideoToolbox and, since version 26.15.0, Vulkan. Tunarr lists NVENC, VAAPI, Intel QuickSync and VideoToolbox; its standalone binaries need an FFmpeg you supply.

Both run in Docker or as apps for Windows, macOS and Linux. Tunarr also documents Unraid and a Proxmox LXC script. ErsatzTV has a Cloudgate template that installs it on your server, puts a password in front of its settings and adds a second address for uploading videos.

### Where each comes from

Tunarr started as a fork of dizqueTV and is close to a full rewrite of it. ErsatzTV was inspired by pseudotv-plex and dizqueTV. The ErsatzTV project now also has a lighter ErsatzTV Next for streaming only; the full app with its web interface and scheduling, which the Cloudgate template installs, is called ErsatzTV Legacy and still gets feature releases.
