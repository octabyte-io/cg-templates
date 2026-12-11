---
tagline: A self-hosted reading tracker for your books, notes and quotes.
category: reading
alternativeTo: [goodreads]
ease: easy
easeNote: Open the app's address, register your own account, then close sign-ups on the Variables tab if nobody else should join.
license: Apache-2.0
goodFor: Readers who want a private, books-only reading log with Goodreads import and an optional public profile
features:
  - title: Find any book in seconds
    text: Search by title, author or ISBN through Open Library and pick the exact edition, or add a book by hand.
  - title: Sort your books into lists
    text: Keep Currently reading, To be read, Read and Did not finish lists, and filter your library by author.
  - title: Track your progress
    text: Log the page or percentage you have reached, with reading sessions and start and end dates.
  - title: Rate books and keep notes
    text: Give half-star ratings and save notes and quotes with page numbers, each private or public.
  - title: Share a public profile
    text: Show your library and public notes on a profile page, and post your reading progress to Mastodon if you like.
  - title: Bring your Goodreads library
    text: Import a Goodreads or BookLogr CSV file, ratings included, and export to CSV, JSON or HTML.
  - title: Add your own fields
    text: Record anything else per book with custom text, number, date, choice or yes/no fields.
switching:
  gain:
    - Your reading history, ratings and notes stay on your own server
    - Import your Goodreads library, ratings included
    - No ads, and every feature is free
    - Choose what is public, book by book and note by note
  different:
    - No friends, activity feed, community reviews or recommendations as on Goodreads
    - No reading challenge or reading statistics
    - No phone app; it is a web app that works in a phone's browser
    - Upstream says it is under active development, with bugs and breaking changes to expect
faq:
  - q: Is BookLogr free?
    a: Yes, BookLogr is free and open source under the Apache-2.0 licence, with no paid edition, so every feature is included. Self-hosting it costs only your server.
  - q: Is BookLogr a good alternative to Goodreads?
    a: Yes, for keeping your own reading log. BookLogr covers Goodreads' personal side, with lists, progress, ratings, notes and a public profile, but it has no friends, feed, community reviews or recommendations.
  - q: Can I import my Goodreads library into BookLogr?
    a: Yes. Export your library from Goodreads as a CSV file and import it in BookLogr; ratings come across too. BookLogr also exports your books to CSV, JSON or HTML.
  - q: How do I sign in to BookLogr the first time?
    a: "There is no default account: open /register on your BookLogr address and create your account with your email and a password. Anyone who finds the address can sign up until you close it, so afterwards set ALLOW_REGISTRATION to false on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)) and deploy again."
  - q: Does BookLogr have a phone app?
    a: No, BookLogr has no phone or desktop app. It is a web app built to work well on a phone's screen, with light and dark themes.
  - q: Is BookLogr finished software?
    a: Not yet. BookLogr's developer says it is under active development and to expect bugs and breaking changes, so back it up before you update.
  - q: How do I back up self-hosted BookLogr?
    a: "Back up BookLogr's one volume (booklogr-data), which holds its database with your accounts, books, lists, progress and notes, and keep a copy of the AUTH_SECRET_KEY variable, which keeps people signed in. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/library.webp
    alt: "BookLogr's My Library page with an icon sidebar, tabs for Currently reading, To be read and Read, and two book cards, Badass Habits at 38% and Harry Potter and the Prisoner of Azkaban by J. K. Rowling at 80%, each with a progress bar and an Update progress button"
    caption: "Your library, with a progress bar for each book you are reading."
    credit: { text: "BookLogr · Apache-2.0", url: https://github.com/Mozzo1000/booklogr/blob/v1.12.0/assets/library.png }
  - src: screenshots/public-profile.webp
    alt: "A BookLogr public profile for John D, with counts of 0 read, 2 reading and 3 to be read, tabs to filter the books, and book cards with covers, authors and labels such as To be read and Currently reading"
    caption: "An optional public profile that shows your library to others."
    credit: { text: "BookLogr · Apache-2.0", url: https://github.com/Mozzo1000/booklogr/blob/v1.12.0/docs/static/img/feature_section_02.png }
  - src: screenshots/book-details.webp
    alt: "A BookLogr book page for A Court of Mist and Fury by Sarah J. Maas, with a large cover, the description, 640 pages and the ISBN, and Add to list and Open Library buttons"
    caption: "A book's details, filled in from Open Library."
    credit: { text: "BookLogr · Apache-2.0", url: https://github.com/Mozzo1000/booklogr/blob/v1.12.0/docs/static/img/feature_section_03.png }
  - src: screenshots/add-book.webp
    alt: "BookLogr's Add book dialog with the Red Rising cover and a Replace cover button, and fields for ISBN, title, author, description, number of pages and the reading list, set to To be read, with Close and Save buttons"
    caption: "Adding a book by hand when Open Library doesn't have it."
    credit: { text: "BookLogr · Apache-2.0", url: https://github.com/Mozzo1000/booklogr/blob/v1.12.0/docs/static/img/add-book-modal.png }
---

Self-hosted BookLogr is a free, open-source reading tracker for your personal book library, and a self-hosted alternative to Goodreads for keeping your own reading log. You find books by title, author or ISBN through Open Library, sort them into Currently reading, To be read, Read and Did not finish, and track the page you are on.

Each book can have a half-star rating, notes and quotes, and your own custom fields. You can keep everything private or turn on a public profile that shows your library and chosen notes, and BookLogr can post your progress to Mastodon. A book club organiser, for example, could import her Goodreads library, keep quotes for the next meeting against each book, and share her profile link so members see what she is reading.

BookLogr tracks books only, with no friends, feed or recommendations. It is a web app made for phone screens, with no separate app, and its developer warns of breaking changes while it is under active development.

Cloudgate installs BookLogr on a server Cloudgate provides or one you connect, with a secure web address for the app and one for its API. Register your account, then close sign-ups.
