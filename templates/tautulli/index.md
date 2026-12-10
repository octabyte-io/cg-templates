---
tagline: Self-hosted Plex statistics, watch history and alerts.
category: media
ease: some-setup
easeNote: Sign in with the admin password Cloudgate shows you, then let Tautulli's setup wizard connect to your Plex account and pick the Plex Media Server to watch.
license: GPL-3.0
goodFor: Households and friend groups who run Plex and want to see who watches what, with alerts about plays and new media
features:
  - title: See who is watching now
    text: The activity view shows who is streaming, what, on which device, whether it plays directly or is converted on the fly, and how much bandwidth it uses.
  - title: Keep a watch history for everyone
    text: Every play by every person is logged, and you can search, filter and sort the history.
  - title: Statistics and graphs
    text: The home page shows the most watched titles and the most active people and devices for the period you choose, and graphs show plays by day, device, stream type and resolution.
  - title: A page for each person
    text: See each person's history, the devices they use and how their viewing compares with others.
  - title: Library statistics
    text: Look up statistics for each library and the media details of every film, episode or song.
  - title: Notifications where you want them
    text: Get alerts when someone starts watching or new media is added, sent to Discord, email, Telegram, Pushover, webhooks and many other services, with your own conditions.
  - title: Newsletters of what's new
    text: Send the people who share your server a newsletter of recently added films and shows.
  - title: Export your data
    text: Export library, collection, playlist and user details with their images, or connect other tools through the API.
faq:
  - q: Is Tautulli free?
    a: Yes, Tautulli is free and open source under the GPL-3.0 licence, with no paid edition; the project is funded by donations. You pay only for the server it runs on.
  - q: Do I need Plex to use Tautulli?
    a: Yes, Tautulli only monitors a Plex Media Server and doesn't play or store any media itself. It needs your Plex account or a Plex token, and it must be able to reach your Plex server over the internet or your network.
  - q: Does Tautulli work with Jellyfin or Emby?
    a: No, Tautulli works with Plex Media Server only. For Jellyfin, Jellystat does much of the same job, with live sessions, watch history and statistics for each library and person.
  - q: How do I sign in to Tautulli the first time?
    a: Sign in with the username admin and the password Cloudgate shows you after setup. Tautulli's setup wizard then asks you to sign in with your Plex account, or enter a Plex token, and choose the Plex Media Server to monitor. You can change the password later under Settings, Web Interface.
  - q: Can I move my existing Tautulli history to a new install?
    a: Yes, under Settings, Import & Backup you can import the tautulli.db database and config.ini file from your old Tautulli, which keeps your watch history and settings.
  - q: Is there a Tautulli phone app?
    a: Yes, Tautulli Remote is the official companion app for Android and iPhone, and Tautulli's own pages also fit phone and tablet screens in a browser.
  - q: How do I back up self-hosted Tautulli?
    a: "Back up Tautulli's one volume (tautulli-config), which holds its settings, the watch history database, logs and Tautulli's own backups. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots: []
---

Tautulli is a free, open-source, self-hosted monitoring and statistics app for Plex Media Server that shows who is watching what on your Plex, when, on which device and how. It runs next to your Plex server, keeps a watch history for everyone you share with, and adds statistics, graphs and notifications.

You see live streams as they happen, the most watched titles and most active people for any period, and a page for each person with their history and devices. Tautulli can send alerts to Discord, email, Telegram and many other services when someone starts watching or new media arrives, and newsletters of recently added titles. A family sharing Plex with grandparents, for example, could get a message when a new film is added and see which series actually get finished.

Tautulli is an add-on, not a media server: it works only with Plex and needs your Plex account and a Plex server it can reach. For Jellyfin, Jellystat does a similar job. Pages fit phone screens, and the Tautulli Remote app is available for Android and iPhone.

Cloudgate installs Tautulli on your server with a secure web address and an admin password, so the setup page is never open to strangers. Sign in, then connect your Plex account.
