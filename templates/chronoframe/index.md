---
tagline: A self-hosted photo gallery to show your photos on your own site.
category: files-photos
alternativeTo: [flickr, smugmug]
ease: easy
easeNote: Open your web address, finish the four-step setup wizard, then drag your photos into the dashboard.
license: AGPL-3.0-only
goodFor: Photographers who want a polished public gallery with a map and camera details on their own web address
features:
  - title: Show your photos on a photo wall
    text: Visitors browse a masonry wall of your photos, filter and sort them, and zoom deep into large images.
  - title: See where each photo was taken
    text: Photos with location data appear on a map, and each one gets a city and country name automatically.
  - title: Show the details of every shot
    text: Each photo shows its camera, lens, exposure settings and a histogram next to the picture.
  - title: Play Live Photos
    text: iPhone Live Photos and Android Motion Photos are paired with their video and play when visitors hover or press.
  - title: Organise albums, hidden or with a password
    text: Put photos in albums with their own web address, hide an album, or protect it with a password.
  - title: Upload and manage in one dashboard
    text: Upload many photos at once, edit titles and ratings, and follow the processing queue and an upload calendar.
  - title: Keep your locations private
    text: Remove location data from new uploads, or strip it from photos you've already published.
switching:
  gain:
    - Your gallery lives at your own web address, with no subscription or storage plan
    - Photos are kept in their original quality, and visitors can download originals
    - Every feature is in the free edition; nothing is held back for a paid tier
    - No ads, feeds or algorithms between visitors and your photos
  different:
    - No community, followers, comments or discovery feed like Flickr's
    - No print sales, client proofing or watermarks like SmugMug's
    - One admin uploads; there are no accounts for other photographers or clients
    - The map needs a free key from MapTiler or Mapbox
faq:
  - q: Is ChronoFrame free?
    a: Yes. ChronoFrame is free, open-source software under the AGPL-3.0 licence, and every feature is in the self-hosted edition, so you pay only for your server. Its makers also sell ChronoFrame Cloud, a hosted version, for people who don't want to run their own.
  - q: Is ChronoFrame a good alternative to Flickr or SmugMug?
    a: Yes, if you want a place to show your own photos. ChronoFrame gives you a photo wall, albums, a map and camera details on your own web address, with hidden or password-protected albums and original downloads. It has no community or discovery like Flickr and no print sales or proofing like SmugMug.
  - q: How do I sign in to ChronoFrame the first time?
    a: "The first visit to ChronoFrame's web address opens a four-step setup wizard: create the admin account with your email and password, name your site, choose storage, and optionally add a map key. For storage, pick local and enter /app/data/storage so your photos are kept with the rest of the app's data. There is no default password."
  - q: Do I need a map account to use ChronoFrame?
    a: No. The gallery works without one, but the map view needs a key from MapTiler or Mapbox, which you can add in the dashboard at any time. Place names come from Mapbox or the free Nominatim service.
  - q: Can I move my photos from Flickr or SmugMug to ChronoFrame?
    a: Not automatically. ChronoFrame has no importer for other services, so download your originals first, then upload them in batches in the dashboard; it reads each photo's camera details and location as it goes.
  - q: Should I choose ChronoFrame or Immich?
    a: Choose ChronoFrame to show a curated set of photos to the public, and Immich to back up every photo from your phone. ChronoFrame has no phone apps, automatic backup or face recognition; it is a gallery you publish, not a private photo library.
  - q: How do I back up self-hosted ChronoFrame?
    a: "Back up ChronoFrame's one volume (chronoframe-data), which holds its database, settings and, with local storage, the photos themselves, and keep a copy of the NUXT_SESSION_PASSWORD and NUXT_APP_SECRET variables. Photos kept in S3-compatible storage stay with that provider. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back; see also [how backups work](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/gallery.webp
    alt: "ChronoFrame's public photo wall: a dark masonry grid of travel photos, including sunsets, pagodas, an airport control tower and a monorail, with the gallery's title card and filter, sort and map buttons at the top left, and a Live Photo badge on one photo"
    caption: "The photo wall visitors see, with filters, sorting and the map one click away."
    credit:
      text: "ChronoFrame · AGPL-3.0"
      url: https://github.com/HoshinoSuzumi/chronoframe/blob/v1.3.1/docs/images/screenshot1.png
  - src: screenshots/photo-viewer.webp
    alt: "ChronoFrame's photo viewer: a large photo of the indoor waterfall at Singapore Changi airport, a strip of thumbnails below it, and a side panel with a small location map, file details, exposure settings, a histogram and the camera and lens, with labels in Chinese"
    caption: "Each photo opens with its location, camera settings and histogram beside it."
    credit:
      text: "ChronoFrame · AGPL-3.0"
      url: https://github.com/HoshinoSuzumi/chronoframe/blob/v1.3.1/docs/images/screenshot2.png
  - src: screenshots/map.webp
    alt: "ChronoFrame's map view: a dark street map with photo markers and an open popup showing one photo with its date, the camera (Apple iPhone 14 Pro Max), its coordinates and altitude, with map labels in Chinese"
    caption: "The map shows where every photo was taken."
    credit:
      text: "ChronoFrame · AGPL-3.0"
      url: https://github.com/HoshinoSuzumi/chronoframe/blob/v1.3.1/docs/images/screenshot3.png
  - src: screenshots/dashboard.webp
    alt: "ChronoFrame's admin dashboard: totals for photos, new photos this month, queue status and storage used, a heatmap of uploads over the past year, a list of recently processed photos, and system status"
    caption: "The dashboard tracks uploads, the processing queue and storage."
    credit:
      text: "ChronoFrame · AGPL-3.0"
      url: https://github.com/HoshinoSuzumi/chronoframe/blob/v1.3.1/docs/images/dashboard-overview.jpg
---

ChronoFrame is a free, open-source, self-hosted photo gallery for showing your own photos on your own web address, in place of a Flickr or SmugMug account. Visitors browse a photo wall, your albums or a map, and see each picture's camera details, while the originals stay on your server.

You upload photos in the dashboard by dragging them in, many at a time. ChronoFrame reads each photo's camera settings and location, makes previews, names the place it was taken and pairs iPhone Live Photos with their short videos. You can sort photos into albums, give each album its own address, hide it, or protect it with a password. A travel photographer, for example, could publish a trip as a map of every shot, and send one family member the password to a private album.

ChronoFrame works in any web browser; there are no phone apps, and it is not a phone backup like [Immich](/templates/immich/). One admin manages the gallery. The map needs a free key from MapTiler or Mapbox, which you can add later.

Cloudgate installs ChronoFrame on your server and gives it a secure web address. The first visit to that address opens a short setup wizard, where you create the admin account and choose where photos are stored.
