---
tagline: Self-hosted file search that finds words inside your documents.
category: documents
alternativeTo: [dtsearch, copernic-desktop-search]
ease: some-setup
easeNote: Upload or add your files, then in sist2-admin create a scan job, run it and start the search page.
license: GPL-3.0-only
goodFor: Offices and home labs that want to search the text inside every file on a shared drive from a browser
features:
  - title: Search inside your files
    text: sist2 reads the text in PDFs, Word, Excel and PowerPoint files, e-books, web pages and plain text, so you find a file by what it says, not only its name.
  - title: Read scanned pages and photos
    text: Optional OCR turns scanned PDFs and pictures of documents into searchable text, in English, French, German, Spanish, Polish, Russian, Hindi, Japanese and Chinese.
  - title: Look inside archives
    text: Files in zip, rar, 7z and tar archives are searched as if they were ordinary folders, even archives inside archives.
  - title: See photos, music and video too
    text: Images, RAW photos, audio and video get thumbnails and their details, such as camera, date, place and song tags.
  - title: Narrow results quickly
    text: Filter by folder, file type, size, date and tag, switch between a list and a grid of thumbnails, and turn on fuzzy search for misspellings.
  - title: Keep the index up to date
    text: Scheduled scans pick up only new and changed files, so a large drive stays searchable without starting over.
  - title: Tag and sort what you find
    text: Add tags to files from the search page, or let a script tag them automatically.
  - title: See what fills your disk
    text: A stats page draws a map of which folders take the most space and charts files by type, size and date.
switching:
  gain:
    - No licence fee and no price per user or per computer
    - Search from any browser, phone included, instead of one desktop
    - Your files and search index stay on your own server
    - Scanned PDFs, photos and archives are searched too
  different:
    - sist2's own README says it is in early development, so expect rough edges
    - No user accounts; everyone with the shared password sees every indexed file
    - New files show up after the next scan, not the moment they are saved
    - It searches files only, not email, and needs a larger server than most apps
faq:
  - q: Is sist2 free?
    a: Yes, sist2 is free and open source under the GPL 3.0 licence, with no paid edition and no price per user. You pay only for your server.
  - q: Is sist2 a good alternative to dtSearch?
    a: Yes, if you want a free way to search the text inside the files on one server from any browser. dtSearch is a mature paid product with desktop apps and developer tools; sist2 is younger, says it is in early development, and has no user accounts, but it adds OCR for scanned pages, thumbnails and archive search at no cost.
  - q: How do I sign in to sist2 the first time?
    a: Open the sist2-admin address and sign in as admin with the password Cloudgate shows after install; sist2 has no accounts of its own, so this password prompt protects both the admin and the search page. Upload files on the third address (FileBrowser, user admin, its own password), then in sist2-admin create a job for the uploaded folder, run it, add it to the default frontend and start that frontend to open the search page.
  - q: Can sist2 search scanned PDFs and photos of documents?
    a: Yes, sist2 can read the text in scanned PDFs, e-books and images with OCR. It is off until you turn it on in a scan job and pick the languages; English, French, German, Spanish, Polish, Russian, Hindi, Japanese and Simplified Chinese come ready to use.
  - q: What server size do I need for sist2?
    a: sist2 needs a large server, with 4 GB of memory, because the search engine it runs on is given 2 GB on its own. Add more disk as your files and index grow; the thumbnails take space too.
  - q: How do I back up self-hosted sist2?
    a: "Back up sist2's admin data volume (sist2-admin-data), which holds your scan jobs, schedules and scanned indexes, the search engine volume (sist2-es-data), the files volume you upload into (sist2-files) and FileBrowser's settings (filebrowser-data), and keep a copy of ADMIN_PASSWORD and FILEBROWSER_ADMIN_PASSWORD. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together ([how backups work](/guides/backup-and-restore/), [Cloudgate user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
screenshots:
  - src: screenshots/search-results-list.webp
    alt: "The sist2 search page for the word lightning, showing 173 hits in a list: each e-book or PDF result has its cover thumbnail, file name, a passage with lightning highlighted in yellow, its folder, size, page count and author, under filters for file size, date range, folder path, media types and tags"
    caption: "Search results with the matching words highlighted inside each document."
    credit: { text: "sist2 · GPL-3.0", url: https://github.com/sist2app/sist2/blob/v4.2.3/docs/sist2.gif }
  - src: screenshots/search-results-grid.webp
    alt: "sist2 search results for file system in grid view: 432 hits shown as book cover thumbnails, each with a text excerpt above it where the words file and system are highlighted, and the file name and size below"
    caption: "The grid view shows a thumbnail of every result."
    credit: { text: "sist2 · GPL-3.0", url: https://github.com/sist2app/sist2/blob/v4.2.3/docs/sist2.gif }
  - src: screenshots/stats-treemap.webp
    alt: "The sist2 stats page: a treemap of folders sized by the disk space they use, such as Downloads at 9.4 GB and .cache at 3.6 GB, above bar charts of size and file count by file type"
    caption: "The stats page shows which folders and file types fill your disk."
    credit: { text: "sist2 · GPL-3.0", url: https://github.com/sist2app/sist2/blob/v4.2.3/docs/stats.png }
---

sist2 is a free, open-source, self-hosted file search engine, an alternative to paid document search tools such as dtSearch and Copernic Desktop Search. It scans the files on your server, reads the text inside documents, e-books and scanned pages, and gives you a search page that works in any browser.

You point a scan job at a folder and sist2 indexes everything in it: PDFs, Word and Excel files, e-books, photos, music, video and the contents of zip archives. Results show the passage that matched, a thumbnail and the file's details, and you can filter by folder, type, size, date and tag. Scheduled scans add new and changed files. An accounting office, for example, could upload ten years of scanned invoices and letters and find every mention of a client's name with one search, instead of opening folders one by one.

sist2 has no user accounts and its makers call it early development, so it suits a small team that shares one archive. Cloudgate installs sist2 and its search engine on a server Cloudgate provides or one you connect, with secure web addresses, a password prompt in front of it and a file manager for uploading your files.
