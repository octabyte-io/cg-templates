---
tagline: Self-hosted TV show manager that finds and files new episodes.
category: media
ease: some-setup
easeNote: Sign in as admin, then connect your own download client and at least one Usenet or torrent provider, choose your TV folder and add your shows.
license: GPL-3.0-or-later
goodFor: Plex, Jellyfin, Emby or Kodi households with their own Usenet or torrent providers who want new TV episodes found and filed automatically
features:
  - title: Get new episodes as they air
    text: Medusa searches your Usenet and torrent providers on a schedule and fetches missing episodes, propers and repacks for every show you follow.
  - title: Pick a release yourself
    text: A manual search for an episode or a whole season lists each result with its provider, quality, release group, seeders and peers.
  - title: Use the download client you have
    text: Medusa sends releases to SABnzbd, NZBGet, qBittorrent, Transmission, Deluge, rTorrent, uTorrent or Synology Download Station, and retries downloads that fail.
  - title: Set the quality you want
    text: Choose allowed and preferred qualities per show, and Medusa upgrades an episode when a better copy turns up.
  - title: Keep the library tidy
    text: Finished episodes are renamed and sorted into season folders, with posters, fanart and info files for your media centre.
  - title: Subtitles and anime built in
    text: Medusa downloads subtitles in your languages, and handles anime with its own numbering and release groups.
  - title: Refresh Plex, Kodi and Emby
    text: After each episode, Medusa asks Kodi, Plex or Emby to update their libraries, and it can notify you on Discord, Telegram, Slack or email.
  - title: Follow the schedule
    text: See what airs next, subscribe to the schedule from your calendar app, and import shows from your Trakt watchlist.
faq:
  - q: Is Medusa free?
    a: Yes, Medusa is free and open source under the GPL-3.0 licence, with no paid edition, cloud version or paid features. You pay only for your server and any Usenet or torrent services you choose to use.
  - q: Is Medusa a good alternative to Sonarr?
    a: Yes, Medusa does the same job as Sonarr for TV shows, finding new episodes, sending them to your download client and filing them in your library. Many people find Sonarr's interface more polished, while Medusa can add all the shows already in your folders in one go and has subtitles built in. There is no tool to import a Sonarr setup into Medusa.
  - q: Does Medusa download TV shows by itself?
    a: No. Medusa finds episodes through Usenet indexers or torrent providers that you add, and hands them to your own download client, such as SABnzbd, NZBGet or qBittorrent. It provides no media and no access to those services, so use it only with services and content you are allowed to use.
  - q: How do I sign in to Medusa the first time?
    a: Sign in with the username admin and the password Cloudgate shows for the app. Medusa has no login out of the box, so Cloudgate turns its login page on at the first start; if you change the password later in Medusa's settings, your new one is kept.
  - q: Can I move to Medusa from SickRage or SickChill?
    a: Partly. Medusa comes from the same Sick Beard family as SickRage and SickChill, and its wiki has install guides that cover moving over. You can also point Medusa at your existing TV folders and add every show already there in one go.
  - q: Does Medusa work with Plex, Jellyfin and Kodi?
    a: Yes. Medusa files episodes into a TV folder that Plex, Jellyfin, Emby or Kodi can read, writes artwork and info files for them, and tells Kodi, Plex and Emby to refresh their libraries after each new episode.
  - q: How do I back up self-hosted Medusa?
    a: "Back up Medusa's config volume (medusa-config), which holds its settings, show database and login, and keep a copy of the ADMIN_PASSWORD variable. The TV and downloads volumes (medusa-tv and medusa-downloads) hold your episodes and unfinished downloads. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps."
screenshots:
  - src: screenshots/series.webp
    alt: "Medusa's page for the series Bonanza, with its genres and summary, allowed qualities of 720p and 1080p HDTV, the airing slot, counts of Wanted, Allowed, Preferred, Skipped and Snatched episodes, and the season 14 episode list with episode numbers, titles, air dates, status and a search button for each episode"
    caption: "Each series has its own page with quality settings and the status of every episode."
  - src: screenshots/show-list.webp
    alt: "Medusa's Show List in the simple layout with four series, Bonanza, Gunsmoke, The Dick Van Dyke Show and The Lucy Show, each with the previous episode date, network, links to TV databases, a quality badge, downloaded and total episode counts, size and status"
    caption: "The Show List shows every series you follow and how much of it you have."
  - src: screenshots/search-settings.webp
    alt: "Medusa's Search Settings, Episode Search tab, with options to download propers, how often to check for propers, the backlog and daily search intervals, Usenet retention and a list of torrent trackers"
    caption: "Search settings decide how often Medusa looks for new and better episodes."
  - src: screenshots/post-processing.webp
    alt: "Medusa's Post-Processing settings with the scheduled post-processor, automated download handling that checks download clients for completed or failed downloads, what to do with torrents after they finish, and the post-processing folder"
    caption: "Post-processing picks up finished downloads and files them in your TV library."
---

Medusa is a free, open-source, self-hosted TV show manager: you add the series you follow, and it finds each new episode, sends it to your download client, then renames and files it in your TV library. It replaces checking for new episodes by hand, and it is a long-standing alternative to Sonarr and SickChill.

You choose the qualities you want for each show and the Usenet or torrent providers to search. Medusa searches on a schedule, upgrades episodes when a better copy turns up, fetches subtitles and artwork, and tells Plex, Kodi or Emby to refresh. A household that follows a weekly series, for example, could find each new episode waiting in [Jellyfin](/templates/jellyfin/) the next morning, named and in the right season folder.

Medusa does TV shows only, not films or music, and it doesn't download anything itself: it needs your own providers and a download client such as SABnzbd or qBittorrent. Use it only with services and content you are allowed to use. For films and shows in one app, see [HolyArrs](/templates/holyarrs/).

Cloudgate installs Medusa on a server Cloudgate provides or one you connect, turns on its login and gives it a secure web address. Sign in as admin, then connect a download client and your providers.
