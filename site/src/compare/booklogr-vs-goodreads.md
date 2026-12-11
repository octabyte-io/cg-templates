---
app: booklogr
vs: goodreads
vsUrl: https://www.goodreads.com
title: "BookLogr vs Goodreads: reading log or network"
description: "BookLogr vs Goodreads: a free, self-hosted reading log against Amazon's social book site. Compare price, privacy, features, Goodreads import and apps."
lede: "BookLogr or Goodreads comes down to privacy or community: BookLogr is a free, open-source reading log that keeps your books, ratings and notes on your own server, while Goodreads is Amazon's free social site with friends, reviews and recommendations. BookLogr suits readers who want a private log with an optional public profile. Goodreads suits readers who want to see what friends read, read reviews and get suggestions."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free account; the site carries advertising"
  - label: Hosting
    app: "On your own server"
    vs: "Goodreads' own service, owned by Amazon; no self-hosted version"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Tracking
    app: "Currently reading, To be read, Read and Did not finish lists, page progress, half-star ratings, notes and quotes"
    vs: "Shelves for read, currently reading and want to read, ratings, reviews and a yearly Reading Challenge"
  - label: Social features
    app: "An optional public profile and progress posts to Mastodon; no friends, feed or reviews"
    vs: "Friends, reading activity, community reviews, comments, groups and Ask the Author"
  - label: Recommendations
    app: "None"
    vs: "Suggestions from Goodreads' recommendation engine"
  - label: Import and export
    app: "Imports a Goodreads CSV export, ratings included; exports CSV, JSON or HTML"
    vs: "Exports your library as a CSV file from the website"
  - label: Mobile apps
    app: "None; a web app built for phone screens"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want your reading history, ratings and notes on your own server, not in an Amazon account."
  - "You want a simple, books-only log with no ads, where every feature is free."
  - "You want to choose what is public, book by book and note by note, with an optional public profile."
  - "You post on Mastodon and want your reading progress shared there."
  - "You want an open-source app (Apache-2.0) that imports your Goodreads library, ratings included."
chooseVs:
  - "You want to see what your friends are reading and talk about books with them."
  - "You rely on community reviews, groups and recommendations to decide what to read next."
  - "You like the yearly Reading Challenge and the reading history Goodreads keeps for you."
  - "You want iPhone and Android apps and a service someone else runs, with no server to look after."
  - "You want finished software: BookLogr's developer warns it is under active development, with bugs and breaking changes to expect."
moving: "In Goodreads, open My Books on the website, choose Import and export, then Export Library, and download the CSV file; the Goodreads phone app cannot export. In BookLogr, open Settings, then the Data tab, choose Goodreads CSV under Import books, select the file and upload it. Your books and ratings come across. Your Goodreads friends, reviews from other readers, groups and Reading Challenge history do not, because BookLogr has no social network. Once your own account exists, close sign-ups if nobody else should join, and turn on your public profile if you want one."
faq:
  - q: Is BookLogr better than Goodreads?
    a: "BookLogr is better than Goodreads for readers who want a private, ad-free reading log on their own server, with an optional public profile. Goodreads is better for readers who want friends, community reviews, groups, recommendations and phone apps."
  - q: Is BookLogr free?
    a: "Yes. BookLogr is free and open source under the Apache-2.0 licence, with no paid edition, so every feature is included. Goodreads is also free to use, but it is a proprietary service that carries advertising. To run BookLogr you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my Goodreads library into BookLogr?
    a: "Yes. Export your library from the Goodreads website as a CSV file, then choose Goodreads CSV under Import books in BookLogr's settings. Your books and ratings come across; friends, community reviews and groups from Goodreads do not."
  - q: Does BookLogr have friends and reviews like Goodreads?
    a: "No. BookLogr has no friends, activity feed, community reviews or recommendations. It can show your library and the notes and quotes you mark public on a profile page, and post your reading progress to Mastodon, which Goodreads does not do."
  - q: Does BookLogr have a phone app like Goodreads?
    a: "No. Goodreads has iPhone and Android apps, while BookLogr is a web app built to work well in a phone's browser, with light and dark themes."
sources:
  - title: About Goodreads
    url: https://www.goodreads.com/about/us
  - title: Goodreads terms of use
    url: https://www.goodreads.com/about/terms
  - title: BookLogr website
    url: https://booklogr.app
  - title: BookLogr repository and README
    url: https://github.com/Mozzo1000/booklogr
  - title: BookLogr import and export
    url: https://github.com/Mozzo1000/booklogr/blob/v1.12.0/docs/docs/04%20-%20Features/Import-export-books.md
  - title: BookLogr changelog
    url: https://github.com/Mozzo1000/booklogr/blob/v1.12.0/CHANGELOG.md
---

### BookLogr and Goodreads pricing

As of December 2026, both cost nothing to use, but in different ways.

Goodreads is free to join, and you do not have to register to browse it. It is owned by Amazon, its terms point to advertisers on the site, and its pages link to interest-based ad settings.

BookLogr is free and open source under the Apache-2.0 licence. There is no paid, enterprise or cloud edition, so every feature is included and there are no ads. Your cost is the server it runs on.

### Privacy and hosting

Goodreads keeps your shelves, ratings and reviews in your Goodreads account, under Amazon's conditions of use. There is no version you can run yourself.

BookLogr runs on a server you choose, so your reading history, ratings and notes stay with you. You decide what is public: each note and quote can be private or public, and the public profile is optional. The trade-off is that you look after the server, its updates and its backups.

### Tracking your reading

Both tools keep a record of what you read. Goodreads has shelves for books you have read, are reading and want to read, your own shelves, ratings, reviews, and a yearly Reading Challenge.

BookLogr finds books by title, author or ISBN through Open Library and sorts them into Currently reading, To be read, Read and Did not finish. You log the page or percentage you have reached, rate books on a half-star scale, keep notes and quotes with page numbers, and add custom fields such as text, dates or yes/no. It has no reading challenge or reading statistics.

### Social features and recommendations

This is where the two differ most. Goodreads is a social network: you see what friends are reading, read and comment on community reviews, join groups and get suggestions from its recommendation engine.

BookLogr has none of that. It can show your library and public notes on a profile page you share as a link, and post your reading progress to Mastodon. That makes it a reading log with a profile, not a place to meet other readers.

### Apps and maturity

Goodreads has iPhone and Android apps. BookLogr is a web app designed for phone screens, with light and dark themes and no separate app.

Goodreads launched in 2007. BookLogr is younger, and its developer warns that it is under active development, with bugs and breaking changes to expect, so back it up before you update.
