---
app: your-spotify
vs: statsfm
vsUrl: https://stats.fm
title: "Your Spotify vs stats.fm: price, stats and apps"
description: "Your Spotify vs stats.fm: Your Spotify is free and keeps your Spotify history on your server; stats.fm is an app with paid Plus. Compare stats, import and apps."
lede: "Your Spotify or stats.fm comes down to where your listening history lives and what you pay: Your Spotify is free, open source and stores every Spotify play on your own server, while stats.fm is a hosted app that keeps history import, top albums and custom timeframes for its paid Plus tier. Your Spotify suits Spotify listeners who want full stats free for themselves and a few friends. stats.fm suits people who want phone apps, a social profile and Apple Music."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free with ads and limits; Plus is a paid upgrade bought in its apps"
  - label: Hosting
    app: "On your own server"
    vs: "stats.fm's service only"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary"
  - label: Listening history
    app: "Records every Spotify play from sign-up; imports Spotify's data export free"
    vs: "Importing your history is a Plus feature"
  - label: Top lists
    app: "Top songs, artists and albums for any date range"
    vs: "Free: 50 top tracks and artists, no top albums; Plus: more, with custom timeframes"
  - label: Music services
    app: "Spotify only"
    vs: "Spotify, plus a separate stats.fm app for Apple Music"
  - label: Apps
    app: "Web app that works in a phone's browser; no phone app"
    vs: "iPhone and Android apps, and the stats.fm website"
  - label: Friends
    app: "Up to five people per install; Affinity compares their tastes"
    vs: "Public profile, friend requests and friends' stats"
chooseApp:
  - "You want history import, top albums and any date range without paying for stats.fm Plus."
  - "You want your full Spotify listening history stored on your own server, not a stats company's."
  - "You want stats for a household or a few friends on one install, with an Affinity page to compare tastes."
  - "You want to turn your top songs into a Spotify playlist from the same app."
  - "You want an open-source tool under the GPL-3.0 licence, with no ads."
chooseVs:
  - "You want phone apps: stats.fm has iPhone and Android apps, while Your Spotify is a web page."
  - "You listen on Apple Music: stats.fm has a separate Apple Music app, and Your Spotify reads Spotify only."
  - "You want a social profile, friend requests and friends' stats with people anywhere, not just on one server."
  - "You don't want to create a Spotify developer app, which for Your Spotify needs a Spotify Premium owner and allows five users."
  - "You don't want to run a server, its updates and its backups."
moving: "Your Spotify can't read your stats.fm account, but it imports the same file stats.fm Plus uses: Spotify's own privacy data export. First create a free app in Spotify's developer dashboard, tick Web API, and paste its client ID and secret into Cloudgate when you install. Sign in with Spotify; the first account becomes the admin. Then request your data from Spotify's privacy settings: \"Extended streaming history\" covers your whole account and can take up to 30 days to arrive, and \"Account data\" covers the last year and arrives within five days. Import the files in Your Spotify's settings. From sign-in on, Your Spotify records new plays itself, so keep stats.fm until the import is done. stats.fm friends, your profile and its achievements do not carry over."
faq:
  - q: Is Your Spotify better than stats.fm?
    a: "Your Spotify is better than stats.fm for Spotify listeners who want history import, top albums and any date range free, with the data on their own server. stats.fm is better for people who want phone apps, a social profile with friends, Apple Music support or no server to run."
  - q: Is Your Spotify free?
    a: "Yes. Your Spotify is free and open source under the GPL-3.0 licence, with no paid edition, no ads and nothing kept back like stats.fm Plus. To run Your Spotify you need Cloudgate and a server, which hosted Cloudgate can provide, and each person needs a Spotify account."
  - q: How much does stats.fm Plus cost compared with Your Spotify?
    a: "As of December 2026, stats.fm's website shows no Plus prices; Plus is bought inside its apps, and the US App Store lists several stats.fm Plus purchases from $2.99 to $20.99 without naming the plans. Your Spotify has no fee; you pay only for the server it runs on."
  - q: Can I import my stats.fm data into Your Spotify?
    a: "Not from stats.fm itself. Your Spotify imports Spotify's own privacy data export, the same file stats.fm Plus imports, so you can bring your whole Spotify history into Your Spotify without stats.fm."
  - q: Does Your Spotify work with Apple Music like stats.fm?
    a: "No. Your Spotify counts plays on Spotify only. stats.fm has a separate stats.fm for Apple Music app, which needs an active Apple Music subscription."
  - q: Can friends use Your Spotify like stats.fm friends?
    a: "Yes, up to five people per Your Spotify install under Spotify's developer rules, each signing in with Spotify and comparing tastes on the Affinity page. stats.fm instead lets anyone send friend requests and view friends' stats, if their privacy settings allow it."
sources:
  - title: stats.fm Plus
    url: https://stats.fm/plus
  - title: stats.fm
    url: https://stats.fm
  - title: stats.fm for Spotify on the App Store
    url: https://apps.apple.com/us/app/id1526912392
  - title: stats.fm for Apple Music on the App Store
    url: https://apps.apple.com/us/app/id6746327242
  - title: Your Spotify on GitHub
    url: https://github.com/Yooooomi/your_spotify
  - title: Your Spotify licence (GPL-3.0)
    url: https://raw.githubusercontent.com/Yooooomi/your_spotify/1.20.0/LICENSE
  - title: Spotify developer access update, February 2026
    url: https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security
---

### Your Spotify and stats.fm pricing

As of December 2026, stats.fm has two tiers:

- **Free**: ads, 50 top tracks and 50 top artists, no top albums and no history import.
- **Plus**: no ads, more than 99 top tracks, artists and albums, history import, and after import play counts, listening clocks, advanced sort and custom timeframes.

stats.fm's website shows no Plus prices. You buy Plus inside its apps, and the US App Store lists several stats.fm Plus purchases, from $2.99 to $20.99, without saying which plan each one is.

Your Spotify has no paid tier. Everything it does is free under the GPL-3.0 licence. Your cost is the server it runs on, and each person needs their own Spotify account.

### Where your listening history lives

stats.fm keeps your stats on its service. It says you can choose which parts of your profile to share and delete your data in your account settings.

Your Spotify keeps every play in its own database on your server. Nobody else holds a copy, and you can back it up yourself. The trade-off is that you look after the server. Your Spotify records plays only while it is running.

### History import and stats

Both tools read Spotify's own privacy data export to fill in your past listening. On stats.fm, import is a Plus feature. On Your Spotify, it is free: the Extended streaming history covers your whole account. Without an import, Your Spotify only sees about the last 24 hours of plays when you first sign in.

Your Spotify shows songs played, minutes listened and artists heard for today, this week, month, year or any dates you pick. It has ranked top songs, artists and albums, listening by hour of day, longest listening sessions, and a page for each artist, album and song. It can also add your top songs to a Spotify playlist.

### Apps, friends and music services

stats.fm has iPhone and Android apps and a website, a public profile, friend requests and friends' stats. A separate stats.fm app covers Apple Music.

Your Spotify is a web app that works in a phone's browser, with no phone app and no public profile. People on the same install can compare tastes on the Affinity page and share a read-only link to their stats. It reads Spotify only.

### Setting up Your Spotify

Your Spotify needs an app in Spotify's developer dashboard. Since 2026, Spotify requires the owner of such an app to have Spotify Premium and allows up to five users per app in Development Mode, so one install suits you and a few friends. stats.fm needs none of this: you sign in and it works.
