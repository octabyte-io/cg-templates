---
tagline: Self-hosted Spotify stats and listening history, all year round.
category: music-audio
alternativeTo: [statsfm, lastfm]
ease: some-setup
easeNote: Create a free app in Spotify's developer dashboard first and paste its two keys at install; then log in with Spotify.
license: GPL-3.0-only
goodFor: Spotify listeners who want their full listening history and year-round stats on their own server
features:
  - title: See your listening at a glance
    text: Songs played, minutes listened and artists heard for today, this week, month, year or any dates you pick, compared with the period before.
  - title: Rank your top songs, artists and albums
    text: Ranked lists with play counts, total listening time and each one's share of your listening.
  - title: Explore any artist, album or song
    text: How often you played it, when you first and last heard it, your top months for it and the hours of the day you play it.
  - title: Bring your whole history
    text: Import Spotify's own data export to add your past listening, back to the day you opened your account.
  - title: Compare tastes with friends
    text: Affinity shows the songs, artists and albums you share with other people on the same Your Spotify.
  - title: Share your stats
    text: Send a read-only link to your stats, and make a new one to switch the old link off.
  - title: Turn your top songs into a playlist
    text: Add your most played songs to a new or existing playlist in your Spotify account.
  - title: Make it yours
    text: Set your own time zone and date format, count by plays or by time, use dark or light mode and hide artists from your stats.
switching:
  gain:
    - History import, custom date ranges and top albums with no paid tier
    - Your full listening history is stored on your server, not a stats company's
    - Stats all year round, not once a year in Wrapped
    - Several people can share one install and compare tastes
  different:
    - You set up your own Spotify developer app, and its owner needs Spotify Premium
    - Spotify allows up to five people per developer app
    - Web only, with no phone app or social profile
    - Only plays on Spotify are counted, not other music players
faq:
  - q: Is Your Spotify free?
    a: Yes, Your Spotify is free and open source under the GPL-3.0 licence, with no paid edition or paid features. You pay only for your server, and each person still needs a Spotify account.
  - q: Is Your Spotify a good alternative to stats.fm?
    a: Yes, if you want your Spotify stats on your own server. Importing your past history, custom date ranges and top albums, which stats.fm keeps for its paid Plus tier, are all free in Your Spotify. It has no phone app or social features, and you set up your own Spotify developer app first.
  - q: What do I need before I install Your Spotify?
    a: "You need an app in Spotify's developer dashboard (developer.spotify.com/dashboard). Create one, tick Web API, and set its redirect URI to your Your Spotify server address followed by /oauth/spotify/callback; Cloudgate shows that address. Copy the app's client ID and client secret into the install form. Since March 2026 Spotify requires the app's owner to have Spotify Premium."
  - q: How do I sign in to Your Spotify the first time?
    a: Open Your Spotify's web address and log in with Spotify; there are no separate passwords. The first account to log in becomes the admin, who can turn off new registrations in Settings.
  - q: Can I import my old Spotify listening history?
    a: "Yes. On its own, Your Spotify can only fetch the last 24 hours of plays when you join, so request your data from Spotify's account privacy page and import it in Settings. The Account data export covers the past year and takes up to 5 days to arrive; the Extended streaming history covers your whole account and takes up to 30 days."
  - q: How many people can use one Your Spotify?
    a: Up to five, because Spotify limits a developer app in Development Mode to five users. The app's owner can use it straight away; add everyone else by name and email under User Management in Spotify's developer dashboard.
  - q: How do I back up self-hosted Your Spotify?
    a: "Back up its one database volume (your-spotify-mongo-data), which holds every user, play and setting, and keep a copy of your Spotify client ID and secret and the stack's MONGO_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Your Spotify home page in dark mode for this month, with 286 songs listened, 1009 minutes and 12 different artists compared with last month, a line chart of minutes listened per day, a bar chart of listening by hour of the day, the best artist Velvet Harbor and the best song Lights Song"
    caption: "The home page: your month in songs, minutes and artists, with your best artist and song."
  - src: screenshots/top-artists.webp
    alt: "The Your Spotify Top artists list for this month, ranking twelve artists from Velvet Harbor at number 1 with 70 plays and 4 hours 11 minutes, each with genres, play count, share and total listening time"
    caption: "Top artists, ranked by plays with total listening time."
  - src: screenshots/all-stats.webp
    alt: "The Your Spotify All stats page, with a bar chart of best artists, listening distribution over the day, each artist's share of listening across the month as a stacked area chart, best artists for each hour of the day, and songs and minutes listened per day"
    caption: "All stats: charts of who you play, and when."
  - src: screenshots/artist-stats.webp
    alt: "The Your Spotify page for the artist Velvet Harbor, with 1195 songs listened, the first and last song listened, the top two months, a bar chart of plays by hour of the day, and the most listened tracks and albums"
    caption: "An artist page: plays, top months, favourite hours and most played tracks."
---

Your Spotify is a free, self-hosted Spotify stats app: it records every song you play on Spotify and turns your listening history into charts of your top songs, artists and albums, like a stats.fm or a Spotify Wrapped you can open any day of the year. Your history is kept on your own server instead of a stats company's.

You log in with your Spotify account and Your Spotify starts saving what you play. Import Spotify's own data export to add your earlier listening, then pick any period to see how much you listened, when in the day, and to whom. A small team that shares an office playlist, for example, could each log in, compare tastes on the Affinity page and turn everyone's top songs into a shared Spotify playlist.

Your Spotify works in any browser, including on a phone, and only counts plays on Spotify. To track other players too, look at [Maloja](/templates/maloja/) with [multi-scrobbler](/templates/multi-scrobbler/).

Cloudgate installs Your Spotify on a server Cloudgate provides or one you connect, with the database it needs and secure web addresses. Create a Spotify developer app first, paste its two keys into the install form, then log in with Spotify: the first account becomes the admin.
