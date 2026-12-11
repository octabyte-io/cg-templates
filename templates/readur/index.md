---
tagline: Self-hosted OCR that makes every scan, PDF and photo searchable.
category: documents
alternativeTo: [docuware, evernote]
ease: easy
easeNote: Sign in as admin with the password Cloudgate shows, change it, then upload files or connect a folder to sync.
license: MIT
goodFor: Households and small offices that want scans and files from several places searchable in one archive
features:
  - title: Search inside every document
    text: Readur reads the text in scanned PDFs, photos of receipts and Office files, so any word inside them finds the document.
  - title: Find it even with typos
    text: Search by keyword, exact phrase or a fuzzy match that still finds "receipt" when the scan reads "rec3ipt", then filter by date, type or label.
  - title: Read many languages
    text: Text recognition covers over 100 languages, and one document can mix several.
  - title: Pull in files from where they live
    text: Sync folders from Nextcloud, ownCloud and other WebDAV servers or an S3 bucket on a schedule, or drop files into a watch folder.
  - title: Organise with labels
    text: Give each document several coloured labels, such as Finance and Receipts, and change many documents at once.
  - title: Share a document safely
    text: Send a link to someone without an account, with an optional password, expiry date and limit on how many times it opens.
  - title: Work on documents together
    text: Each person has their own account, can leave comments and replies on a document, and can sign in with your company's single sign-on.
switching:
  gain:
    - No licence fee and no paid edition; every feature is free and open source under the MIT licence
    - Your documents and the text read from them stay on your own server
    - Documents already in Nextcloud, WebDAV or S3 storage can be synced in instead of uploaded again
    - Share links with a password, expiry date and view limit, and comments on each document
  different:
    - It does not scan; you need a scanner or a phone scanning app
    - No approval workflows, e-signatures, retention rules or vendor support like DocuWare
    - Not a note-taking app, so it replaces Evernote only for scanned paperwork
    - No importer from other tools, no email import and no tagging that learns from you
faq:
  - q: Is Readur free?
    a: Yes. Readur is free, open-source software under the MIT licence, and there is no paid edition or feature behind a paywall. You pay only for the server it runs on.
  - q: Is Readur a good alternative to DocuWare or Evernote?
    a: Yes, for a searchable paper archive. Readur reads, labels and searches scans, PDFs and photos, and lets a team share and comment on them. It has no approval workflows, e-signatures or vendor support like DocuWare, and it is not a note-taking app like Evernote.
  - q: Should I choose Readur or Paperless-ngx?
    a: Choose Readur if your files already sit in Nextcloud, a WebDAV server or S3 storage and you want them synced in, or if you want share links with view limits and comments on documents. Choose Paperless-ngx if you want documents fetched from a mailbox and tagging that learns from you.
  - q: Can I move my documents from DocuWare to Readur?
    a: Yes, as files. Readur has no DocuWare importer, so export your documents from DocuWare, then upload them in the browser, drop them into the watch folder or sync them from a Nextcloud, WebDAV or S3 folder. Index fields don't come across; create labels for the ones you rely on and label documents in bulk.
  - q: How do I sign in to Readur the first time?
    a: Sign in with the username admin and the password Cloudgate shows after setup, then change that password. The admin adds other people under Settings, Users, as admins or regular users. Readur sends no email, so password-reset emails won't arrive.
  - q: Can Readur read documents that aren't in English?
    a: Yes. Readur's text recognition covers over 100 languages. Cloudgate asks for your documents' main language during setup, and you can name several, such as German and English, for mixed documents.
  - q: What server size does Readur need?
    a: Readur needs at least 2 CPU cores and 2 GB of memory, and recommends 4 cores and 4 GB or more, so Cloudgate asks for a medium server. Reading text is the heavy part, so a big first batch takes a while on a small server.
  - q: How do I back up self-hosted Readur?
    a: "Back up Readur's three volumes together: readur-uploads holds your original files, readur-db-data holds the database with the text read from them, your labels, users and comments, and readur-watch holds the watch folder. Keep a copy of the DB_PASSWORD, JWT_SECRET and ADMIN_PASSWORD variables too. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Readur home screen greeting the admin: a processing bar with 5 documents done today and 1 failed, a Needs attention card for a document whose text could not be read, a Sources list with a scanner inbox folder, uploads and a watch folder, and a Just arrived grid of scanned letters, a whiteboard photo and a coffee shop receipt with labels such as To Review, Personal and Work, beside a sidebar with Library, Advanced search, Sources, Settings and collections like Finance and Receipts"
    caption: "The home screen: what just arrived, what is still being read, and where documents come from."
    credit:
      text: "Readur · MIT"
      url: https://github.com/readur/readur/blob/v3.1.5/docs/images/readur_dashboard.png
  - src: screenshots/search.webp
    alt: "Readur's Advanced search for the word invoice: 4 documents match, a bar chart of matches per month from July to September 2026, and results grouped by month, such as a design studio invoice and a cloud hosting invoice, each with a snippet of its text with invoice highlighted and Finance and Work labels, under filters for type, collection, source, date and status"
    caption: "Search finds words inside your documents and shows where they appear."
    credit:
      text: "Readur · MIT"
      url: https://github.com/readur/readur/blob/v3.1.5/docs/images/readur_search.png
  - src: screenshots/document-text.webp
    alt: "A photo of a grocery receipt open in Readur, marked Indexed with 88% OCR confidence and the Receipts label, with the photo at the top and the Text tab below listing the shop name, address, date and items read from it, beside tabs for Details, Comments and Share links and Download and Share buttons"
    caption: "Each document shows the text Readur read from it, which is what search uses."
    credit:
      text: "Readur · MIT"
      url: https://github.com/readur/readur/blob/v3.1.5/docs/images/gallery/image_2.png
  - src: screenshots/phone.webp
    alt: "Three Readur screens on a phone: the home screen with the processing bar and sources, the library of 32 documents with a search box and filters, and a restaurant receipt with the text read from it"
    caption: "Readur works in a phone's browser too."
    credit:
      text: "Readur · MIT"
      url: https://github.com/readur/readur/blob/v3.1.5/docs/images/gallery/image_7.png
---

Readur is a free, open-source, self-hosted document archive that reads the text in your scans, PDFs, photos and Office files, so you can find any document by a word inside it, much as a paid system like DocuWare does. Self-hosted Readur keeps your paperwork and the text read from it on your own server.

Documents reach Readur in several ways: drag files into the browser, drop them into a watch folder, or let Readur sync folders from Nextcloud, ownCloud or another WebDAV server, or from S3 storage, on a schedule. Readur reads each one in the background, in over 100 languages, and search forgives the small mistakes text recognition makes. A small accounting office, for example, could point Readur at the shared folder where its scanner saves files, label each client's papers, and find a 2024 utility bill by typing the supplier's name.

Each person gets an account, can comment on documents, and can send a share link with a password, expiry date and view limit to someone outside. Readur works in any web browser, including a phone's; it has no phone app.

Cloudgate installs Readur on a server Cloudgate provides or one you connect, together with its database, and gives it a secure web address. Sign in as admin with the password Cloudgate shows, then change it.
