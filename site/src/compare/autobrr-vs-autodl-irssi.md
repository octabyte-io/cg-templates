---
app: autobrr
vs: autodl-irssi
vsName: autodl-irssi
vsUrl: https://autodl-community.github.io/autodl-irssi/
title: "autobrr vs autodl-irssi: web app or irssi plugin"
description: "autobrr vs autodl-irssi: both grab private tracker IRC announces for free. autobrr is a web app with more clients; autodl-irssi is an irssi plugin."
lede: "autobrr and autodl-irssi both watch private trackers' IRC announce channels and grab matching releases for free, and the difference is how you run them: autobrr is a web app with feeds, Usenet and many download clients, while autodl-irssi is a Perl plugin for the irssi IRC client, set up in a text file. autobrr suits most new setups and anyone using qBittorrent or Sonarr and Radarr. autodl-irssi suits people with a working irssi and rTorrent setup they want to keep."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; runs wherever you run irssi"
  - label: Hosting
    app: "On a server, in Docker or as a binary for Linux, FreeBSD, macOS or Windows"
    vs: "Inside irssi built with Perl support, on a machine you manage"
  - label: Source code
    app: "Open source, GPL-2.0 or later"
    vs: "Open source, Mozilla Public License 1.1"
  - label: How you set it up
    app: "A web interface in any browser, on a computer or phone"
    vs: "A config file (autodl.cfg), or the autodl plugin inside ruTorrent"
  - label: Sources
    app: "IRC announces from 100+ trackers, plus RSS, Torznab and Newznab feeds"
    vs: "IRC announces, with tracker definitions kept in the autodl-trackers repository"
  - label: Where matches go
    app: "qBittorrent, Deluge, rTorrent, Transmission, Porla, aria2, SABnzbd, NZBGet, the *arr apps, watch folders, scripts, webhooks"
    vs: "rTorrent, uTorrent WebUI, a watch directory, FTP or a command you choose"
  - label: Latest release
    app: "v1.92.0, December 2026"
    vs: "v2.6.1, October 2019, per its changelog"
chooseApp:
  - "You want to build and test filters in a web page and see in the logs why each release matched or was rejected."
  - "You use qBittorrent, Deluge, Transmission or a Usenet downloader, which autobrr supports directly."
  - "You want to send releases to Sonarr, Radarr, Lidarr or Readarr so they decide what to keep."
  - "You also want RSS, Torznab or Newznab feeds for trackers and indexers that don't announce on IRC."
  - "You want a project with regular releases: autobrr v1.92.0 came out in December 2026."
chooseVs:
  - "You already run irssi and rTorrent with ruTorrent, and your autodl-irssi filters work as they are."
  - "You prefer to keep everything in one text config file and an IRC client you already use."
  - "You want autodl-irssi's long list of music filters, such as formats, bitrates, media, cue, log and log scores."
  - "You don't want another always-on web service to run and secure."
moving: "Your tracker accounts stay the same: in autobrr you add each tracker as an indexer with the same IRC details and passkey or key you gave autodl-irssi. autobrr's Import Filter accepts autobrr filter JSON and autodl-irssi .tracker configs, but autobrr's docs list no import of the filters in autodl.cfg, so plan to recreate those in autobrr's filter editor. Most options have a direct match, such as release names with wildcards or regex, release groups, resolutions, sources, sizes and freeleech. If you use rTorrent, point autobrr at the same client, then stop autodl-irssi so both don't grab the same release."
faq:
  - q: Is autobrr better than autodl-irssi?
    a: "autobrr is better than autodl-irssi for most new setups: it has a web interface, RSS and Usenet feeds, direct support for qBittorrent, Deluge and Transmission, Sonarr and Radarr, and regular releases. autodl-irssi is a fine choice if you already run it with irssi and rTorrent and it does what you need."
  - q: Is autobrr free?
    a: "Yes. autobrr is free and open source under the GPL-2.0-or-later licence, with no paid edition, and autodl-irssi is free under the Mozilla Public License 1.1. To run autobrr you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: What is a good autodl-irssi alternative?
    a: "autobrr is the autodl-irssi alternative built for the same job: it watches private trackers' IRC announce channels and grabs releases that match your filters, and it describes itself as the modern autodl-irssi replacement. Unlike autodl-irssi, autobrr runs as a web app, also reads RSS, Torznab and Newznab feeds, and sends releases to qBittorrent, Sonarr, Radarr and Usenet downloaders."
  - q: Is autodl-irssi still maintained?
    a: "The latest entry in the autodl-irssi changelog is v2.6.1, released in October 2019, though its community repository and tracker files remain on GitHub. autobrr, which describes itself as the modern autodl-irssi replacement, released v1.92.0 in December 2026."
  - q: Can I import my autodl-irssi setup into autobrr?
    a: "Partly. autobrr's Import Filter accepts autodl-irssi .tracker configs as well as autobrr filter JSON, but autobrr's docs describe no import of the filters in autodl-irssi's autodl.cfg, so you recreate those filters in autobrr. Your tracker accounts and download client carry over unchanged."
  - q: Does autobrr work with rTorrent and ruTorrent like autodl-irssi?
    a: "Yes. autobrr sends releases to rTorrent, the client behind ruTorrent, just as autodl-irssi does. autobrr is configured in its own web interface, while autodl-irssi can be configured through the autodl plugin inside ruTorrent."
sources:
  - title: autobrr on GitHub (README, v1.92.0)
    url: https://github.com/autobrr/autobrr/blob/v1.92.0/README.md
  - title: autobrr v1.92.0 release
    url: https://github.com/autobrr/autobrr/releases/tag/v1.92.0
  - title: autobrr introduction
    url: https://autobrr.com/introduction
  - title: autobrr filters
    url: https://autobrr.com/filters
  - title: autodl-irssi documentation
    url: https://autodl-community.github.io/autodl-irssi/
  - title: autodl-irssi installation
    url: https://autodl-community.github.io/autodl-irssi/installation/
  - title: autodl-irssi actions
    url: https://autodl-community.github.io/autodl-irssi/configuration/actions/
  - title: autodl-irssi filter options
    url: https://autodl-community.github.io/autodl-irssi/configuration/filter/
  - title: autodl-irssi changelog
    url: https://autodl-community.github.io/autodl-irssi/changelog/
  - title: autodl-irssi source (licence header)
    url: https://github.com/autodl-community/autodl-irssi/blob/master/autodl-irssi.pl
  - title: autodl-rutorrent plugin
    url: https://github.com/autodl-community/autodl-rutorrent
---

### Web app or IRC client plugin

This decides most choices. autobrr is one small service with a web interface. It connects to the trackers' IRC networks itself, and you add trackers, download clients and filters in a browser, on a computer or a phone. Its pages show stats, recent activity, release history and logs that explain why each release matched or was rejected.

autodl-irssi is a Perl script that runs inside the irssi IRC client. Its installation guide asks for irssi built with Perl support and several Perl modules, then a copy of the script in irssi's autorun folder. You configure it in a text file, `~/.autodl/autodl.cfg`, or through the autodl-rutorrent plugin, which lets you monitor and configure autodl-irssi from inside ruTorrent.

### Filters in autobrr and autodl-irssi

Both filter announces on the same kinds of things: release names with wildcards or regular expressions, release groups, resolutions, sources, codecs, sizes, seasons and episodes, and freeleech. autobrr's README says its regex filtering works like autodl-irssi's.

autodl-irssi's docs list a long set of music options (artists, albums, release types, formats, bitrates, media, cue, log and log scores) and options for uploaders and tags. autobrr filters can also be exported as JSON and shared, and imported again in its web interface.

### Download clients, *arr apps and feeds

autodl-irssi's actions send a match to rTorrent, to uTorrent's WebUI, to a watch directory, to an FTP server or to a command you choose. Other clients can be reached through a watch directory or a command.

autobrr sends matches straight to qBittorrent, Deluge, rTorrent, Transmission, Porla and aria2, to SABnzbd and NZBGet for Usenet, and to Sonarr, Radarr, Lidarr, Readarr, Whisparr and Sportarr, which then decide whether to take the release. It also reads RSS, Torznab and Newznab feeds for trackers and indexers that don't announce on IRC, and sends alerts to Discord, Telegram, ntfy and others.

### Updates and support for autobrr and autodl-irssi

As of December 2026, autobrr's latest release is v1.92.0. The latest entry in autodl-irssi's changelog is v2.6.1, from October 2019, a fix for newer Net::SSLeay versions. autodl-irssi's tracker definitions live in a separate autodl-trackers repository, and its community gives help in an IRC channel.

### autobrr and autodl-irssi pricing

Both are free and open source with no paid edition. autobrr uses the GPL-2.0-or-later licence and is funded by donations; autodl-irssi uses the Mozilla Public License 1.1. Either way your cost is the machine it runs on. autobrr is a lightweight Go service; autodl-irssi runs inside an irssi session that you keep open.
