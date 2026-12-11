---
app: webtor
vs: put-io
vsUrl: https://put.io/
title: "Webtor vs Put.io: price, apps and privacy"
description: "Webtor vs Put.io: Webtor is free, open source and streams torrents from your own server; Put.io is a paid cloud service. Compare price, apps and speed."
lede: "Webtor or Put.io comes down to who runs the server: self-hosted Webtor is free, open source and fetches and streams torrents on a server you control, while Put.io is a paid cloud service, from $9.99 a month, that does it on its own servers. Webtor suits people who want no subscription and their files kept private. Put.io suits people who want apps for phones and TVs, fast starts and nothing to maintain."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for your server and its disk"
    vs: "No permanent free tier; a $0.99 one-day trial, then plans from $9.99 a month"
  - label: Hosting
    app: "On your own server"
    vs: "Put.io's cloud only"
  - label: Source code
    app: "Open source, MIT licence"
    vs: "Proprietary"
  - label: Storage
    app: "Limited only by your server's disk; Vault saves are unlimited"
    vs: "Set by your plan, shared with family invites"
  - label: Streaming a new torrent
    app: "Your server fetches it from peers, so it plays as fast as the torrent is shared"
    vs: "Put.io's servers fetch it first, then you stream the finished files"
  - label: Phone and TV apps
    app: "None of its own; any browser, plus a Stremio add-on for TVs"
    vs: "iOS, Android, Apple TV, Android TV, Fire TV, Roku, LG and Samsung TVs, Chromecast, AirPlay"
  - label: Other access
    app: "WebDAV, REST API, embeddable player"
    vs: "FTP, WebDAV, API, command-line tool, Kodi add-on, browser extensions"
  - label: Downloads
    app: "One file directly, or the whole torrent as a ZIP"
    vs: "Download or stream files from your account, or mount it as a drive"
chooseApp:
  - "You want no subscription: self-hosted Webtor is free, with no plan and no storage tier beyond your disk."
  - "You want your torrents, library and viewing history on your own server, not another company's."
  - "You want to keep files for good: Vault saves a torrent's content on your server, with no limit but your disk."
  - "You want an open-source tool (MIT licence) you can read, change and audit."
  - "You already watch on a TV through Stremio, which Webtor's add-on plugs into."
chooseVs:
  - "You watch on a phone or TV: Put.io has native apps for iOS, Android, Apple TV, Android TV, Fire TV, Roku and LG and Samsung TVs."
  - "You want a torrent ready fast without waiting on your own server's connection to peers."
  - "You don't want to run a server, look after its disk and bandwidth, or keep it updated."
  - "You also save videos from sites such as YouTube, which Put.io fetches from a pasted page link."
  - "You share with family: Put.io's family invites give each person their own sign-in on one plan."
moving: "There is no import from Put.io into Webtor. Before your Put.io plan ends, download the files you want to keep, through the browser, FTP, WebDAV or rclone; Put.io keeps a lapsed account's files for two weeks and then deletes them. Then sign in to Webtor with the admin password Cloudgate generates, paste the magnet links of the torrents you still want or drop in their .torrent files, and add them to your library or save them to Vault so they stay on your server. To watch on a TV, install Webtor's Stremio add-on. Put.io's apps, family invites and history do not carry over."
faq:
  - q: Is Webtor better than Put.io?
    a: "Webtor is better than Put.io for people who want to stream torrents from their own server with no subscription and no storage plan. Put.io is better for people who want native phone and TV apps, quick starts from its own servers and no server to run."
  - q: Is Webtor free?
    a: "Yes. Self-hosted Webtor is free and open source under the MIT licence, with no subscription tiers and unlimited Vault saves, while Put.io has no permanent free tier. To run Webtor you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Put.io cost compared with Webtor?
    a: "As of December 2026, Put.io offers a $0.99 one-day trial and then plans from $9.99 a month, as monthly or yearly subscriptions or prepaid plans. Self-hosted Webtor has no licence fee; you pay only for the server and disk it runs on."
  - q: Can I move my Put.io files to Webtor?
    a: "Not directly; Webtor has no Put.io import. Download the files you want from Put.io through the browser, FTP, WebDAV or rclone, then add the torrents you still want to Webtor by magnet link or .torrent file and save them to Vault."
  - q: Can I watch Webtor on my TV like Put.io?
    a: "Yes, through Stremio. Webtor's Stremio add-on shows your library on a TV that runs Stremio, but Webtor has no TV or phone app of its own, while Put.io has apps for Apple TV, Android TV, Fire TV, Roku and LG and Samsung TVs."
  - q: Does Webtor start streaming as fast as Put.io?
    a: "Not always. Webtor fetches a new torrent from the people sharing it, so a well-shared torrent starts quickly and an old one streams slowly, while Put.io's servers fetch the torrent before you watch. A torrent saved to Webtor's Vault plays from your own server."
sources:
  - title: Put.io plans and pricing
    url: https://put.io/plans/
  - title: Put.io home page and apps
    url: https://put.io/
  - title: Put.io prepaid plans and subscriptions
    url: https://help.put.io/en/articles/8005781-what-is-the-difference-between-prepaid-plans-and-subscriptions
  - title: Put.io files after an account lapses
    url: https://help.put.io/en/articles/9587922-can-i-restore-my-files-after-my-account-has-lapsed
  - title: Moving files from Put.io to other cloud providers
    url: https://help.put.io/en/articles/410806-how-can-i-move-my-files-to-other-cloud-providers
  - title: Put.io downloads from video sites
    url: https://help.put.io/en/articles/726189-can-put-io-download-from-video-sites-like-youtube
  - title: Webtor self-hosted README
    url: https://github.com/webtor-io/self-hosted/blob/v2.2.3/README.md
  - title: Webtor self-hosted licence
    url: https://github.com/webtor-io/self-hosted/blob/v2.2.3/LICENSE
---

### Webtor and Put.io pricing

As of December 2026, Put.io has no permanent free tier. You start with a one-day trial for $0.99, then choose a plan from $9.99 a month. Plans come as subscriptions, renewed monthly or yearly by card, or as prepaid plans that you extend yourself and can pay with cards, Apple Pay, Google Pay, iDEAL or cryptocurrency. Each plan sets your storage and transfer limits, and the seeder plan includes family invites. Put.io refunds in full in the first week.

Self-hosted Webtor has no price and no tiers. Webtor's own documentation says self-hosted instances have no subscription tiers, so Vault saves are unlimited. Your cost is the server, its disk and its bandwidth. Optional extras such as AI subtitle translation are billed by the AI provider whose key you add.

### Hosting: your own server or Put.io's cloud

Put.io runs everything on its own servers: you paste a link, Put.io downloads the torrent and the files sit in your account there. If your account lapses, Put.io keeps the files for two weeks and then deletes them.

Webtor runs on a server you choose. Your torrents, library, Vault saves and viewing history stay there, and nobody else sees what you add. The trade-off is that you look after the server, its updates and its backups. Webtor is open to anyone who can reach it until an admin password is set; Cloudgate sets one for you.

### Streaming speed and keeping files

Put.io fetches a torrent on its servers first, then you stream or download the finished files, in their original quality up to 4K on supported devices.

Webtor starts playing a video or song while the torrent is still downloading to your server, with transcoding on by default. It has no shared cache of other people's torrents, so a new torrent plays only as fast as the people sharing it. To keep something for good, save it to Vault and it plays from your own disk even after others stop sharing it. You can also download one file directly or the whole torrent as a ZIP with its folders kept.

### Phone and TV apps

Put.io has native apps for iOS, Android, Apple TV, Android TV, LG and Samsung TVs, Fire TV and Roku, plus Chromecast, AirPlay, a Kodi add-on, browser extensions, FTP, WebDAV, an API and a command-line tool. It also fetches videos from sites such as YouTube.

Webtor works in any desktop or phone browser and has no app of its own. Its Stremio add-on brings your library to a TV, phone or computer that runs Stremio. It also offers WebDAV, a REST API with keys from your profile page, and an embeddable player with a JavaScript SDK.
