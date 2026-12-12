---
apps:
  maloja:
    fit: "Keeps every play on your own server and shows charts of your top artists, tracks and albums for any week, month, year or all time, with pulse charts of your listening over time, from any player or scrobbler that can send plays to a ListenBrainz or Last.fm-compatible server. It imports a Last.fm export made with a third-party exporter, and can keep passing your plays on to Last.fm. It has no friends, social profile, recommendations or radio, serves one person, and its author now releases only security fixes while he builds a successor."
    import: partly
  your-spotify:
    fit: "For Spotify listeners only: it records every play from your Spotify account on your own server and shows top songs, artists and albums for any date range, listening by hour of day and pages for each artist, with no scrobbler to set up. It imports your history from Spotify's data export, not from Last.fm, has no recommendations or public profile, and lets up to five people share one install, each with a Spotify account."
    import: no
moving: |
  Maloja can't read your history from Last.fm directly, so first make an export file of your scrobbles with a third-party Last.fm exporter, then import it into Maloja; it also imports an official Spotify data export, a ListenBrainz export and a Rockbox log. Sign in with the admin password Cloudgate shows and create an API key in the admin area. Then, in each player or scrobbler you use, replace Last.fm with Maloja's address and that key wherever it lets you set your own ListenBrainz or Last.fm-compatible server. If you want to keep your Last.fm profile up to date as well, turn on Maloja's option to pass every play on to Last.fm; it needs a Last.fm API key, and since December 2026 creating a new one needs Last.fm Pro.

  If you only listen on Spotify, Your Spotify can't import from Last.fm, but it imports Spotify's own privacy data export, which can hold your whole Spotify history. Create a free app in Spotify's developer dashboard, paste its client ID and secret into Cloudgate when you install, sign in with Spotify, then import the export files in Your Spotify's settings. It records new plays from then on, with no scrobbler needed.
faq:
  - q: "Can I import my Last.fm scrobbles into Maloja?"
    a: "Yes, through a file. Export your scrobbles with a third-party Last.fm exporter first, then import that file into Maloja, because Maloja doesn't read your history from Last.fm itself."
  - q: "Can I keep my Last.fm profile while using Maloja?"
    a: "Yes. Maloja can pass every play on to Last.fm, so Maloja keeps the master copy of your history and your Last.fm profile keeps updating."
  - q: "Does Maloja recommend new music like Last.fm?"
    a: "No. Maloja has no recommendations, radio, friends or social profile, by design; it keeps your listening history and shows charts from it."
  - q: "Which players can send plays to Maloja?"
    a: "Any player or scrobbler that lets you set your own ListenBrainz or Last.fm-compatible server. A music server such as Navidrome can send its plays to a ListenBrainz-compatible server. For services that can't, such as Spotify, Plex or YouTube Music, [multi-scrobbler](../../templates/multi-scrobbler/) watches what you play there and sends each play to Maloja. You can also add plays by hand on Maloja's web page, for a vinyl record or a concert."
  - q: "Should I choose Maloja or Your Spotify?"
    a: "Choose Maloja if you listen on more than one player or want to import your Last.fm scrobbles; it is for one person. Choose Your Spotify if you only listen on Spotify and want stats with no scrobbler to set up, for yourself and up to four friends; it imports history from Spotify's export, not from Last.fm."
  - q: "Are my Maloja charts private?"
    a: "No. Maloja's charts are public, so anyone with its web address can read them without signing in; only the admin area needs the password."
---

Last.fm is a music service that records what you listen to, a habit it calls scrobbling, from Spotify, music apps and players, and turns it into charts, a public profile, recommendations and links with friends. The basic service is free, with a paid Pro subscription for extras.

People look for an alternative when they want their listening history, often years of it, kept on their own server rather than someone else's, or want to fix and merge wrongly tagged artists and titles themselves. Maloja keeps every play in a database you own, with charts from every player that can scrobble to it, and can still pass plays on to Last.fm. In return, it is for one person, with no social side or music discovery, and its author now releases only security fixes while he works on a successor. For Spotify-only listeners, Your Spotify records plays straight from Spotify, with no scrobbler, and lets a few friends share one install.
