---
tagline: A self-hosted reading tracker with reviews, quotes and Goodreads import.
category: reading
alternativeTo: [goodreads, storygraph]
ease: easy
easeNote: Open the app's address and create the first account, which becomes the admin, then import your Goodreads export or add your first book.
license: MIT
goodFor: Readers and households who want a shared, private reading log with Goodreads import, reviews and quotes
features:
  - title: Track every book you read
    text: Mark books as to read, reading, finished or dropped, and look back at your reading history by year and month.
  - title: Add a book in seconds
    text: Search by title, author or ISBN and Jelu fills in the cover, authors, publisher and summary, or scan the barcode with your phone's camera.
  - title: Bring your Goodreads library
    text: Import a Goodreads CSV export or a plain list of ISBNs, and export everything to a CSV file whenever you like.
  - title: Write reviews and keep quotes
    text: Rate books out of 10 with half points, save quotes with their page, and keep each one private or share it by link.
  - title: Shelves, tags and lists
    text: Tag books to build your own shelves, and make lists such as a family wishlist where people tick off what they bought.
  - title: Author pages
    text: Each author gets a page with their books and a short biography fetched from Wikipedia, and duplicate authors can be merged.
  - title: One library for the whole household
    text: Add an account for each person, see each other's libraries and read the reviews other people on your Jelu have written.
switching:
  gain:
    - Your reading history, reviews and quotes stay on your own server, in one database file
    - Free and open source, with no ads and no paid features
    - Accounts for everyone in your household on one Jelu
    - Share a single review, quote or list by link, without sharing everything
  different:
    - No friends, activity feed, reading challenges or recommendations
    - Reviews come only from people who use your Jelu, not from a large community
    - Reading statistics are simple counts by year and all time
    - No phone app; it is a web app that works in a phone's browser
faq:
  - q: Is Jelu free?
    a: Yes, Jelu is free and open source under the MIT licence, with no paid edition, so every feature is included. Self-hosting it costs only your server.
  - q: Is Jelu a good alternative to Goodreads?
    a: Yes, for keeping your own reading log. Jelu covers the personal side of Goodreads, with to-read and finished lists, reviews, quotes, tags and reading history, but it has no friends, feed, reading challenges or recommendations.
  - q: Can I import my Goodreads library into Jelu?
    a: Yes. Export your library from Goodreads as a CSV file and import it on Jelu's imports page; the import runs in the background. Jelu skips books without an ISBN in the file, so check those afterwards, and don't import the same file twice.
  - q: How do I sign in to Jelu the first time?
    a: There is no default account. The first time you open Jelu's address it asks you to create the first user, which gets admin rights, so do this straight after setup. You can add more users later from the settings dashboard.
  - q: Can my family share one Jelu?
    a: Yes, Jelu has an account for each person. Everyone keeps their own reading lists and history, can see the other libraries on your Jelu, and can read each other's reviews.
  - q: Does Jelu have a phone app?
    a: No, Jelu has no phone or desktop app. It is a web app you open in any browser, and on a phone you can scan a book's ISBN barcode with the camera to add it.
  - q: How do I back up self-hosted Jelu?
    a: "Back up Jelu's database volume (jelu-database), which holds your accounts, books, reading history, reviews and quotes, together with jelu-images for covers and author pictures; jelu-imports and jelu-config hold uploaded import files and optional settings. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back. See [Back up and restore](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/home.webp
    alt: "Jelu's home page in the dark theme, with a search box, the book currently being read, Le Secret Du Chant Des Baleines by Christopher Moore with a green reading badge, and a row of recent reading events whose covers are labelled Finished or Dropped"
    caption: "The home page: what you are reading now and your latest finished books."
    credit: { text: "Jelu · MIT", url: https://github.com/bayang/jelu/blob/v0.90.5/screenshots/home-page.png }
  - src: screenshots/my-books.webp
    alt: "Jelu's My books page, a grid of book covers including Au guet!, Le Duel and Akira, each with its title, authors and a finished, reading or dropped badge, and a filter button at the top left"
    caption: "Your library, with the status of every book."
    credit: { text: "Jelu · MIT", url: https://github.com/bayang/jelu/blob/v0.90.5/screenshots/book-list.png }
  - src: screenshots/book-details.webp
    alt: "A Jelu book page for Le Secret Du Chant Des Baleines, with the cover, authors, publisher Gallimard, ISBN-10 and ISBN-13, 414 pages, Owned and To read badges, Edit, Delete and Event buttons, a summary, a Science Fiction tag and links to Goodreads, Google and Amazon"
    caption: "A book's details, with your own tags and badges."
    credit: { text: "Jelu · MIT", url: https://github.com/bayang/jelu/blob/v0.90.5/screenshots/book-detail-1.png }
  - src: screenshots/auto-import.webp
    alt: "Jelu's automatic import preview for Idoru by William Gibson, showing the cover, publisher Penguin, ISBN-13, the Bridge series number 2, Goodreads, Google and Amazon ids, Science Fiction and Fantasy tags, the summary, and Import and Discard buttons"
    caption: "Adding a book: Jelu finds its details online for you to check."
    credit: { text: "Jelu · MIT", url: https://github.com/bayang/jelu/blob/v0.90.5/screenshots/auto-import-preview-result.png }
---

Self-hosted Jelu is a free, open-source reading tracker and Goodreads alternative, a "personal Goodreads" that keeps the books you have read, are reading and want to read on your own server. You add books by title, author or ISBN, and Jelu fetches the cover, authors and summary for you.

Each book can carry a review rated out of 10, quotes with their page, tags and your own notes. Tags become shelves, and lists can be shared by link: a family could keep a birthday wishlist that relatives open by link, while family members on the same Jelu tick off what they bought. Several people can use one Jelu, each with their own history, and read each other's reviews. Jelu also builds an author page for every writer you read, with a biography from Wikipedia.

Coming from Goodreads, you import your CSV export and keep going; you can export everything to CSV at any time. Jelu tracks books only and has no friends, feed or recommendations. It is a web app that works in a phone's browser, where you can scan a barcode to add a book.

Cloudgate installs Jelu on a server Cloudgate provides or one you connect, with a secure web address. Open it, create the first account, which becomes the admin, and your reading log stays with you.
