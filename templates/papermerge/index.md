---
tagline: A self-hosted archive that reads, files and searches your scans.
category: documents
alternativeTo: [docuware, m-files]
ease: easy
easeNote: Sign in with the admin name you chose and the password Cloudgate shows on the app's variables page, then upload your first scans.
license: Apache-2.0
goodFor: Households and small offices that like to file scanned papers in folders
features:
  - title: Make every scan searchable
    text: Papermerge reads the text on scanned pages with OCR, in English or German, and adds it to the PDF so you can search and copy it.
  - title: Find any document by its words
    text: Full-text search looks through the text, titles and tags of every document, and you can combine words or filter by tag.
  - title: File in folders, like on a desktop
    text: Drag documents into folders you arrange yourself, and open two panels side by side to move papers between them.
  - title: Sort by category and custom fields
    text: Give invoices, contracts or receipts their own category with fields such as total, supplier or date, then see each category as a sortable table.
  - title: Let documents file themselves
    text: A path template per category moves each document into the right folder, for example by supplier or year.
  - title: Edit pages and keep every version
    text: Rotate, reorder, delete, merge or split pages, and older versions of the document stay available to download.
  - title: Tag, share and control access
    text: Add coloured tags, give each person an account, and share documents or folders with a user or a group.
switching:
  gain:
    - No licence fee; Papermerge is free and open source
    - Your documents and their text stay on your own server
    - Folders, categories and custom fields you design yourself
    - Files you can download at any time, as the original or with the OCR text
  different:
    - No approval workflows, e-signatures or retention rules
    - No email or watched-folder import; you upload in the browser
    - No Windows Explorer or Office add-in, and no vendor support
    - It does not learn to tag or sort documents for you
faq:
  - q: Is Papermerge free?
    a: Yes. Papermerge DMS is free and open source under the Apache-2.0 licence, with no paid self-hosted edition and no locked features. Papermerge Cloud is a separate paid online service with its own code; self-hosting the open-source app costs only your server.
  - q: Is Papermerge a good alternative to DocuWare or M-Files?
    a: Yes, for the archive side. Papermerge reads scans with OCR, makes them searchable and files them in folders and categories with custom fields, with permissions and versions. It has no approval workflows, e-signatures, retention rules or Office integration, so it suits small offices more than companies that run processes through their DMS.
  - q: Should I choose Papermerge or Paperless-ngx?
    a: Choose Papermerge if you like to file documents in folders you arrange yourself, with a desktop-like two-panel view. Choose Paperless-ngx if you want documents to arrive from email or a watched folder and be tagged for you automatically, which Papermerge does not do.
  - q: How do I sign in to Papermerge the first time?
    a: "Open the app's web address and sign in with the admin username you chose during setup and the password Cloudgate generated, which is shown on the app's variables page ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). There is no default password. From there you can add users, groups and roles."
  - q: Can Papermerge search inside scanned PDFs?
    a: Yes. Papermerge runs OCR on a document when you choose it on upload, or later from the document, in English or German. The text is added to the PDF and indexed, so full-text search finds the document by any word on its pages.
  - q: Is Papermerge still maintained?
    a: Yes. A community team of maintainers looks after the open-source Papermerge DMS, while its original author works on the separate Papermerge Cloud. Version 3.5.3, from August 2025, is the latest stable release, and version 3.6 is in testing.
  - q: How do I back up self-hosted Papermerge?
    a: "Back up the media volume (papermerge-media), which holds your uploaded files and their OCR versions, the PostgreSQL volume (papermerge-db-data) with folders, tags, categories and users, and the search index volume (papermerge-solr-data), and keep a copy of the SECRET_KEY, POSTGRES_PASSWORD and ADMIN_PASSWORD variables. The Redis volume holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/document-viewer.webp
    alt: "Papermerge showing a scanned invoice from Greenleaf Farms Supply in the viewer, filed under My Home / Invoices, with a details panel listing version 2, the tags paid, 2026 and supplier, the category Invoice and custom fields for total, supplier and invoice date"
    caption: "A scanned invoice after OCR, with its tags, category and custom fields beside it."
  - src: screenshots/documents-by-category.webp
    alt: "Papermerge's By Category view with Invoice selected, showing a table of three invoices with sortable columns for title, invoice date, supplier and total"
    caption: "Every document of one category as a table, sorted by its own fields."
  - src: screenshots/search-results.webp
    alt: "Papermerge full-text search results for the word Willow, listing seven documents with their folder paths, such as Home / Contracts and Home / Invoices, and coloured tags such as paid and important"
    caption: "Full-text search finds documents by any word inside their scanned pages."
  - src: screenshots/dual-panel.webp
    alt: "Papermerge's dual-panel view: a folder grid with documents tagged paid on the left, and a scanned shop receipt open on the right with its OCR language, tag, document type and custom fields such as total and shop"
    caption: "Two panels side by side, for browsing folders while a document is open."
    credit:
      text: "Papermerge README · Apache-2.0"
      url: https://github.com/papermerge/papermerge-core/blob/main/artwork/papermerge3-3.png
---

Papermerge DMS is a free, open-source document management system that turns scanned paperwork into a searchable archive on your own server, an alternative to paid systems such as DocuWare and M-Files. You upload PDFs and scans, Papermerge reads their text with OCR, and you file them in folders in a web app that feels like a file browser on your computer.

Each document can have coloured tags, a category such as Invoice or Contract, and fields of your own, such as total, supplier or date. Full-text search then finds a paper by any word on its pages. A small café, for example, could scan every supplier invoice, file it under Invoices, and later list all invoices from one supplier, sorted by date and total.

Papermerge works in any web browser. Several people can use it, each with their own account, and you can share folders with a person or a group. It does not import from email or a watched folder, and it has no approval workflows.

Cloudgate installs Papermerge on a server Cloudgate provides or one you connect, together with its database, its OCR and its search, and gives it a secure web address. You sign in with the admin account Cloudgate creates for you.
