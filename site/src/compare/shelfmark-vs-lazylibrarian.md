---
app: shelfmark
vs: lazylibrarian
vsName: LazyLibrarian
vsUrl: https://lazylibrarian.gitlab.io
title: "Shelfmark vs LazyLibrarian: book search tools"
description: "Shelfmark vs LazyLibrarian: Shelfmark is a search and request page for books and audiobooks; LazyLibrarian follows authors and fetches new books. Compare both."
lede: "Shelfmark and LazyLibrarian are both free, open-source tools that fetch e-books and audiobooks into your library, and how you want to find books decides between them: Shelfmark is a search page where your household looks up a book and requests it, while LazyLibrarian follows authors and grabs their books, and magazine issues, as they appear. Shelfmark suits shared households. LazyLibrarian suits one collector who wants new books found automatically."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; you pay only for the server"
  - label: Hosting
    app: "Self-hosted in Docker, with a standard and a lighter Lite image"
    vs: "Self-hosted with Python 3.7 or later, or the LinuxServer.io Docker image"
  - label: Source code
    app: "Open source, MIT"
    vs: "Open source, GPL-3.0"
  - label: How you find books
    app: "You search by title or author and choose a release; no watching for new books"
    vs: "You follow authors, mark books as wanted, and it searches for them on a schedule"
  - label: Users and requests
    app: "Several users, requests with admin approval, and OIDC or proxy sign-in"
    vs: "Its site and README describe no request or approval feature"
  - label: Magazines
    app: "Books and audiobooks only"
    vs: "Searches for magazines and watches for new issues"
  - label: Download clients
    app: "qBittorrent, Transmission, Deluge, rTorrent, NZBGet, SABnzbd, a blackhole folder, debrid, IRC and Soulseek via slskd"
    vs: "SABnzbd, NZBGet, Deluge, Transmission, uTorrent, qBittorrent, rTorrent, Synology Download Station or a blackhole folder"
  - label: Library tools
    app: "Delivers to Calibre-Web-Automated, Grimmory or Audiobookshelf; marks books you already own"
    vs: "Imports a Calibre library, writes Calibre metadata files, and serves an OPDS feed"
chooseApp:
  - "Several people in your household should be able to search and ask for books, with you approving requests."
  - "You want sign-in through single sign-on (OIDC) or a proxy, or through Calibre-Web's users."
  - "You want one search across many sources, with covers and ratings from Hardcover and Open Library."
  - "You want books delivered straight into Calibre-Web-Automated, Grimmory or Audiobookshelf."
  - "You prefer to choose each book yourself rather than have a tool download on its own."
chooseVs:
  - "You want to follow authors and have their new books found and downloaded automatically, which Shelfmark says it does not do."
  - "You want magazines, with new issues found as they come out."
  - "You want an OPDS feed so your e-reader app can browse and download books."
  - "You want to import an existing Calibre library and keep Calibre-style metadata next to each book."
  - "You want a project with new features still coming: Shelfmark is maintained on a best-effort basis with no feature roadmap."
moving: "There is nothing to import: Shelfmark has no importer from LazyLibrarian, and it does not keep a list of wanted books or followed authors. Your book files stay where they are. Set up Shelfmark with the same download clients and indexers (through Prowlarr or Jackett), and point its download folder at your library's ingest folder, such as Calibre-Web-Automated's. Turn on Library Check so Shelfmark marks books you already have in Calibre or Audiobookshelf. If you want a wanted list to carry on, keep it as a Hardcover shelf and turn on Hardcover Sync, which turns that shelf into requests. LazyLibrarian's author list, magazine subscriptions and OPDS feed have no equivalent in Shelfmark."
faq:
  - q: Is Shelfmark better than LazyLibrarian?
    a: "Shelfmark is better than LazyLibrarian for households where several people search for and request books, with approvals and single sign-on. LazyLibrarian is better for following authors, getting new books and magazine issues automatically, and serving an OPDS feed."
  - q: Is Shelfmark free?
    a: "Yes. Shelfmark is free and open source under the MIT licence, and LazyLibrarian is free under the GPL-3.0 licence. To run Shelfmark you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Does Shelfmark watch authors like LazyLibrarian?
    a: "No. Shelfmark says it does not monitor authors, series or new releases, and it does not queue books that are not available yet. LazyLibrarian follows authors and searches for wanted books on a schedule. Shelfmark's closest feature is Hardcover Sync, which turns a Hardcover shelf into requests."
  - q: Is Shelfmark a Readarr alternative?
    a: "Partly. Readarr is marked as retired on the Servarr wiki, and both Shelfmark and LazyLibrarian fill some of that gap. LazyLibrarian is closer to how Readarr worked, following authors and fetching their books, while Shelfmark is a search and request page."
  - q: Does Shelfmark work with Calibre-Web-Automated?
    a: "Yes. Shelfmark can send finished downloads to Calibre-Web-Automated's ingest folder, and also works with Grimmory, Calibre-Web and Audiobookshelf. LazyLibrarian works with Calibre directly, importing a Calibre library or adding books through calibredb."
sources:
  - title: Shelfmark on GitHub (README, v1.8.0)
    url: https://github.com/calibrain/shelfmark/blob/v1.8.0/readme.md
  - title: Shelfmark users and requests
    url: https://github.com/calibrain/shelfmark/blob/v1.8.0/docs/users-and-requests.md
  - title: Shelfmark Hardcover Sync
    url: https://github.com/calibrain/shelfmark/blob/v1.8.0/docs/hardcover-sync.md
  - title: LazyLibrarian
    url: https://lazylibrarian.gitlab.io/
  - title: LazyLibrarian on GitLab
    url: https://gitlab.com/LazyLibrarian/LazyLibrarian
  - title: LazyLibrarian Docker image (LinuxServer.io)
    url: https://hub.docker.com/r/linuxserver/lazylibrarian/
  - title: Readarr on the Servarr wiki
    url: https://wiki.servarr.com/readarr
---

### Search and request, or follow and fetch

This decides most choices. [Shelfmark](../../templates/shelfmark/) is a manual search tool. You, or anyone you give an account, search for a book or audiobook, pick a release and download it, or send a request for an admin to approve. Shelfmark says plainly that it does not monitor authors or series, does not watch for new releases and does not queue books that aren't available yet. Its one background job is Hardcover Sync, off by default, which turns a Hardcover shelf into requests.

LazyLibrarian works the other way round. You add authors, it lists their books, and you mark e-books or audiobooks as wanted. It then searches for them and sends what it finds to your download client. It can do the same for magazines and watch for new issues.

### Users and households

Shelfmark is built for several people. Users browse and request, admins approve, and each source can be set to download directly, need a request or be blocked. People sign in with local accounts, single sign-on (OIDC), a proxy, or Calibre-Web's user database, and admins get notifications about requests.

LazyLibrarian's site and README describe following authors and wanted books for the person who runs it, and mention no request queue for other people.

### Sources, metadata and download clients

Shelfmark searches book details in Hardcover, Open Library, Google Books and other metadata providers, then looks for releases across the sources you set up: indexers through Prowlarr or Jackett, torrent and Usenet clients, IRC and Soulseek through [slskd](../../templates/slskd/). Every source is off until you add it.

LazyLibrarian takes author and book details from Hardcover, Open Library, LibraryThing and Google Books, and from Goodreads for older API keys, since Goodreads has closed its API. It sends NZB files, torrents and magnet links to SABnzbd, NZBGet, Deluge, Transmission, uTorrent, qBittorrent, rTorrent or Synology Download Station, or drops them in a blackhole folder.

### Your library and reading apps

Shelfmark renames finished files and delivers them to a folder, usually the ingest folder of Calibre-Web-Automated or the library of Grimmory or Audiobookshelf, which handle reading. It never edits your library; Library Check only reads Calibre or Audiobookshelf to mark books you already own.

LazyLibrarian can import an existing Calibre library, saves a cover and a Calibre-compatible `metadata.opf` next to each book, can add books to Calibre with calibredb, and serves an OPDS feed for e-reader apps.

### Shelfmark and LazyLibrarian pricing and upkeep

As of December 2026, both are free and open source with no paid edition. Shelfmark uses the MIT licence; LazyLibrarian uses GPL-3.0 and takes donations. Your cost is the server. Shelfmark's standard image needs about 2 GB of memory because it bundles a Chromium browser for some sources; the Lite image leaves it out. Shelfmark is feature-stable and maintained on a best-effort basis, with fixes and security updates but no feature roadmap. LazyLibrarian is still being updated.
