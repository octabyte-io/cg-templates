---
title: "Stash: self-hosted video and image organizer"
tagline: A self-hosted video and image organizer to tag, search and play.
category: media
ease: easy
easeNote: Sign in as admin with the password Cloudgate shows, upload your videos and images at the second address, then run a scan in Stash.
license: AGPL-3.0-only
goodFor: People with a large personal collection of videos and images who want to tag, search and play it from their own server
features:
  - title: Catalogue your folders
    text: Stash scans the folders you choose and lists every video and image it finds, including images inside ZIP archives.
  - title: Tag and find anything
    text: Add tags, people, studios and groups, then sort and filter by them and save the filters you use most.
  - title: Mark moments in a video
    text: Scene markers save a moment inside a video, so you can jump straight to the part you want.
  - title: Galleries for your images
    text: Group images into galleries from a folder, a ZIP archive or by hand, and pick a cover for each.
  - title: Find duplicate videos
    text: The duplicate checker compares how videos look, so it finds the same video saved at a different size or quality.
  - title: Watch in your browser
    text: A built-in web player with preview clips, thumbnails and subtitles plays your videos from any browser.
  - title: Fill in details for you
    text: Optional scrapers and plugins look up titles and descriptions online, and Auto Tag reads them from your file names.
faq:
  - q: Is Stash free?
    a: Yes. Stash is free, open-source software under the AGPL-3.0 licence, with no paid edition; the project is funded by donations. You pay only for your server and its storage.
  - q: How do I sign in to Stash the first time?
    a: Stash's first sign-in is the username admin and the password Cloudgate generated, which is shown on the app's Variables page. Cloudgate skips Stash's setup wizard and sets this sign-in for you, so change the password in Settings > Security.
  - q: How do I add my videos and images to Stash?
    a: Upload your videos and images to Stash through File Browser, the second web address Cloudgate gives this app, signed in as admin with its own password from Cloudgate. Then in Stash open Settings > Tasks and run Scan, and optionally Generate to make preview clips and thumbnails.
  - q: Is Stash a good alternative to Jellyfin or Plex?
    a: Not for films and TV series, but yes for a personal collection you want to tag. Jellyfin and Plex are media servers with posters, seasons and TV apps; Stash is built for tagging and curating a large collection of individual videos and images, with scene markers, galleries and a duplicate checker, and it has no TV or phone apps.
  - q: Can Stash find duplicate videos?
    a: Yes. Stash's duplicate checker compares a fingerprint of how each video looks, so it finds copies of the same video even at a different resolution or quality.
  - q: What server size do I need for Stash?
    a: A medium server with 2 GB of memory is a good start. Stash itself is light, but making preview clips, thumbnails and converted video takes processor time and disk space, so a large collection needs more of both.
  - q: How do I back up self-hosted Stash?
    a: "Back up the stash-config volume, which holds Stash's settings and its database of tags and details, and the stash-media volume, which holds your videos and images; the other volumes hold previews, thumbnails and cached files Stash can make again. Keep a copy of the ADMIN_PASSWORD and FILEBROWSER_ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots: []
---

Stash is a free, open-source, self-hosted video and image organizer for personal collections. It scans your folders, lets you tag and describe every file, groups images into galleries and plays your videos in a built-in web player, all from your own server.

You can tag videos and images with people, studios, groups and your own tags, then filter and sort by them and save the views you use most. Scene markers save a moment inside a video, and a duplicate checker finds the same video stored twice at different sizes. A family videographer, for example, could tag ten years of event footage by client, place and year, mark the speeches in each wedding video, and clear out the copies taking up space.

Details can come from your file names with Auto Tag, or from optional scrapers and plugins that look them up online. Stash works in any web browser; there are no official phone or TV apps.

Cloudgate installs Stash on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in as admin with the password Cloudgate shows. A second address opens File Browser, where you upload your videos and images; then run a scan in Stash's settings to add them.
