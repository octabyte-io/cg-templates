---
tagline: A self-hosted way to watch YouTube without ads or a Google account.
category: media
alternativeTo: [youtube-premium]
ease: easy
easeNote: Open the web address and start watching; create an account only if you want to keep subscriptions, playlists and history.
license: AGPL-3.0-only
goodFor: People and households who want YouTube without ads, tracking or a Google account
features:
  - title: Watch without ads
    text: Search and watch YouTube videos and channels with no ads, and no Google account, in any browser, even with JavaScript turned off.
  - title: Subscribe without Google
    text: Follow channels from an Invidious account on your own server and see their new videos in one feed, with notifications.
  - title: Listen in the background
    text: Switch a video to audio only, and keep it playing in the background on your phone.
  - title: Bring your subscriptions with you
    text: Import subscriptions from YouTube, NewPipe and FreeTube, and watch history from YouTube and NewPipe.
  - title: Keep your data portable
    text: Export your subscriptions for NewPipe and FreeTube, or all your Invidious data as one file.
  - title: Make it yours
    text: Choose a light or dark theme, your language, your homepage, the default video quality and whether comments come from YouTube or Reddit.
  - title: Decide who can sign up
    text: Leave sign-ups open for family or friends, or close them once your own account is made; watching never needs an account.
switching:
  gain:
    - No ads, with no subscription to pay
    - Background and audio-only play on phones, for free
    - Subscriptions and watch history stay on your server, not in a Google account
    - Nothing to sign in to just to watch
  different:
    - No YouTube Music, offline downloads or official phone and TV apps
    - It relies on YouTube, which can block or break it until an update arrives
    - Videos still come from Google's servers unless you turn on video proxying in the preferences
    - Its makers suggest restarting it regularly, because its memory use grows over time
faq:
  - q: Is Invidious free?
    a: Yes. Invidious is free, open-source software under the AGPL-3.0 licence, with no paid edition and no paid features. You pay only for the server it runs on.
  - q: Is Invidious a good alternative to YouTube Premium?
    a: Yes, if what you want is YouTube without ads and with background audio on your phone. Invidious gives you both for free and without a Google account, but it has no YouTube Music, no offline downloads and no official TV app.
  - q: Do I need an account to use Invidious?
    a: No. Anyone who opens your Invidious address can search and watch without an account, and there is no admin account to sign in to. To keep subscriptions, playlists and history, choose Log in, then Register with a username and password; when setting it up in Cloudgate you can set "Let visitors create accounts" to false to stop new sign-ups once your own account is made.
  - q: Can I import my YouTube subscriptions into Invidious?
    a: Yes. Export your subscriptions from your Google account with Google Takeout, then open Import/export in Invidious and import the file. Invidious also imports subscriptions from NewPipe and FreeTube, and watch history from YouTube and NewPipe.
  - q: Why does Invidious sometimes stop playing videos?
    a: Because Invidious depends on YouTube. YouTube can block a server's address or change how it works, and playback stops until the block lifts or a new Invidious release fixes it, so keep the app updated. Cloudgate installs the companion service that current Invidious needs to play videos.
  - q: What server size does Invidious need?
    a: Invidious's makers ask for at least 2 GB of free memory and 20 GB of disk for Invidious and its companion, so Cloudgate uses a medium server with 2 GB of memory. The makers also suggest restarting it regularly, because its memory use grows over time.
  - q: How do I back up self-hosted Invidious?
    a: "Back up the PostgreSQL volume (invidious-db-data), which holds accounts, subscriptions, playlists, history and preferences, and keep a copy of the HMAC_KEY, COMPANION_SECRET and POSTGRES_PASSWORD variables; the companion's volumes hold only a cache and its key. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/player.webp
    alt: "The Invidious video page in the light theme: a search box and settings icons at the top, a large player showing the Blender short film Big Buck Bunny at 0:21 of 10:34 with speed, share and fullscreen controls, and the title underneath with an audio-mode icon"
    caption: "Watching a video in Invidious, with no ads and an audio-only switch under the title."
    credit: { text: "Invidious · AGPL-3.0", url: https://github.com/iv-org/invidious/blob/v2.20261114.0/screenshots/01_player.png }
  - src: screenshots/subscriptions.webp
    alt: "The Invidious subscriptions manager listing nine subscribed channels, among them GitLab, Mozilla, OpenStreetMap US and the Wikimedia Foundation, each with an unsubscribe link, and links to watch history and import/export at the top"
    caption: "Your subscriptions, kept in your own Invidious account rather than a Google account."
    credit: { text: "Invidious · AGPL-3.0", url: https://github.com/iv-org/invidious/blob/v2.20261114.0/screenshots/03_subscriptions.png }
  - src: screenshots/import-export.webp
    alt: "The Invidious import/export page in the dark theme, with file pickers for Invidious data, YouTube subscriptions, FreeTube subscriptions and NewPipe subscriptions and data, an Import button, and links to export subscriptions as OPML or all data as JSON"
    caption: "Import subscriptions from YouTube, NewPipe or FreeTube, and export your data at any time."
    credit: { text: "Invidious · AGPL-3.0", url: https://github.com/iv-org/invidious/blob/v2.20261114.0/screenshots/06_subscriptions.png }
  - src: screenshots/preferences.webp
    alt: "The Invidious preferences page with player settings such as autoplay, proxy videos, listen by default, default speed, preferred quality and default comments, visual settings for language, theme and default homepage, and a Save preferences button"
    caption: "Preferences for playback, video quality, comments, theme and homepage."
    credit: { text: "Invidious · AGPL-3.0", url: https://github.com/iv-org/invidious/blob/v2.20261114.0/screenshots/02_preferences.png }
---

Self-hosted Invidious is a free, open-source way to watch YouTube without ads, without Google tracking and without a Google account: a private YouTube front end you run on your own server, and a free alternative to paying for YouTube Premium. You search, watch and subscribe to YouTube channels as usual, while your subscriptions, playlists and watch history stay in Invidious on your server.

It shows YouTube's videos; it does not host your own (for that, PeerTube is the better fit). A family, for example, could run one Invidious for the household: the children watch the channels they follow with no ads and no Google sign-in, and each person keeps their own subscriptions in a local account. Anyone can watch without an account, and you decide whether others may sign up.

Invidious works in any browser, on computers and phones, and some third-party apps and browser extensions can use it too. It imports subscriptions from YouTube, NewPipe and FreeTube. Because it depends on YouTube, YouTube can block or break it from time to time until an update arrives.

Cloudgate installs Invidious on a server Cloudgate provides or one you connect, together with its database and the companion service it needs to play videos, and gives it a secure web address.
