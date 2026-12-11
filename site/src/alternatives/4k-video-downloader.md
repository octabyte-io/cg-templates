---
apps:
  metube:
    fit: "Does the same job from a web page instead of a desktop app: paste a video, playlist or channel link, pick video or audio only, the quality and format, and add subtitles or thumbnails. It adds a shared queue, channel subscriptions that fetch new uploads and browser extensions for sending links. Files are saved on your server, so you download each one to your computer from the Completed list, and there are no separate user accounts."
    import: no
  tubesync:
    fit: "Follows YouTube channels and playlists for you: it checks them on a schedule you set, downloads each new upload in the quality you choose, retries failed downloads and tells Plex or Jellyfin to rescan, so the videos appear in your media server. It works with YouTube only and has no box for saving a single video, so for one-off downloads from many sites MeTube fits better."
    import: no
  youtarr:
    fit: "Follows YouTube channels and playlists and downloads each new video on a schedule, from 360p up to 4K or as MP3 audio, cuts sponsor segments with SponsorBlock, and refreshes Plex, Jellyfin or Emby, with its own web player if you have no media server. You can also paste a link for a one-off download. It is made for YouTube only, so for other video sites MeTube fits better."
    import: no
moving: |
  There is nothing to import: 4K Video Downloader keeps its files on your computer, and they stay there. In MeTube, paste a link, choose the format and quality, and press Download; the file appears in the Completed list when it is ready. To follow a channel you used to check by hand, add it as a subscription and MeTube queues new uploads as they appear, though not the videos already published. Install the browser extension or bookmarklet so you can send a link from the page you are watching.

  In TubeSync, sign in with the username and password Cloudgate shows, add each YouTube channel or playlist you want to keep as a source, and choose the quality and how often to check it. To watch the videos in Plex or Jellyfin running on the same server, add it under Media Servers so it rescans after each download. Keep the check interval long for big channels, as TubeSync's makers advise, so it spends its time downloading rather than indexing.

  In Youtarr, sign in as admin with the password Cloudgate shows, add the channels and playlists you follow, or import your YouTube subscriptions from a Google Takeout file, then set the quality and schedule. Paste a link when you want a single video.
faq:
  - q: "Is it legal to download videos with MeTube?"
    a: "It depends on the video and the site. Save your own uploads, recordings you have permission to keep, or videos under a licence that allows it, such as Creative Commons. Many sites' terms, YouTube's included, do not allow downloading other people's videos."
  - q: "Can MeTube save only the audio?"
    a: "Yes. Choose audio only and pick the format and quality, for example to keep the sound of a recorded talk or lecture."
  - q: "Where do the downloaded files go?"
    a: "To a folder on your server, sorted into playlist and channel folders with readable names. You download them to your own device from the Completed list."
  - q: "Should I choose MeTube, TubeSync or Youtarr?"
    a: "Choose MeTube to paste a link and save a video or just its audio from YouTube or hundreds of other sites. Choose TubeSync or Youtarr to keep whole YouTube channels and playlists downloaded automatically. TubeSync suits a Plex or Jellyfin setup; Youtarr also works with Emby, has its own web player, imports your YouTube subscriptions and can set content ratings for a family library."
---

4K Video Downloader Plus is a desktop app for Windows, macOS and Linux that saves videos, playlists, channels and subtitles from YouTube and other sites. It has a free Starter plan with basic features and paid licences that unlock more.

People look for an alternative when they want one place for the whole team or household instead of an app on every computer, or no plan limits. MeTube runs on your own server as a web page that works from any browser or phone, keeps a shared queue of downloads, and follows channels for you. TubeSync and Youtarr suit a different habit: they keep chosen YouTube channels and playlists saved automatically, ready to watch in Plex, Jellyfin or, with Youtarr, Emby or its own web player. Use any of them for videos you are allowed to save, such as your own channel's uploads or a recorded webinar.
