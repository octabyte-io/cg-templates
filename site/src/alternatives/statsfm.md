---
apps:
  your-spotify:
    fit: "Does what people pay stats.fm Plus for, free: it imports your full Spotify history from Spotify's own data export, shows top songs, artists and albums for any custom date range, listening by hour of day, and pages for each artist, album and song. It tracks Spotify only, has no phone app, social profile or friends feed, and you create your own Spotify developer app, whose owner needs Spotify Premium and which allows up to five users per install."
    import: no
moving: |
  Your Spotify can't read your stats.fm account, but it imports the same file stats.fm uses: Spotify's own privacy data export. First create a free app in Spotify's developer dashboard and paste its client ID and secret into Cloudgate when you install. Sign in with Spotify; the first account becomes the admin. Then request your data from Spotify's privacy settings, choosing "Extended streaming history" for your whole history, which can take up to 30 days to arrive, or "Account data" for the last year, which arrives within five days, and import the files in Your Spotify's settings. From sign-in on, it records new plays itself, so keep stats.fm until the import is done.
faq:
  - q: "Is there a free alternative to stats.fm Plus?"
    a: "Yes. Your Spotify is free and open source under the GPL-3.0 licence, with no paid tier: it imports your full Spotify history, shows top albums as well as songs and artists, and lets you pick any date range, all on your own server."
  - q: "Can I import my full Spotify history into Your Spotify?"
    a: "Yes, from Spotify's privacy data export. The Extended streaming history covers your whole account and can take up to 30 days to arrive; without an import, Your Spotify only sees about the last 24 hours of plays when you first sign in."
  - q: "Can friends use my Your Spotify install?"
    a: "Yes, up to five people per install under Spotify's current developer rules, each signing in with their own Spotify account and added under User Management in your Spotify developer app. Users can compare their taste with an affinity page and share a read-only link to their stats."
  - q: "Does Your Spotify work with Apple Music or other players?"
    a: "No. It reads plays from Spotify only. To collect plays from several players, a scrobble server such as Maloja fits better."
---

stats.fm, formerly Spotistats, is an app and website that turns your Spotify listening into stats: top tracks and artists, listening time and a social profile. The free tier shows up to 50 top tracks and artists, with no top albums and with ads; the paid Plus tier adds importing your full history, custom time ranges, listening clocks and more.

People look for a stats.fm alternative when they want their complete listening history and detailed stats without paying for Plus, or want that history kept on their own server. Your Spotify records every play from Spotify into its own database and shows the same kind of year-round "Wrapped" stats, free, for you and a few friends.
