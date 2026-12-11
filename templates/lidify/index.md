---
title: "Lidify: self-hosted music discovery for Lidarr"
tagline: Self-hosted music discovery that adds new artists to your Lidarr.
category: music-audio
ease: some-setup
easeNote: You need your own Lidarr server; enter its address and API key in Lidify's settings, load your artists and start a search.
license: MIT
goodFor: Lidarr users who want new artists similar to the ones they have, added to Lidarr in one click
features:
  - title: Start from the music you have
    text: Lidify loads the artists in your Lidarr library, and you tick the ones to base suggestions on, or select them all.
  - title: Find similar artists
    text: It looks up artists similar to your picks through ListenBrainz, a free music service.
  - title: Browse suggestions as cards
    text: Each suggested artist shows a picture, genres and how many people listen to them, with more loading as you scroll.
  - title: Read about an artist first
    text: A preview button shows a short biography from Wikipedia, so you know who someone is before you add them.
  - title: Add to Lidarr in one click
    text: Send an artist straight to your Lidarr music folder, and Lidarr follows them and can search for their albums.
  - title: Light and dark themes
    text: Switch between a light and a dark look whenever you like.
faq:
  - q: Is Lidify free?
    a: Yes, Lidify is free and open source under the MIT licence, with no paid features. ListenBrainz, the service this setup uses for suggestions, is free too, so you pay only for your server.
  - q: Do I need Lidarr to use Lidify?
    a: Yes, Lidify only works with a Lidarr server you already run, and Lidarr is not included. Lidify reads your artists from Lidarr and sends new ones back to it; Lidarr then needs its own download client and indexers to fetch the albums.
  - q: How do I connect Lidify to my Lidarr?
    a: In Lidify, open the gear icon and enter your Lidarr's web address, its API key and your music root folder, and save. Then open the side panel, choose Get Lidarr Artists, tick the artists you like and press Start.
  - q: Why doesn't Lidify use Spotify any more?
    a: Since November 2024, changes to Spotify's API stop Lidify from using it, even though its settings still show Spotify fields. Cloudgate sets Lidify to use ListenBrainz instead, which is free and works without an account; a ListenBrainz user token is optional.
  - q: How do I sign in to Lidify the first time?
    a: Sign in to Lidify with the username admin and the password Cloudgate shows. Lidify has no accounts or login of its own and keeps your Lidarr API key, so Cloudgate puts this password prompt in front of it; everyone who uses it shares the same login.
  - q: How do I back up self-hosted Lidify?
    a: "Back up Lidify's one volume (lidify-config), which holds its settings, including your Lidarr address and API key, and keep a copy of the ADMIN_PASSWORD key from the stack's Variables. Your artists and music live in Lidarr, not in Lidify. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots: []
---

Lidify is a free, open-source, self-hosted music discovery app for Lidarr: it finds new artists similar to the ones already in your Lidarr library and adds the ones you pick to Lidarr in one click. It does the "fans also like" job of a streaming service for people who keep their own music collection.

You choose some artists from your library, and Lidify looks up similar artists through ListenBrainz. Each suggestion appears as a card with a picture, genres and listener numbers, and a preview button shows a short biography. Someone with a library full of 1970s folk, for example, could tick a few favourite singers, scroll through the suggestions on a Sunday morning and send the ones that sound interesting to Lidarr, which then looks for their albums.

Lidify does not play or store music, and it needs a Lidarr server you already run; Lidarr is not part of this install. To play what Lidarr fetches, pair it with a music server such as [Navidrome](/templates/navidrome/). Recommendations come from ListenBrainz, because Spotify stopped working with Lidify in November 2024.

Cloudgate installs Lidify on a server Cloudgate provides or one you connect, gives it a secure web address, and puts a password in front of it, because Lidify has no sign-in of its own.
