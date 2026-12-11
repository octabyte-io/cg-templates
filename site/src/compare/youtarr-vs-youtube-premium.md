---
app: youtarr
vs: youtube-premium
vsUrl: https://www.youtube.com/premium
title: "Youtarr vs YouTube Premium: offline videos"
description: "Youtarr vs YouTube Premium: Youtarr is free and saves channels you follow as files on your server; Premium is a paid plan with in-app downloads and Music."
lede: "Youtarr or YouTube Premium comes down to owning files against a full service: Youtarr is free, open-source software that saves new videos from YouTube channels you follow on your own server, while YouTube Premium is Google's paid membership, from $15.99 a month in the US, with in-app downloads, no ads, YouTube Music and official apps. Youtarr suits Plex, Jellyfin or Emby users who want chosen channels saved. Premium suits people who want all of YouTube, music and TV apps."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for the server and the disk your videos use"
    vs: "US: Individual $15.99, Family $26.99, Student $8.99, Lite $8.99 a month"
  - label: Hosting
    app: "On your own server, with a web page you open in any browser"
    vs: "Google's service, in YouTube's own apps and website"
  - label: Source code
    app: "Open source, ISC licence"
    vs: "Proprietary"
  - label: Offline videos
    app: "Real video files, 360p to 4K, kept on your server until you delete them"
    vs: "Downloads inside the YouTube app on phones and tablets, while you're a member"
  - label: What you can watch
    app: "Only the videos it has downloaded from channels, playlists or links you add"
    vs: "All of YouTube, with your home feed, search and recommendations"
  - label: Where you watch
    app: "Plex, Jellyfin, Emby, Kodi or Youtarr's own web player"
    vs: "YouTube apps on phones, computers, smart TVs and games consoles"
  - label: Music
    app: "Can save MP3 audio; no music app"
    vs: "YouTube Music Premium included, except in Premium Lite"
  - label: Subscriptions
    app: "Imports your YouTube subscriptions from Google Takeout"
    vs: "Your Google account's subscriptions"
chooseApp:
  - "You want videos from the channels you follow saved as files that don't depend on a membership."
  - "You already run Plex, Jellyfin or Emby and want YouTube channels to show up there, with new videos arriving on their own."
  - "You want a hand-picked library, such as a set of children's channels in its own folder, with content ratings and sponsor segments cut."
  - "You don't want another monthly subscription, and the channels you care about are enough."
  - "You want open-source software (ISC) with no paid edition."
chooseVs:
  - "You want to watch anything on YouTube, with search and recommendations, not only what you saved in advance."
  - "You listen to music: YouTube Premium includes YouTube Music Premium, and Youtarr has no music app."
  - "You watch in YouTube's own apps on a smart TV, games console or phone, with background play."
  - "You want something that just works: Youtarr's downloads can stop when YouTube changes how it works, until its download tool is updated."
  - "You don't want to look after a server or plan disk space for videos."
moving: "Export your YouTube subscriptions from your Google account with Google Takeout, sign in to Youtarr as admin with the password Cloudgate shows, and import the Takeout file; a one-time cookies file also works. Choose the channels to keep, the quality and a download schedule, then connect Plex, Jellyfin or Emby if you use one, or watch in Youtarr's own player. Videos you downloaded in the YouTube app, your YouTube Music library and your watch history don't carry over. Youtarr is not affiliated with YouTube and is meant for personal use with content you have the right to download. You can keep or cancel Premium separately."
faq:
  - q: Is Youtarr better than YouTube Premium?
    a: "Youtarr is better than YouTube Premium if you want videos from chosen channels saved as files on your own server for free, to watch in Plex, Jellyfin, Emby or Youtarr's player. YouTube Premium is better if you want ad-free access to all of YouTube, YouTube Music and official apps on TVs and phones."
  - q: Is Youtarr free?
    a: "Yes. Youtarr is free, open-source software under the ISC licence, with no paid edition, while YouTube Premium is a monthly subscription. To run Youtarr you need Cloudgate and a server, which hosted Cloudgate can provide, plus disk space for your videos."
  - q: How much does YouTube Premium cost compared with Youtarr?
    a: "As of December 2026, YouTube Premium in the US costs $15.99 a month for one person ($159.99 a year), $26.99 a month for a family, and $8.99 a month for students or for Premium Lite. Youtarr has no fee; you pay only for the server and the disk your videos use."
  - q: Can I import my YouTube subscriptions into Youtarr?
    a: "Yes. Youtarr imports the channels you subscribe to from a Google Takeout file or a one-time cookies file, so you don't add them one by one. Videos downloaded in the YouTube app with YouTube Premium don't carry over."
  - q: How are Youtarr downloads different from YouTube Premium downloads?
    a: "YouTube Premium downloads play inside the YouTube app on a phone or tablet and are a membership benefit. Youtarr saves real video files, from 360p up to 4K, in one folder per channel on your server, where they stay until you or its clean-up rules remove them."
  - q: Is it legal to download YouTube videos with Youtarr?
    a: "It depends on the video, not on Youtarr, which is only a download tool. Youtarr is not affiliated with YouTube and is meant for personal use with content you have the right to download, and you must follow YouTube's terms and copyright law. This is not legal advice."
sources:
  - title: YouTube Premium
    url: https://www.youtube.com/premium
  - title: Use your YouTube Premium benefits (YouTube Help)
    url: https://support.google.com/youtube/answer/6308116?hl=en
  - title: Cancel YouTube Premium (YouTube Help)
    url: https://support.google.com/youtube/answer/6308278?hl=en
  - title: YouTube Premium price increase (MacRumors, April 2026)
    url: https://www.macrumors.com/2026/04/10/youtube-premium-price-increase/
  - title: Youtarr README
    url: https://github.com/DialmasterOrg/Youtarr/blob/v1.97.2/README.md
  - title: Youtarr
    url: https://youtarr.com/
  - title: Youtarr usage guide, importing YouTube subscriptions
    url: https://github.com/DialmasterOrg/Youtarr/blob/v1.97.2/docs/USAGE_GUIDE.md#import-youtube-subscriptions
  - title: Youtarr compared with alternatives
    url: https://github.com/DialmasterOrg/Youtarr/blob/v1.97.2/docs/YOUTARR_VS_ALTERNATIVES.md
---

### Youtarr and YouTube Premium pricing

As of December 2026, YouTube Premium in the United States has four plans, billed monthly:

- **Individual**: $15.99 a month, or $159.99 a year.
- **Family**: $26.99 a month, for a household.
- **Student**: $8.99 a month.
- **Premium Lite**: $8.99 a month. It leaves out YouTube Music, and ads still show on music videos, Shorts, and when you search or browse.

These are the US prices from April 2026. Google's Premium page shows the price for your own country, and prices differ by country.

Youtarr has no licence fee and no paid edition; the project takes donations. Your cost is the server and, above all, the disk: every video you keep takes space. Youtarr itself is light, an app and a MariaDB database, and its makers say it is comfortable on a small NAS or Raspberry Pi.

### Offline videos: files you keep against in-app downloads

This is the main difference. YouTube Premium lets you download videos and playlists in the YouTube app to watch without a connection, and Smart Downloads can add recommended videos for you. Those downloads live inside the app on your phone or tablet, and they are a benefit of the membership, which lasts until the end of the billing period after you cancel.

Youtarr saves ordinary video files on your server, in one folder per channel, with posters and details. You choose the quality, from 360p up to 4K, for everything or per channel, and can save MP3 audio as well. The files stay until you delete them or Youtarr's clean-up rules remove them by age, free space or watched status.

### Following channels instead of browsing YouTube

YouTube Premium is all of YouTube without ads: search, your home feed, recommendations and every channel. Youtarr plays only what it has already downloaded. You subscribe to channels and playlists, or import your subscriptions from Google Takeout, and it checks them on a schedule and downloads new videos, shorts or streams. You can also paste a link for a single video, or search YouTube for a channel from inside Youtarr.

That makes Youtarr a good fit for a curated library: for example, a set of children's channels kept in a separate "kids" library, with content ratings and sponsor segments cut by SponsorBlock. If you would rather watch all of YouTube without ads and keep nothing, [Invidious](../../templates/invidious/) does that on your own server; [TubeSync](../../templates/tubesync/) and [Tube Archivist](../../templates/tube-archivist/) are other ways to save channels.

### Where you watch

YouTube Premium is ad-free in YouTube's own apps on phones, computers, smart TVs and games consoles, with background play on phones.

Youtarr has no phone or TV apps of its own. You watch in its web player on a computer or phone, or in a media server such as [Jellyfin](../../templates/jellyfin/), Plex or Emby. Youtarr refreshes their library after each download, turns subscribed YouTube playlists into playlists there, and reads back which videos you've watched. Kodi reads the details files Youtarr saves. The media server needs to read Youtarr's video folder, which is simplest on the same server.

### What YouTube Premium has that Youtarr lacks

- **YouTube Music Premium**, with ad-free, offline and background music in the YouTube Music app (not in Premium Lite).
- **Everything on YouTube**, not only the channels you saved in advance.
- **Official apps** on TVs, consoles and phones, and nothing to look after.

### Upkeep and the rules

Youtarr is built on yt-dlp. When YouTube changes how it works, downloads can stop until yt-dlp is updated, and some videos need a cookies file from a signed-in account. It has one admin account, with no separate user accounts. Youtarr is not affiliated with YouTube; it is meant for personal use with content you have the right to download, and you must follow YouTube's terms and copyright law. With Cloudgate, Youtarr and its database are set up for you, but keeping it updated is part of the deal.
