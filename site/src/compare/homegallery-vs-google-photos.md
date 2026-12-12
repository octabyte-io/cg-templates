---
app: homegallery
vs: google-photos
vsUrl: https://www.google.com/photos/about/
title: "HomeGallery vs Google Photos: cost and privacy"
description: "HomeGallery vs Google Photos: HomeGallery is a free, private gallery for photos already on your disks; Google Photos backs up phones to Google's paid storage."
lede: "HomeGallery or Google Photos comes down to browsing an archive you already have against backing up your phone: HomeGallery is a free, open-source gallery that reads the photos on your own server, with similar-image and face search, while Google Photos backs up your phone to Google's cloud, free up to 15 GB. HomeGallery suits one person with a large archive on disk. Google Photos suits people who want automatic phone backup, sharing and editing."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay only for the server and its disk"
    vs: "15 GB free, shared with Gmail and Drive; 100 GB from $1.99 a month, 2 TB $9.99 a month"
  - label: Hosting
    app: "On your own server"
    vs: "Google's cloud only"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Getting photos in
    app: "Copy files into its Pictures folder on the server; no upload button and no phone backup"
    vs: "Automatic backup from the iPhone and Android apps"
  - label: Search
    app: "Similar images, faces, objects, a map, and a query language with and, or and not"
    vs: "Search by people, pets, places and things, with Face Groups and AI search"
  - label: Sharing and users
    app: "One user; no shared albums"
    vs: "Shared albums, links and Partner Sharing, also with people who don't use the app"
  - label: Editing
    app: "None; your originals are never changed"
    vs: "Magic Eraser, Photo Unblur and editing by describing the change"
  - label: Phone app
    app: "None; a web app that can be added to the home screen"
    vs: "Google Photos apps for iPhone and Android"
chooseApp:
  - "You already keep a large photo and video archive on disks and want a fast, private way to browse it."
  - "Your archive is far beyond 15 GB and you don't want a monthly storage plan."
  - "You want similar-image, face and object search running on your own server."
  - "You want your originals left untouched as plain files in folders."
  - "You want an open-source app (MIT) with no paid edition."
chooseVs:
  - "You want your phone backed up automatically: HomeGallery has no phone backup or upload button."
  - "You share photos with family and friends through albums and links, which HomeGallery doesn't have."
  - "Several people need their own libraries: HomeGallery is made for one person."
  - "You want Google's editing tools, such as Magic Eraser and Photo Unblur."
  - "You want nothing to run, and a copy of your photos in Google's cloud away from home."
moving: "Request your Google Photos library with Google Takeout and download every zip file. Unzip them and copy the folders into HomeGallery's Pictures folder on the server; HomeGallery checks it every 5 minutes and adds the photos and videos on its own, without changing them. Google's albums, sharing and edits do not carry over, and the first import of a big library can take hours or days, longer with many videos. HomeGallery does not back up your phone, so keep Google Photos or another backup for new pictures."
faq:
  - q: Is HomeGallery better than Google Photos?
    a: "HomeGallery is better than Google Photos for one person who wants to browse and search a large photo archive they already keep on disk, privately and with no storage plan. Google Photos is better for automatic phone backup, shared albums, editing tools and a service with nothing to run."
  - q: Is HomeGallery free?
    a: "Yes. HomeGallery is free and open source under the MIT licence, with no paid edition, while Google Photos is free only up to 15 GB of Google storage. To run HomeGallery you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Google Photos cost compared with HomeGallery?
    a: "As of December 2026, Google Photos shares 15 GB of free storage with Gmail and Drive, and Google One lists 100 GB at $1.99 a month and 2 TB at $9.99 a month in the US. HomeGallery has no fee; you pay for the server and the disk that holds your archive."
  - q: Can I move my photos from Google Photos to HomeGallery?
    a: "Partly. Download your library with Google Takeout, unzip it and copy the folders into HomeGallery's Pictures folder; HomeGallery shows the photos and videos, but Google Photos albums and sharing do not carry over."
  - q: Does HomeGallery back up my phone like Google Photos?
    a: "No. HomeGallery is a viewer for photos already on your server, with no phone backup and no upload button, while Google Photos backs up your phone automatically. Pair HomeGallery with another way of copying photos to the server, or keep Google Photos for backup."
  - q: Does HomeGallery have face search like Google Photos?
    a: "Yes. HomeGallery detects faces and objects and finds pictures similar to one you pick, without tagging first. Cloudgate runs this AI part on your own server, while Google Photos does its search in Google's cloud."
sources:
  - title: Google One plans and pricing
    url: https://one.google.com/about/plans
  - title: Google Photos features
    url: https://www.google.com/photos/about/
  - title: HomeGallery on GitHub (README)
    url: https://github.com/xemle/home-gallery
  - title: HomeGallery documentation
    url: https://home-gallery.org/docs/
---

### HomeGallery and Google Photos pricing

As of December 2026, every Google account includes 15 GB of storage, shared by Google Photos, Gmail and Google Drive, and backups in original quality count towards it. Google One's US plans add more:

- **100 GB**: $1.99 a month.
- **2 TB**: $9.99 a month.

HomeGallery has no paid edition. Your cost is the server and its disk, and its previews take about a fifth of the space of your originals on top.

### Backup or browsing

This is the difference that decides most choices. Google Photos is a backup service: its iPhone and Android apps send every new photo and video to Google's cloud, in original quality or a smaller Storage saver size.

HomeGallery is a viewer. It reads the photos and videos already in its Pictures folder, turns them into one fast, endless stream and converts videos to a size every browser can play. It never changes your files and processes identical copies once. It has no upload button and no phone backup, so you copy photos onto the server yourself. The first import of a big archive can take hours or days, and much longer for videos, because HomeGallery builds previews and converts every video.

### Search and organising

Google Photos searches by places, things and foods in plain words, groups faces and pets so you can name them, stacks similar shots and sorts screenshots and receipts into albums.

HomeGallery finds pictures similar to one you pick, detects faces and objects, shows located photos on a map with searchable place names, and has a query language that combines words, tags, dates and places with and, or and not. You can tag many pictures at once. Cloudgate runs its AI part on your own server; place names are looked up from OpenStreetMap using the photo's location.

### Sharing, editing and users

Google Photos shares with anyone through links and shared albums, has Partner Sharing, and adds editing tools such as Magic Eraser and Photo Unblur.

HomeGallery is made for one person and has no shared albums or editing. It asks for a password, and it works in any browser on a computer or phone.
