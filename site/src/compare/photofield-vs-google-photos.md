---
app: photofield
vs: google-photos
vsUrl: https://www.google.com/photos/about/
title: "Photofield vs Google Photos: gallery or backup"
description: "Photofield vs Google Photos: Photofield is a free, self-hosted gallery for big photo folders; Google Photos is a cloud phone backup with paid storage."
lede: "Photofield or Google Photos comes down to backup: Photofield is a free, self-hosted gallery that lets you zoom through a very large archive of photos already in folders on your server, while Google Photos backs up your phone to Google's cloud, free up to 15 GB and then on a monthly plan. Photofield suits people with a big existing archive who want to browse it fast. Google Photos suits phone backup, sharing and search with nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server and its disk"
    vs: "15 GB free, shared with Gmail and Drive; 100 GB from $1.99 a month, 2 TB $9.99 a month"
  - label: Hosting
    app: "On your own server"
    vs: "Google's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Phone backup
    app: "None, and no phone app; you upload photos in the browser, then rescan"
    vs: "Google Photos apps for iPhone and Android, with automatic backup"
  - label: Browsing
    app: "Thousands of photos on one zoomable page, as a timeline, album, wall or map"
    vs: "A photo grid in the apps and on the web, with memories and a yearly Recap"
  - label: Search
    app: "No search by content in this template; it needs a separate AI service"
    vs: "Search for people, pets, places and things"
  - label: Sharing and accounts
    app: "No accounts or sharing links; everyone who signs in sees the same photos"
    vs: "Shared albums and links, Partner Sharing, sharing with people who don't use the app"
  - label: Your files
    app: "Only reads your folders and never changes, moves or renames a file"
    vs: "Photos live in Google's cloud; editing tools such as Magic Eraser and Photo Unblur"
chooseApp:
  - "You already have a large photo archive in folders and want to scroll through all of it quickly."
  - "You want your files left exactly as they are, so you can stop using the gallery at any time."
  - "You want a timeline, albums by folder and a map of where photos were taken, without sending them to a cloud."
  - "You want no storage plan: Photofield is limited only by your server's disk."
  - "You want open-source software under the MIT licence."
chooseVs:
  - "You want your phone backed up: Photofield has no phone backup and no phone app."
  - "You want to find photos by typing what is in them, such as a person, pet or place."
  - "You want shared albums and Partner Sharing, or separate libraries for each person."
  - "You want editing tools such as Magic Eraser, Photo Unblur and edits you describe in words."
  - "You want nothing to run, update or back up yourself."
moving: "Photofield has no importer for Google Photos. Download your library with Google Takeout, unzip it on your computer and sort the photos into one folder for each collection you want. Upload those folders in FileBrowser Quantum, at the second web address Cloudgate sets up for uploads, then rescan the collection in Photofield. Photofield reads each photo file as it is, but it does not use the JSON files Google adds, so albums, captions, people and shared albums do not carry over. Keep your phone backing up somewhere else, because Photofield will not do it."
faq:
  - q: Is Photofield better than Google Photos?
    a: "Photofield is better than Google Photos for browsing a very large photo archive you already keep in folders, fast and on your own server, without changing a file. Google Photos is better for backing up your phone, sharing albums, searching by what is in a photo and having nothing to run."
  - q: Is Photofield free?
    a: "Yes. Photofield is free and open source under the MIT licence, with no paid edition or paid features, while Google Photos is free only up to 15 GB. To run Photofield you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can Photofield back up my phone like Google Photos?
    a: "No. Photofield only shows photos that are already in a folder on your server, and it has no phone app. Google Photos backs up phones with its own apps; for self-hosted phone backup, Immich is the closer match."
  - q: Can I move my Google Photos library to Photofield?
    a: "Yes, as plain files. Photofield has no Google Photos importer, so download your library with Google Takeout and upload the photos in folders; each folder becomes a Photofield collection. Albums, captions, people and shared albums from Google Photos do not carry over."
  - q: Can several people use Photofield like Google Photos?
    a: "Only as one shared view. Photofield has no user accounts, so on Cloudgate everyone signs in with the same password and sees the same photos, and its documentation warns that more than a few people at once can run the server short of processor or memory. Google Photos gives each person their own account and library."
sources:
  - title: Google One plans and pricing
    url: https://one.google.com/about/plans
  - title: Google Photos features
    url: https://www.google.com/photos/about/
  - title: Photofield
    url: https://photofield.dev
  - title: Photofield on GitHub (README, v0.25.1)
    url: https://github.com/SmilyOrg/photofield/blob/v0.25.1/README.md
---

### Photofield and Google Photos pricing

As of December 2026, every Google account has 15 GB of storage, shared by Google Photos, Gmail and Google Drive. Google One's plans page lists these US prices a month:

- **Basic**: 100 GB for $1.99.
- **Premium**: 2 TB for $9.99.
- **Google AI Pro**: $19.99, with 2 TB and Google's AI tools.

Photofield has no licence fee, no paid edition and no storage plan. You pay for the server and its disk. It is light: one program with its own small database for previews, and on Cloudgate it runs on a small server, together with FileBrowser Quantum for uploads.

### A gallery, not a backup

Google Photos is a backup service first: its iPhone and Android apps send each new photo and video from your phone to Google's cloud.

Photofield is a gallery. It shows the photos and videos already in folders on your server. You add photos by uploading them in the browser, then rescan the collection to see them. It has no phone backup and no phone app, though the gallery works in a phone's browser.

### Built for speed with big archives

Photofield's stated goal is to be as fast as Google Photos or faster on ordinary hardware. It shows a whole collection on one page and lets you zoom from thousands of photos down to one, loading low-resolution previews first and sharpening them to full quality as you go.

Each folder becomes a collection, next to an All Photos view of everything, and each can be shown as a timeline grouped by date, an album with day headings, a wall or a map. Place names come from a built-in list of about 50,000 places, worked out on your server with no outside service. Videos play in the formats your browser supports.

The first view of a very large collection can be slow on a slow processor or disk, while Photofield works out the layout.

### Your files stay as they are

Photofield only reads your photos. It never moves, renames or edits them, and keeps its previews in its own cache, so your folders stay the way you made them and you can stop using it without losing anything.

Google Photos keeps your library in Google's cloud and adds editing tools, such as Magic Eraser, Photo Unblur and edits you describe in words.

### Search, sharing and accounts

Google Photos lets you search for people, pets, places and things, shares photos and albums with anyone, including people who don't use the app, and has Partner Sharing and curated memories.

Photofield can search by what is in a photo and detect faces only with a separate AI service, which this template does not include. It has no user accounts and no sharing links: on Cloudgate, a password prompt sits in front of it, and everyone who signs in sees the same photos. Its documentation warns that more than a few people at once can run the server short of processor or memory. If you want phone backup, accounts and sharing on your own server, see [Immich](../../templates/immich/).
