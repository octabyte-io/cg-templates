---
apps:
  invidious:
    fit: "A private YouTube front-end on your own server: search, watch and subscribe to YouTube channels with no ads and no Google account, with audio-only mode and background play on phones. Subscriptions, playlists and history stay in Invidious's own accounts. It has no offline downloads, no YouTube Music app and no official phone or TV apps, videos still stream from Google's servers unless you turn on proxying, and playback stops when YouTube blocks the server."
    import: yes
  tubesync:
    fit: "Saves new uploads from the YouTube channels and playlists you follow to your own server, on a schedule and in the quality you choose, and can cut sponsor segments with SponsorBlock, so you watch them in Plex or Jellyfin without ads and the files never expire. It has no player, search or recommendations of its own and no YouTube Music, and downloads can stall for a while when YouTube changes how it works."
    import: no
  youtarr:
    fit: "Saves new videos from the YouTube channels and playlists you follow as real files on your server, from 360p up to 4K, with sponsor segments cut by SponsorBlock, and plays them without ads in its own web player or in Plex, Jellyfin or Emby. It imports your subscriptions from Google Takeout, but plays only what it has downloaded, with no YouTube home feed, recommendations or YouTube Music, and downloads can stop when YouTube changes how it works until the download tool is updated."
    import: partly
  mytube:
    fit: "Downloads videos from YouTube, Bilibili, Twitch and other sites to your server, and new uploads from the channels and playlists you subscribe to, then plays them without ads in its own YouTube-style web player, with SponsorBlock, subtitles and an Up Next list. It has an iPhone and iPad app on the App Store, an Android app on GitHub, and read-only accounts for family. It has no YouTube Music, comments or recommendations, needs no Plex or Jellyfin, and every video takes up disk space; downloads stop when a site blocks the server."
    import: no
moving: |
  Export your YouTube subscriptions and watch history with Google Takeout, then create an account in Invidious and open Import/export in its settings to load them. Invidious also imports subscriptions from FreeTube and NewPipe, and history from NewPipe. Choose your default home page, theme and quality in the preferences, and turn on Proxy videos if you don't want your browser to connect to Google's video servers. Downloads you made in the YouTube app stay there; Invidious has none of its own. Keep Invidious updated, because changes on YouTube's side can stop playback until a new release fixes them.

  For TubeSync, sign in with the username and password Cloudgate shows, add the channels and playlists you want to keep as sources, choose the quality, and turn on SponsorBlock for each source if you want sponsor segments cut. Add Plex or Jellyfin running on the same server under Media Servers so new videos appear there. Your YouTube subscriptions don't carry over, so add each channel by hand.

  Youtarr can bring your subscriptions with it: sign in as admin with the password Cloudgate shows, import the Google Takeout file of your subscriptions, then pick the quality and download schedule. Connect Plex, Jellyfin or Emby if you use one, so new videos appear there; otherwise watch them in Youtarr's own player. Downloads you made in the YouTube app don't carry over.

  MyTube opens with no password, so straight after setup open Settings, then Security, turn on login protection and set the admin password in the same save. Then paste links to the videos you want, and subscribe to the channels and playlists you follow so new uploads download by themselves; your YouTube subscriptions don't carry over, so add each one by its link. Give family read-only visitor accounts, and install the MTB app on an iPhone or iPad.
faq:
  - q: "Does Invidious play videos in the background on a phone?"
    a: "Yes. Invidious has an audio-only mode, and background play works in a phone's browser, which YouTube's own app keeps for Premium members."
  - q: "Can I download videos with Invidious like with YouTube Premium?"
    a: "No. Invidious has no offline downloads. If you need to save videos you are allowed to keep, MeTube downloads them to your server, and TubeSync, Youtarr and MyTube keep whole channels and playlists downloaded automatically, to watch in Plex, Jellyfin or, with Youtarr, Emby or its own player, or in MyTube's own player and apps."
  - q: "Does Invidious replace YouTube Music?"
    a: "No. Invidious plays music videos and has an audio-only mode, but it has no music app, music library or offline listening like YouTube Music Premium."
  - q: "Should I choose Invidious, TubeSync, Youtarr or MyTube?"
    a: "Choose Invidious to watch and search YouTube without ads, with background play, and no downloads. Choose MyTube to download videos and whole channels and watch them in its own YouTube-style player and phone apps, with no media server needed. Choose Youtarr or TubeSync to keep the channels you follow saved on your server. Youtarr imports your subscriptions from Google Takeout, plays videos in its own web player and works with Plex, Jellyfin and Emby; TubeSync suits a Plex or Jellyfin setup and needs each channel added by hand."
  - q: "Do I need a Google account to use Invidious?"
    a: "No. Watching needs no account at all, and the accounts you create in Invidious for subscriptions, playlists and history live on your own server, not with Google."
---

YouTube Premium is Google's paid membership for YouTube. It removes ads before and during videos, lets you download videos to watch offline, keeps videos playing in the background when the screen is off, and includes YouTube Music Premium.

People look for an alternative when they mainly want YouTube without ads and without Google tracking what they watch, and don't want another subscription. A self-hosted Invidious gives ad-free viewing, audio-only mode and background play in the browser for the cost of your server, and keeps subscriptions and history off Google. In return, it has no downloads or music app, and it depends on YouTube: when YouTube blocks the server or changes how it works, playback stops until the block lifts or a new release fixes it. TubeSync and Youtarr cover the downloads instead: they save new videos from the channels you follow to your server, to watch in Plex or Jellyfin without ads or an expiry date, and Youtarr adds Emby and a player of its own. MyTube downloads videos and channels and plays them in its own YouTube-style player and phone apps, with no media server needed. Use them for videos you are allowed to keep.
