---
tagline: Self-hosted live TV channels made from your own films and shows.
category: media
ease: some-setup
easeNote: You upload your videos or connect your Plex, Jellyfin or Emby server, then build a channel and its schedule before there is anything to watch.
license: Zlib
goodFor: People with a Plex, Jellyfin, Emby or folder video library who want it as round-the-clock TV channels with a programme guide
features:
  - title: Build your own TV channels
    text: Make channels from the films, series and music videos you own, each with its own number, name, group and logo.
  - title: Schedule like a TV station
    text: Set fixed start times, shuffle a collection, fill blocks of the day or loop a series in order, so a channel always has something on.
  - title: A programme guide in every app
    text: ErsatzTV publishes a channel list and a programme guide (EPG) that TV apps show just like cable channels.
  - title: Watch in Plex, Jellyfin, Emby or any IPTV app
    text: Add it as a live TV tuner in Plex, Jellyfin or Emby, or open the channel list in VLC, TiviMate, Kodi or Channels.
  - title: Use the library you already have
    text: Pull films and shows from local folders, Plex, Jellyfin or Emby, with their posters and descriptions.
  - title: Fill the gaps like real TV
    text: Add pre-rolls, mid-rolls and filler such as trailers or old adverts to pad each programme to the half hour.
  - title: Collections and smart collections
    text: Group titles by hand or by a search, such as every episode of three sitcoms, and schedule the whole group at once.
  - title: Channel logos and subtitles
    text: Put a watermark or channel logo in the corner, and burn in or pass through subtitles.
faq:
  - q: Is ErsatzTV free?
    a: Yes. ErsatzTV is free, open-source software under the Zlib licence, with no paid edition and no paid features. You pay only for your server and the storage for your videos.
  - q: What does ErsatzTV do with Plex, Jellyfin or Emby?
    a: ErsatzTV turns the films and shows in your Plex, Jellyfin, Emby or local library into live channels, then hands those channels back to your TV apps. Plex, Jellyfin and Emby add it as a live TV tuner, and VLC, TiviMate, Kodi or any IPTV app opens its channel list and programme guide.
  - q: How do I sign in to ErsatzTV the first time?
    a: Sign in at ErsatzTV's web address with the username admin and the password Cloudgate shows. ErsatzTV has no accounts of its own, so Cloudgate puts this password prompt in front of its settings; anyone who manages the channels shares the same login.
  - q: Can other people watch my ErsatzTV channels?
    a: Yes, anyone who knows the web address can watch the channels, because the channel list, guide and streams have no password. TV apps such as Plex, Jellyfin and TiviMate can't answer a password prompt, and ErsatzTV doesn't protect its streams itself. Nobody can change your channels, schedules or settings without the admin password, so keep the address to the people you want watching.
  - q: How do I add my films and shows to ErsatzTV?
    a: Upload them at the second web address Cloudgate gives this app, which is FileBrowser, signing in as admin with the password Cloudgate shows. Then in ErsatzTV open Media Sources, then Local, add the media folder to a library and let it scan. If your videos are already in Plex, Jellyfin or Emby, connect that server under Media Sources instead.
  - q: Does ErsatzTV need a GPU, and what server size do I need?
    a: No, ErsatzTV works without a graphics card, but every channel someone is watching converts video on the processor, so the CPU sets how many people can watch at once. Cloudgate suggests a medium server with 2 GB of memory; choose more CPU cores for several viewers, and enough disk for your videos if you upload them. Hardware video conversion needs a graphics card, which this setup doesn't use.
  - q: How do I back up self-hosted ErsatzTV?
    a: "Back up the ersatztv-config volume, which holds your channels, schedules and settings, and the ersatztv-media and filebrowser-data volumes if you uploaded your videos there; the ersatztv-transcode volume is safe to lose. Keep a copy of the ADMIN_PASSWORD and FILEBROWSER_ADMIN_PASSWORD keys from the stack's Variables. Cloudgate's whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/playout-schedule.webp
    alt: "The ErsatzTV Playouts page in its dark theme: the channels 2 - Harbour Kitchen TV and 3 - Garden & Workshop both use the schedule Evening Lineup, and a Playout Detail table below lists what airs when, such as Coastal Gardens, Raised Beds from 10:00 to 10:26 PM, Tiny Workshop, Oak Coasters and Harbour Kitchen, Winter Soups, each with its duration. The left menu lists Channels, FFmpeg Profiles, Watermarks, Media Sources, Media, Lists, Scheduling, Settings and Support"
    caption: "A playout: each channel's schedule, laid out programme by programme like a TV guide."
  - src: screenshots/channels.webp
    alt: "The ErsatzTV Channels list with four channels, ErsatzTV, Harbour Kitchen TV, Garden & Workshop and Sunday Movies, each with its logo, streaming mode and video profile, and buttons to add a channel and edit channel numbers"
    caption: "Your channels, each with its own number, name and logo."
  - src: screenshots/show-details.webp
    alt: "The ErsatzTV page for the TV show Coastal Gardens, with its poster, the description Growing vegetables and flowers by the sea, an Add To button and its Season 1"
    caption: "A show from your library, ready to add to a collection or schedule."
---

ErsatzTV is a free, open-source, self-hosted app that turns your own films, TV series and music videos into live TV channels with a programme guide. It brings back "just put something on" TV for a home media library: instead of picking a title, you flick between channels that play around the clock, like cable TV, with no adverts unless you add your own.

You build each channel from your collection and give it a schedule, such as cooking shows at 6, a film at 8 and a shuffle of sitcoms through the night. A family, for example, could make a Saturday-morning cartoons channel for the children and a 24/7 channel of a favourite series for the adults, both from videos they already own.

ErsatzTV works with Plex, [Jellyfin](/templates/jellyfin/) and Emby, as a source of videos and as a place to watch: they add it as a live TV tuner. VLC, TiviMate, Kodi, Channels and other IPTV apps open its channel list too. This is the full-featured edition its makers now call ErsatzTV Legacy; see [ErsatzTV vs Tunarr](/compare/ersatztv-vs-tunarr/) for the closest alternative. The server has no graphics card, so each channel being watched uses processor time.

Cloudgate installs ErsatzTV on a server Cloudgate provides or one you connect, gives it a secure web address behind a password, and adds a second address for uploading your videos.
