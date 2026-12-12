---
tagline: A private gallery to browse and search your own photo archive.
category: files-photos
alternativeTo: [google-photos]
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate shows, then copy your photos into the gallery's Pictures folder on the server; new files are picked up every 5 minutes.
license: MIT
goodFor: People with a large photo and video archive on disks who want a fast, private way to browse and search it
features:
  - title: Scroll through everything
    text: One endless stream shows your whole archive and stays quick on a phone, even with many thousands of pictures.
  - title: Find similar pictures
    text: Pick a sunset photo and HomeGallery shows other sunsets, without you tagging anything first.
  - title: Search by faces and objects
    text: HomeGallery spots faces and objects in your pictures, so you can find similar faces or every photo with a dog.
  - title: Search with precise filters
    text: Combine words, tags, dates and places with and, or and not to narrow a large archive down.
  - title: See photos on a map
    text: Pictures with a location appear on a map, with place names you can search for.
  - title: Tag many photos at once
    text: Select one picture or a whole set and add tags to all of them in one go.
  - title: Watch videos in the browser
    text: Videos are converted to a web-friendly size, so they play on any device.
  - title: Keep your originals untouched
    text: HomeGallery only reads your files and never changes them, and identical copies are processed once.
switching:
  gain:
    - No storage plan to upgrade; your archive is limited only by your server's disk
    - Similar-image, face and object search run on your own server
    - Your originals stay as plain files in folders, unchanged
  different:
    - There is no phone backup and no upload button; you copy photos onto the server
    - It is made for one person, with no shared albums or separate libraries for each user
    - The first import of a big archive can take hours or days, and much longer for videos
faq:
  - q: Is HomeGallery free?
    a: Yes. HomeGallery is free, open-source software under the MIT licence, with no paid edition. You pay only for your server and its disk.
  - q: Is HomeGallery a good alternative to Google Photos?
    a: Partly. HomeGallery is a fast, private way to browse and search photos you already have, with similar-image and face search, tags and a map. Unlike Google Photos, it does not back up your phone, has no upload or shared albums, and is made for one person; Immich is the closer match for that.
  - q: How do I sign in to HomeGallery the first time?
    a: Open HomeGallery's web address and your browser asks for a user name and password. Enter admin and the password Cloudgate generated, which it shows after setup and on the stack's Variables tab.
  - q: How do I add photos to HomeGallery?
    a: You copy them onto the server. HomeGallery has no upload in the web app; it shows the files in the Pictures folder of its storage, checks that folder every 5 minutes and adds new photos and videos on its own.
  - q: Can I move my photos from Google Photos to HomeGallery?
    a: Partly. Download your library with Google Takeout, unzip it and copy the folders into HomeGallery's Pictures folder; it shows the photos and videos, but not Google's albums.
  - q: Are my photos private with HomeGallery?
    a: Yes. Cloudgate runs HomeGallery's AI part on your own server, so similar-image, face and object search never send your pictures to an outside service, and the gallery asks for a password. Place names for the map are looked up from OpenStreetMap using the photo's location.
  - q: How do I back up self-hosted HomeGallery?
    a: "Back up HomeGallery's one data volume (gallery-data), which holds your photos in the Pictures folder, the settings, the database with your tags and the previews, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/photo-stream.webp
    alt: "HomeGallery's photo stream in a dark theme: a dense grid of landscape picture thumbnails under a top menu with Show All, Years, Videos, Edit, Tags and Map, and a search box"
    caption: "The photo stream, with the menu and search box above your whole archive."
  - src: screenshots/media-details.webp
    alt: "One landscape picture open in HomeGallery's viewer, with a Media Details panel showing the file name, size and resolution, date, folder, an Edit tags button, camera details, a detected object and a Share media link"
    caption: "A picture's details: file, date, folder, camera, detected objects and tags."
  - src: screenshots/select-and-tag.webp
    alt: "HomeGallery in Edit mode with three pictures selected in the grid and a toolbar to reset, select all, invert, view selected and Edit 3 media"
    caption: "Select several pictures and tag them all at once."
---

HomeGallery is a free, open-source, self-hosted web gallery that lets you browse and search your own photo and video archive in any browser, a private alternative to Google Photos or iCloud Photos for pictures you already keep on disk. It turns your folders into one fast, endless photo stream without changing your files.

Finding a picture works without tagging first. HomeGallery finds pictures similar to the one you pick, spots faces and objects, shows photos with a location on a map, and has a search that combines words, tags, dates and places. You can also tag many pictures at once. A family with twenty years of camera and phone photos, for example, could copy them all to the server and find every beach holiday or every photo of grandma in seconds.

HomeGallery is a viewer, not a backup service: it has no phone backup, no upload button and no shared albums, and it is made for one person. It works in the browser on a computer or phone.

Cloudgate installs HomeGallery on a server Cloudgate provides or one you connect, together with the part that runs the AI search on your own server, protects it with a password, and gives it a secure web address. You then copy your photos into its Pictures folder.
