---
app: jelu
vs: goodreads
vsUrl: https://www.goodreads.com
title: "Jelu vs Goodreads: private log or book network"
description: "Jelu vs Goodreads: a free, self-hosted reading log for a household against Amazon's social book site. Compare price, privacy, reviews, import and apps."
lede: "Jelu or Goodreads comes down to privacy or community: Jelu is a free, open-source reading tracker that keeps your books, reviews and quotes on your own server, while Goodreads is Amazon's free social site with friends, community reviews and recommendations. Jelu suits readers and households who want a private, shared reading log. Goodreads suits readers who want to see what friends read and find books through other readers."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free account; the site carries advertising"
  - label: Hosting
    app: "On your own server, with everything in one database file"
    vs: "Goodreads' own service, owned by Amazon; no self-hosted version"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Tracking
    app: "To read, reading, finished and dropped, history by year and month, tags, custom lists and yearly and all-time counts"
    vs: "Shelves for read, currently reading and want to read, your own shelves and a yearly Reading Challenge"
  - label: Reviews and quotes
    app: "Reviews rated out of 10 with half points and quotes with their page, each private or shared by a public link"
    vs: "Ratings and reviews, plus community reviews you can read and comment on"
  - label: Social features
    app: "Accounts for everyone on your Jelu, who see each other's libraries and reviews; no friends, feed or groups"
    vs: "Friends, reading activity, community reviews, comments and groups"
  - label: Import and export
    app: "Imports a Goodreads CSV export or a list of ISBNs; exports your data to CSV"
    vs: "Exports your library as a CSV file from the website"
  - label: Mobile apps
    app: "None; a web app that works in a phone's browser, with barcode scanning by camera"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want your reading history, reviews and quotes on your own server, not in an Amazon account."
  - "You want one reading log for the whole household, with an account for each person."
  - "You want an ad-free, open-source app (MIT) where every feature is free."
  - "You want to share a single review, quote or list by link, such as a family wishlist, without sharing everything."
  - "You want to bring your Goodreads library with you and export your data to CSV whenever you like."
chooseVs:
  - "You want to see what your friends are reading and talk about books with them."
  - "You rely on community reviews, groups and recommendations to decide what to read next."
  - "You like the yearly Reading Challenge and want more than simple counts of what you read."
  - "You want iPhone and Android apps and a service someone else runs, with no server to look after."
  - "You prefer a large, long-running service: Goodreads launched in 2007, while Jelu is mostly the work of one developer."
moving: "In Goodreads, open My Books on the website, choose Import and export, then Export Library, and download the CSV file; the Goodreads phone app cannot export. In Jelu, open the Imports page, choose Goodreads, select the file and import it. The import runs in the background and reports in Jelu's messages when it is done. Jelu skips rows without an ISBN, so add those books by hand, and import the file only once, because a second import can create duplicates. Your Goodreads friends, community reviews, groups and Reading Challenge history do not come across, because Jelu has no social network."
faq:
  - q: Is Jelu better than Goodreads?
    a: "Jelu is better than Goodreads for readers and households who want a private, ad-free reading log on their own server, with reviews, quotes and custom lists. Goodreads is better for readers who want friends, community reviews, groups, recommendations and phone apps."
  - q: Is Jelu free?
    a: "Yes. Jelu is free and open source under the MIT licence, with no paid edition, so every feature is included. Goodreads is also free to use, but it is a proprietary service that carries advertising. To run Jelu you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can I import my Goodreads library into Jelu?
    a: "Yes. Export your library from the Goodreads website as a CSV file, then import it on Jelu's Imports page. Jelu skips books without an ISBN in the file, so add those by hand, and import the file only once. Friends, community reviews and groups from Goodreads do not come across."
  - q: Can my family share one Jelu, as they would on Goodreads?
    a: "Yes, in a smaller way. Jelu gives each person on your server an account with their own reading history, and everyone can see the other libraries and read each other's reviews. Goodreads connects you with friends anywhere, but Jelu only with the people who use your Jelu."
  - q: Does Jelu have a phone app like Goodreads?
    a: "No. Goodreads has iPhone and Android apps, while Jelu is a web app you open in a phone's browser. On a phone, Jelu can scan a book's ISBN barcode with the camera to add it."
sources:
  - title: About Goodreads
    url: https://www.goodreads.com/about/us
  - title: Goodreads terms of use
    url: https://www.goodreads.com/about/terms
  - title: Jelu repository and README
    url: https://github.com/bayang/jelu/blob/v0.90.5/README.md
  - title: Jelu licence (MIT)
    url: https://github.com/bayang/jelu/blob/v0.90.5/LICENSE
  - title: Jelu imports
    url: https://bayang.github.io/jelu-web/usage/imports/
  - title: Jelu reviews
    url: https://bayang.github.io/jelu-web/usage/reviews/
---

### Jelu and Goodreads pricing

As of December 2026, both cost nothing to use, but in different ways.

Goodreads is free to join. It is owned by Amazon, its terms point to advertisers on the site, and its pages link to interest-based ad settings.

Jelu is free and open source under the MIT licence. There is no paid edition, cloud plan or paid feature, and no ads; the developer takes donations only. Your cost is the server it runs on.

### Privacy and hosting

Goodreads keeps your shelves, ratings and reviews in your Goodreads account, under Amazon's conditions of use. There is no version you can run yourself.

Jelu runs on a server you choose and keeps everything in one SQLite database file, so your reading history stays with you. Its author built it so that a reading history would not be lost when an online service shuts down. The trade-off is that you look after the server, its updates and its backups.

### Tracking, reviews and quotes

Goodreads has shelves for books you have read, are reading and want to read, your own shelves, ratings, reviews and a yearly Reading Challenge.

Jelu marks books as to read, reading, finished or dropped, and shows your history by year and month. You add a book by title, author or ISBN, or by scanning its barcode, and Jelu fetches the cover, authors and summary. Reviews are rated out of 10 with half points, quotes keep their page, and tags become shelves. Each author gets a page with a biography from Wikipedia. Its statistics are counts by year and all time, with no reading challenge.

### Sharing with a household, not a network

This is where the two differ most. Goodreads is a social network: you follow what friends are reading, read and comment on community reviews, join groups and get recommendations.

Jelu shares only with the people on your server. Each person has an account, and everyone can see the other libraries and read each other's reviews. A single review, quote or list can also get a public link, such as a family wishlist that relatives open and people on your Jelu tick off. There are no friends, feed, groups or recommendations.

### Phone apps and extras

Goodreads has iPhone and Android apps. Jelu is a web app that works in a phone's browser, with light, dark and other themes, and no separate app. It also offers an API and snippets to show your books on a blog.
