---
apps:
  ryot:
    fit: "A private log of what you read and listen to: mark books and audiobooks as read, as many times as you like, with dates, ratings, reviews, a want-to-read list and statistics, and it imports your Goodreads export. It looks books up in Open Library, so it works for paper books too. It has no friends or community reviews, and recommendations are part of the paid Ryot Pro. The same app tracks films, shows, games and workouts."
    import: yes
  bookorbit:
    fit: "Tracks your own reading privately: status, start and finish dates, ratings, reviews, yearly goals, reading time and statistics, for the e-books and audiobooks in your BookOrbit library. It is not a social network: there are no friends, community reviews or recommendations, and it cannot import your Goodreads shelves."
    import: no
  yamtrack:
    fit: "Tracks books next to the films, series, anime and games you follow: status, scores, start and finish dates, rereads and notes, with book details from Hardcover and Open Library, and it imports your Goodreads export. It has no e-book library or reader, and no friends, community reviews or recommendations."
    import: yes
  booklogr:
    fit: "A books-only reading log: find books by title, author or ISBN through Open Library, sort them into Currently reading, To be read, Read and Did not finish, track the page you are on, rate them and keep notes and quotes, and it imports your Goodreads export. Unlike the others it can show your library and chosen notes on a public profile and post your progress to Mastodon, but there are no friends, feed, community reviews or recommendations, and its makers warn it is still under active development."
    import: yes
  jelu:
    fit: "A books-only reading log for one reader or a whole household: mark books as to read, reading, finished or dropped, rate and review them, save quotes, sort them with tags and custom lists, and add books by title, author or by scanning the ISBN barcode with your phone's camera. It imports your Goodreads export, though rows without an ISBN are skipped. Reviews and quotes can be shared with the other people on your server or by a public link, but there are no friends, feed, reading challenge or recommendations, and its statistics are yearly and all-time counts."
    import: yes
moving: |
  With Ryot, in Goodreads open My Books, choose Import and export, then Export Library, and download the CSV file. Upload it on Ryot's import page and choose Goodreads: your books come across, and your Want to Read shelf becomes Ryot's Watchlist. From then on, mark books as you start and finish them, in the browser or from your phone's home screen.

  BookOrbit cannot import a Goodreads export, so start with your library: upload your DRM-free e-books and audiobooks, and BookOrbit fills in covers, authors and series from online sources. Then mark what you have read and are reading, and set this year’s reading goal. Reading time and progress fill in as you read in the browser, the iPhone app, a Kobo or KOReader. If you still want a public reading profile, BookOrbit can send your status and progress to Hardcover or The StoryGraph.

  With Yamtrack, export your library from Goodreads as a CSV file and upload it on Yamtrack's import page, and your books come across. From then on, log books as you start and finish them, next to everything else you track.

  With BookLogr, export your library from Goodreads as a CSV file and bring it in with BookLogr's Goodreads import, ratings included. Once your own account exists, close sign-ups if nobody else should join, and switch on your public profile if you want one.

  With Jelu, export your library from Goodreads as a CSV file and upload it on Jelu's import page. The import runs in the background; books without an ISBN in the file are skipped, so add those by hand, and import the file only once, because a second import creates duplicates. The first account you create is the admin; add accounts for the rest of your household in the settings.
faq:
  - q: "Can Ryot import my Goodreads library?"
    a: "Yes. Export your library from Goodreads as a CSV file and upload it on Ryot's import page. Your books come across, and your Want to Read shelf becomes Ryot's Watchlist."
  - q: "Should I choose Ryot, BookOrbit, Yamtrack, BookLogr or Jelu?"
    a: "Choose Ryot to log any book you read, paper or digital, and bring your Goodreads history with you. Choose BookOrbit if you own your e-books and audiobooks as files and want to read them and track your reading in the same app; it cannot import from Goodreads. Choose Yamtrack if you want books in the same list as the films, series, anime and games you follow. Choose BookLogr for a simple books-only log with a public profile, and bring your Goodreads history with you. Choose Jelu for a books-only log a household can share, with reviews, quotes, custom lists and barcode scanning, and bring your Goodreads history with you too."
  - q: "Which Goodreads alternative has a public profile?"
    a: "BookLogr. It can show your library and the notes and quotes you mark public on a profile page, and post your reading progress to Mastodon. It has no friends, feed or community reviews, so it is a profile, not a social network."
  - q: "Can BookOrbit import my Goodreads shelves?"
    a: "No. BookOrbit has no Goodreads import. It uses Goodreads only as one source of book details such as covers and descriptions."
  - q: "Does BookOrbit have friends or book recommendations?"
    a: "No. BookOrbit is a private library and reading tracker, so there are no friends, community reviews or recommendations from other readers. It can share your progress with Hardcover or The StoryGraph if you use them."
  - q: "Can several people in one household track their own reading?"
    a: "Yes. Each person has their own account, with their own reading status, progress and statistics in a shared library."
  - q: "Can Yamtrack import my Goodreads shelves?"
    a: "Yes. Export your library from Goodreads as a CSV file and upload it on Yamtrack's import page."
  - q: "Can Jelu add a book by scanning its barcode?"
    a: "Yes. Jelu can read a book's ISBN barcode with your phone's camera and fill in the details from online sources. You can also search by title, author or ISBN."
---

Goodreads, owned by Amazon, is the best-known site for keeping track of books: you shelve what you have read and want to read, rate and review books, set a yearly reading challenge and see what friends are reading.

Readers look for an alternative because their reading history sits in an Amazon-owned account. A self-hosted Ryot keeps a private record of every book you read on your own server and brings your Goodreads history with it; BookOrbit keeps that record next to the e-books and audiobooks you own; Yamtrack keeps your reading next to the films, series and games you track, and imports your Goodreads export; BookLogr keeps a books-only log with an optional public profile, and imports your Goodreads export too; Jelu keeps a books-only log a household can share, with reviews, quotes and custom lists, and imports your Goodreads export as well. All five replace the tracking side of Goodreads, not the social network.
