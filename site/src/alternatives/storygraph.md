---
apps:
  ryot:
    fit: "A private log of the books and audiobooks you read, with dates, ratings, reviews, a want-to-read list and graphs of what you read, and it imports your StoryGraph export: books with an ISBN come across, and your to-read shelf becomes Ryot's Watchlist. Its statistics are totals and graphs across all your media, not StoryGraph's mood and genre charts, recommendations need a paid Ryot Pro key, and there is no community. The same app tracks films, shows, games and workouts."
    import: yes
  jelu:
    fit: "A books-only reading log for one reader or a household: mark books as to read, reading, finished or dropped, with ratings, reviews, quotes, tags, custom lists and ISBN barcode scanning from your phone. It has no StoryGraph importer; it imports a Goodreads export or a list of ISBNs. Its statistics are yearly and all-time counts, with no mood or genre charts and no recommendations."
    import: no
moving: |
  With Ryot, open your StoryGraph profile, go to Manage Account, choose Export StoryGraph Library and then Generate export. When the email says it is ready, download the CSV file and upload it on Ryot's import page, choosing StoryGraph. Only books with an ISBN come across, so add any missing ISBNs to the file first, or add those books by hand afterwards. Your to-read shelf becomes Ryot's Watchlist.

  Jelu cannot read a StoryGraph export. It imports a list of ISBNs, so you can copy the ISBN column of your StoryGraph export into one to bring the books across; ratings, reviews and reading dates then have to be added again by hand. If you still have a Goodreads account, importing your Goodreads export into Jelu brings more of your history.
faq:
  - q: "Can Ryot import my StoryGraph library?"
    a: "Yes. Export your library from StoryGraph's Manage Account page as a CSV file and upload it on Ryot's import page. Books with an ISBN come across, and your to-read shelf becomes Ryot's Watchlist."
  - q: "Should I choose Ryot or Jelu?"
    a: "Choose Ryot to bring your StoryGraph history with you and keep your reading next to the films, shows and games you track. Choose Jelu for a books-only log a household can share, with reviews, quotes, custom lists and barcode scanning, if you are happy to rebuild your history from a list of ISBNs or a Goodreads export."
  - q: "Do these StoryGraph alternatives have mood charts or recommendations?"
    a: "No mood charts. Ryot shows graphs and totals of what you read, and its recommendations need a paid Ryot Pro key; Jelu shows yearly and all-time counts and has no recommendations."
  - q: "Can several people use one server?"
    a: "Yes. Both Ryot and Jelu give each person their own account, and the first account created becomes the admin. In Jelu, people on the same server can see each other's libraries and reviews."
---

StoryGraph is a reading tracker and book recommendation site: you log what you read, rate and review books, see charts of your reading by mood, pace and genre, and get suggestions for what to read next. The app is free to use, and a paid Plus subscription adds advanced statistics and more recommendations.

People look for a self-hosted alternative when they want their reading history on a server they control rather than in one company's account. Ryot keeps a private log of every book you read, imports your StoryGraph export and also tracks films, shows and games; Jelu keeps a books-only log a household can share, with reviews, quotes and custom lists. Both replace the tracking side of StoryGraph, not its community or its recommendations.
