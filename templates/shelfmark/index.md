---
tagline: Self-hosted search and requests for e-books and audiobooks.
category: reading
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate shows, then add the sources, download clients and book-details services you want to use in Settings.
license: MIT
goodFor: Households running Calibre-Web-Automated, Grimmory or Audiobookshelf who want one page to search, request and fetch books into that library
features:
  - title: One search across your sources
    text: Search once and see matching releases from every source you have set up, such as Usenet or torrent indexers through Prowlarr or Jackett, IRC, Soulseek through slskd, and web sources.
  - title: Book details first
    text: Results come from book-details services such as Hardcover, Open Library and Google Books, with covers, editions and ratings, before you pick a file.
  - title: E-books and audiobooks
    text: Audiobooks get their own handling, and an audiobook spread over many files is kept together as one release.
  - title: Requests and approvals
    text: Give each person an account; they browse and request books, and an admin approves or rejects each request, with notifications when something changes.
  - title: Straight into your library
    text: Downloads are renamed and filed by author and title, into a folder such as Calibre-Web-Automated's or Audiobookshelf's import folder, and books you already own are marked.
  - title: Your choice of sign-in
    text: Use local accounts, single sign-on through OIDC, sign-in from a proxy in front of it, or the user list of an existing Calibre-Web.
  - title: Live download queue
    text: An Activity panel shows every download in progress, finished downloads and waiting requests in one place.
faq:
  - q: Is Shelfmark free?
    a: Yes. Shelfmark is free, open-source software under the MIT licence, with no paid edition, plans or cloud service. You pay only for your server and its storage.
  - q: Is Shelfmark the same as Calibre-Web-Automated-Book-Downloader?
    a: Yes. Shelfmark is the new name of Calibre-Web-Automated-Book-Downloader, from the same developer and repository. Its maintainers describe it as feature stable and maintained on a best-effort basis, with bug fixes, security updates and small improvements still released but no roadmap for new features.
  - q: Where does Shelfmark get books from?
    a: From the sources you add yourself. Shelfmark hosts and distributes no content, and no source is turned on when you install it, so searches find nothing to download until the admin sets one up. Each source and download client is chosen and configured by the admin, who is responsible for using only sources they have the right to download from, such as indexers they are entitled to use or public-domain books.
  - q: Does Shelfmark work with Calibre-Web-Automated and Audiobookshelf?
    a: Yes. Point Shelfmark's download folder at the import folder of Calibre-Web-Automated, Grimmory or Audiobookshelf and finished books are added to that library automatically. Its library check can also mark search results you already have in Calibre or Audiobookshelf. Shelfmark itself is not a reader or a library manager.
  - q: Is Shelfmark a good Readarr alternative?
    a: Partly. Shelfmark is a manual search and request tool, the way in to your book library. Unlike Readarr or LazyLibrarian, it does not watch authors or series for new books, queue future releases or manage and tag the library you already have.
  - q: How do I sign in to Shelfmark the first time?
    a: Sign in with the username admin and the password Cloudgate shows for this app. Out of the box Shelfmark has no sign-in at all, so the template creates the admin account and turns sign-in on before the first start. You can later change the password, add users or switch to single sign-on in Shelfmark's settings.
  - q: How do I back up self-hosted Shelfmark?
    a: "Back up Shelfmark's config volume (shelfmark-config), which holds its settings, users, requests and cover cache, and its books volume (shelfmark-books), which holds downloaded files not yet moved into your library. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/search-results.webp
    alt: "Shelfmark's dark-themed search results for Charles Dickens: a grid of book cards for A Christmas Carol, A Tale of Two Cities, Great Expectations, Oliver Twist, David Copperfield, Bleak House, Hard Times and Our Mutual Friend, each with its cover, author, year, rating, reader count and a green Get button, with a Most popular sort menu and view toggles at the top"
    caption: "Search results with book details, covers and a Get button on each title."
    credit: { text: "Shelfmark · MIT", url: https://github.com/calibrain/shelfmark/blob/v1.8.0/README_images/search-results.png }
  - src: screenshots/find-releases.webp
    alt: "The Find releases dialog in Shelfmark for The Iliad by Homer, with book details from Hardcover including rating, readers and a description, then tabs for three configured sources and a list of matching releases showing language EN, format EPUB, file size and a download button"
    caption: "Picking a release for one book from the sources the admin has set up."
    credit: { text: "Shelfmark · MIT", url: https://github.com/calibrain/shelfmark/blob/v1.8.0/README_images/multi-source.png }
  - src: screenshots/activity-requests.webp
    alt: "Shelfmark's Activity side panel open over search results, with two book requests from a test user under Needs review, each with approve and reject buttons, two finished EPUB downloads of Bleak House and David Copperfield under Complete with size and source, and tabs for All, Downloads and Requests"
    caption: "The Activity panel, where admins approve requests and follow downloads."
    credit: { text: "Shelfmark · MIT", url: https://github.com/calibrain/shelfmark/blob/v1.8.0/README_images/downloads.png }
---

Shelfmark is a free, open-source, self-hosted web app for searching and requesting e-books and audiobooks across the sources you set up, then filing them in your own library. It was formerly called Calibre-Web-Automated-Book-Downloader, and it is maintained on a best-effort basis.

You search by title or author and see book details, covers and editions first, then pick a release from the indexers, download clients and other sources the admin has configured, such as Soulseek through [slskd](/templates/slskd/). Shelfmark renames the file and puts it where your library picks it up, such as the import folder of [Calibre-Web-Automated](/templates/calibre-web-automated/), [Grimmory](/templates/grimmory/) or [Audiobookshelf](/templates/audiobookshelf/). A household could give each member an account so they request the books and audiobooks they want, while one person approves the requests and keeps the shared library in order.

Shelfmark hosts no books and starts with no source turned on. The admin chooses each source and is responsible for using only ones they have the right to download from. It is not a reader or a library manager, and it does not watch authors for new releases.

Cloudgate installs Shelfmark on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in as admin with the password Cloudgate shows.
