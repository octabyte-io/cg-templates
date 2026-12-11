---
tagline: A fast, self-hosted photo gallery for big folders of photos.
category: files-photos
alternativeTo: [google-photos]
ease: easy
easeNote: Sign in with the password Cloudgate shows you, upload photos at the second address, then rescan the collection to see them.
license: MIT
goodFor: People with a large photo archive in folders who want to browse it fast without changing the files
features:
  - title: Zoom through thousands of photos
    text: See a whole collection on one page and zoom in on any part, with previews that sharpen to full quality as you go.
  - title: Pick a layout per collection
    text: Show photos as a timeline grouped by date, as an album with day headings, as a wall, or on a map.
  - title: Turn folders into collections
    text: Each top-level folder of photos becomes its own collection, next to an All Photos timeline of everything.
  - title: Keep your files untouched
    text: Photofield only reads your photos and never moves, renames or edits them, so your folders stay the way you made them.
  - title: See where photos were taken
    text: Place names come from a built-in list of about 50,000 places, worked out on your server without any outside service.
  - title: Watch videos too
    text: Videos play in the gallery alongside photos, in the formats your browser supports.
  - title: Upload from the browser
    text: The template adds FileBrowser Quantum at its own address, so you can upload photos and folders straight into the library.
switching:
  gain:
    - Fast browsing of a very large archive on ordinary hardware
    - Your photos stay on your server, in plain folders you control
    - No storage plan to upgrade; you are limited only by your server's disk
    - Free, open-source software under the MIT licence
  different:
    - It is a gallery for browsing, not a backup app; there is no phone backup or phone app
    - Everyone signs in with one shared password and sees the same photos; there are no separate accounts
    - No sharing links, editing or albums you build by hand in the app
    - Search by what is in a photo and face detection need an extra AI service the template does not include
faq:
  - q: Is Photofield free?
    a: Yes. Photofield is free, open-source software under the MIT licence, with no paid edition or paid features. You pay only for your server and its disk.
  - q: Is Photofield a good alternative to Google Photos?
    a: "Partly. Photofield replaces the browsing side of Google Photos: a fast timeline, albums and a map of your own photo archive. It has no phone backup, sharing, accounts or editing, so if you want automatic backup from your phone, Immich is the closer match."
  - q: What is the difference between Photofield and Immich?
    a: Photofield is a read-only gallery built for browsing a very large archive of folders quickly, while Immich is a backup app built around its phone apps. Immich has accounts, sharing and face search; Photofield has none of those but never changes your files and stays fast with huge libraries.
  - q: How do I sign in to Photofield the first time?
    a: "Open Photofield's web address and sign in with the username admin and the password Cloudgate shows you. Photofield has no accounts of its own, so this Cloudgate template puts a password prompt in front of it. FileBrowser Quantum, at the second address, has its own admin user and password, also shown in Cloudgate."
  - q: How do I add photos to Photofield?
    a: Upload them in FileBrowser Quantum, at the template's second address, into the shared photo library. Each top-level folder you upload becomes its own collection after Photofield restarts, and new photos show up once you rescan the collection from its page.
  - q: Can I browse my Google Photos library in Photofield?
    a: Yes, as folders of files. Download your library with Google Takeout and upload the photos through FileBrowser Quantum; Photofield then shows them like any other folder. It has no special Takeout import, so Google Photos albums are not recreated.
  - q: How do I back up self-hosted Photofield?
    a: "Back up the photo library volume (photofield-photos), which holds your original photos and videos, and FileBrowser Quantum's volume (filebrowser-data); Photofield's own volume (photofield-data) holds only its cache and thumbnails, which it can rebuild. Keep a copy of the ADMIN_PASSWORD and FILEBROWSER_ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([our guide](/guides/backup-and-restore/), [the user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/timeline.webp
    alt: "Photofield's All Photos collection in the Timeline layout: rows of landscape thumbnails of sunsets, hills, forests and sea, grouped by event, each group headed with its date, time and length, such as Sun, Oct 18 18:16 21 minutes, with search and settings icons at the top right"
    caption: "The Timeline layout: every photo in the library, grouped by when it was taken."
  - src: screenshots/album.webp
    alt: "The 2026-02 Mountains collection in Photofield's Album layout, with mountain photos grouped under day headings such as Tuesday, Feb 3, 2026, Wednesday, Feb 4 and Sunday, Feb 8"
    caption: "The Album layout: one folder's photos, grouped by day."
  - src: screenshots/collections.webp
    alt: "Photofield's home page listing its collections: All Photos, then one per folder, 2026-10 Forest trail, 2026-08 Coast walk, 2026-06 Lake District, 2026-04 Desert trip and 2026-02 Mountains"
    caption: "Collections: All Photos plus one for each folder in your library."
---

Photofield is a fast, self-hosted photo gallery that shows thousands of photos on one zoomable page, read straight from your folders, as a free alternative to browsing your archive in Google Photos. It never changes your files: it reads them and builds its own previews.

You can view a collection as a timeline grouped by date, as an album with day headings, as a wall or on a map, and zoom in from the whole collection to a single picture. Place names are worked out on your server, and videos play alongside photos. A wedding photographer, for example, could upload ten years of shoots, one folder per wedding, and scroll back through any season.

Photofield is a gallery for browsing, not a backup app: there is no phone app, sharing or editing, and everyone who signs in sees the same photos. Search by what is in a photo needs an extra AI service that this template does not include.

Cloudgate installs Photofield on your server with a secure web address and a password prompt in front, since Photofield has no sign-in of its own. It also adds FileBrowser Quantum at a second address, so you can upload photos and folders from your browser; rescan a collection to see new ones.
