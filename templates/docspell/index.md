---
tagline: Self-hosted Docspell reads, tags and files your scanned paperwork.
category: documents
alternativeTo: [docuware, evernote]
ease: easy
easeNote: Sign up to create your collective and account, then drop your first scans or PDFs into the upload box.
license: AGPL-3.0-or-later
goodFor: Households and small offices that want scanned letters, bills and emailed documents read, tagged and searchable automatically
features:
  - title: Read every page with OCR
    text: Scans and photos are read so their text is searchable, and office files, web pages and emails are turned into PDFs.
  - title: Suggestions that learn
    text: Docspell suggests the sender, tags and dates for each new document, learning from the ones you have already filed.
  - title: Find anything in seconds
    text: Search the full text of every document, or filter by tag, folder, correspondent, date or your own custom fields such as amounts.
  - title: Documents in by email
    text: Docspell can collect attachments from an email inbox, next to uploads in the browser, the Android app and the command line.
  - title: Keep track of due dates
    text: Give bills and contracts a due date, see what's due on the dashboard, and get a regular email list of what's coming up.
  - title: Share and send
    text: Send a document by email from Docspell, or share a selection with a public link.
  - title: For the whole household
    text: Several people can share one collective of documents, each with their own sign-in and optional two-factor sign-in.
switching:
  gain:
    - Free and open source, with no fee per user or per document
    - Your documents and their text stay on your own server
    - Sender, tag and date suggestions without sending files to a cloud service
    - Email import, custom fields and due dates included
  different:
    - The last release was v0.43.0 in March 2025, so updates are slow
    - Built for homes and small offices; no approval workflows, e-signatures or document versions
    - An Android upload app, but no iPhone app
    - It needs a server with about 4 GB of memory
faq:
  - q: Is Docspell free?
    a: Yes, Docspell is free and open source under the AGPL-3.0-or-later licence, with no paid edition or locked features. You pay only for your server.
  - q: Is Docspell still maintained?
    a: Partly. The latest release, v0.43.0, came out in March 2025 and none has followed since, though work on the code continues. It works well as it is, but expect new features and fixes to arrive slowly, if at all.
  - q: Is Docspell a good alternative to Paperless-ngx?
    a: "It's a solid choice if you want email import, sending documents by email, custom fields, due dates and suggestions of sender and dates. [Paperless-ngx](/templates/paperless-ngx/) is more widely used, more actively released and has more phone apps, so it is the safer pick for most people."
  - q: How do I sign in to Docspell the first time?
    a: "Open Docspell's address and sign up: you choose a collective name (the group that shares documents, such as your household), a user name and a password; Docspell suggests using the same name for both at first. There is no default login. Sign-ups stay open in this template, so anyone who finds the address can create a separate collective of their own, without seeing yours."
  - q: How do I get documents into Docspell?
    a: Upload them in the browser by dragging files onto the upload box, let Docspell collect attachments from an email inbox, or send them from the Android app or the command line tool. A scanner that can email its scans works well with the email import. This template has no watched folder for a scanner to drop files into.
  - q: What server size do I need for Docspell?
    a: A large server with about 4 GB of memory. Docspell runs two Java services, a search engine and a database, and reading scanned pages is the heaviest part.
  - q: How do I back up self-hosted Docspell?
    a: "Back up Docspell's volumes: docspell-db-data, its PostgreSQL database, which holds your documents' files as well as their details, and docspell-solr-data, the full-text search index. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, stopping the stack while it runs, and Restore puts them back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "Docspell's Welcome to Docspell dashboard with sums of amounts in CHF and EUR, a list of new documents, a Due in 10 days list, a Drop files here upload box and a summary of tags, custom fields, organisations and persons, with bookmarks such as Contracts, Manuals and Expenses in the sidebar"
    caption: "The dashboard: new documents, what's due soon and an upload box."
    credit: { text: "Docspell · AGPL-3.0-or-later", url: "https://github.com/eikek/docspell/tree/v0.43.0/website/site/content/docs/webapp" }
  - src: screenshots/edit-metadata.webp
    alt: "Editing a new document in Docspell: the Edit Metadata panel with name, a suggested date, tags, folder, custom fields and due date, notes, and the document shown as a PDF in the built-in viewer with a Confirm button"
    caption: "Filing a document: check Docspell's suggestions, then confirm."
    credit: { text: "Docspell · AGPL-3.0-or-later", url: "https://github.com/eikek/docspell/tree/v0.43.0/website/site/content/docs/webapp" }
  - src: screenshots/send-by-email.webp
    alt: "A Docspell document tagged Bar and Invoice with the Send this item via E-Mail form, choosing an email account, recipients, subject, message and whether to include attachments, next to a PDF preview"
    caption: "Sending a document by email straight from Docspell."
    credit: { text: "Docspell · AGPL-3.0-or-later", url: "https://github.com/eikek/docspell/tree/v0.43.0/website/site/content/docs/webapp" }
---

Docspell is a free, open-source, self-hosted document organizer that reads your scanned letters, bills and receipts, suggests who sent them and how to tag them, and makes every page searchable. It is a self-hosted alternative to business systems such as [DocuWare](/alternatives/docuware/) and to keeping scanned paperwork in [Evernote](/alternatives/evernote/), sized for a home or small office.

You upload documents in the browser, from the Android app or by letting Docspell collect attachments from an email inbox. It reads each page, turns office files into PDFs and suggests a sender, tags and dates that you confirm. A household could, for example, have the scanner email each bill to Docspell, give it a due date, and later find last year's insurance letter by searching a word from its text.

Docspell's latest release, v0.43.0, came out in March 2025, and new releases have been slow since; [Paperless-ngx](/templates/paperless-ngx/) is the more active choice. Docspell stands out for email import, sending documents by email, custom fields and due dates.

Cloudgate installs Docspell on a server Cloudgate provides or one you connect, with a secure web address and full-text search. This template has no watched folder for scanners, so use uploads or email instead. Plan for about 4 GB of memory.
