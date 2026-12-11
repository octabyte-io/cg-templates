---
tagline: A self-hosted repository for your papers, theses and research data.
category: research
alternativeTo: [digital-commons, figshare]
ease: some-setup
easeNote: Sign in with your admin email and the password Cloudgate generates, accept the user agreement, then create your first community and collection.
license: BSD-3-Clause
goodFor: Colleges, universities, libraries and research institutes running an open access repository
features:
  - title: Organise by communities and collections
    text: Mirror your institution with communities for schools or departments and collections for theses, articles, datasets or reports.
  - title: Take deposits through a form
    text: Authors fill in the title, authors, date and abstract, attach their files, and can save a draft for later before they deposit.
  - title: Review before anything goes live
    text: Send new deposits through review steps, so staff check the details and files before an item is published.
  - title: Search the full text
    text: Visitors search titles, abstracts and the text inside files, then narrow results by author, subject, date or access type.
  - title: Control who sees each file
    text: Give groups access to whole collections or single files, and put files under an embargo until a date you choose.
  - title: Get found by search engines and harvesters
    text: Item pages are built for Google Scholar, and an OAI-PMH feed lets open access aggregators collect your records.
  - title: Give every item a permanent address
    text: Each item, collection and community keeps a stable web address that stays the same when you reorganise.
  - title: Import, export and see usage
    text: Load many items at once, edit records in bulk from a spreadsheet, and see views and downloads in the statistics pages.
switching:
  gain:
    - No subscription; DSpace is open source under the BSD-3-Clause licence and you pay only for your server
    - Your files and records stay on a server you control, in standard Dublin Core metadata
    - The same software many university repositories already run, with a large community behind it
    - Full control over collections, workflows, access rules and the look of your home page
  different:
    - You run and update the repository yourself instead of a vendor that hosts it and gives support
    - Moving from Digital Commons or Figshare means exporting your records and loading them with batch import; there is no one-click importer
    - DOIs, handle.net registration, email and country-level statistics need extra setup that this install leaves out
    - It needs a large server, and its own Docker images are meant for trying it out rather than a supported production setup
faq:
  - q: Is DSpace free?
    a: Yes, DSpace is free, open-source software under the BSD-3-Clause licence, with no paid edition, so you pay only for your server. Some companies sell DSpace hosting and support if you want someone else to run it.
  - q: Is DSpace a good alternative to Digital Commons?
    a: Yes, for an institution that wants to own its repository. DSpace covers deposits, review, collections, full-text search, embargoes, OAI-PMH and Google Scholar-ready pages, which is the core of what Digital Commons does, with no subscription. Digital Commons includes hosting and vendor support; with DSpace, your team runs the server and the updates.
  - q: Can I move my repository from Digital Commons or Figshare to DSpace?
    a: Partly. There is no one-click importer, but libraries have moved from Digital Commons to DSpace by exporting their records and files and loading them with DSpace's batch import, and records can be edited in bulk from a spreadsheet afterwards. Plan for mapping your metadata fields, and redirect your old links.
  - q: How do I sign in to DSpace the first time?
    a: "You sign in to DSpace with the admin email you gave at setup and the password Cloudgate generated, using Log In at the top of your DSpace web address. The password is shown with the app's sign-in details and in ADMIN_PASSWORD on the stack's Variables tab ([where to find it](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). DSpace then asks you to accept its user agreement. Email is not set up, so password resets and sign-up emails won't send until you add a mail server."
  - q: Will Google Scholar find the papers in my DSpace repository?
    a: Yes, DSpace item pages carry the details Google Scholar looks for, and its OAI-PMH feed lets open access aggregators collect your records. Your repository needs a public web address and your own domain, and indexing is up to Google and each aggregator.
  - q: What server size do I need for DSpace?
    a: A large server with 4 GB of memory, which is what Cloudgate asks for. DSpace runs a search engine and a database next to the app, together using about 1.5 GB when idle, and 8 GB gives more room for a busy repository. Plan the disk for your uploaded files.
  - q: How do I back up self-hosted DSpace?
    a: "Back up DSpace's three volumes: dspace-assetstore holds the uploaded files, dspace-db-data the PostgreSQL database with your records, users and settings, and dspace-solr-data the search index and statistics. Keep a copy of the DB_PASSWORD, ADMIN_EMAIL and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/community.webp
    alt: "A DSpace community page for the School of Environmental Science of a made-up Northfield College, with Browse tabs for Search, Subcommunities and Collections, By Issue Date, By Author, By Title and By Subject, author filters on the left, and search results with PDF thumbnails such as Upland stream nitrate readings 2022-2025 (dataset), Tree canopy cover and summer street temperatures, and Flood risk perception among riverside small businesses"
    caption: "A community page, where visitors browse and search its collections."
  - src: screenshots/item.webp
    alt: "A DSpace item page for the thesis Nitrate levels in upland streams after hedgerow restoration, showing a PDF thumbnail and its file, the date 2025-06-12, the author Okafor, Amara, the publisher Northfield College, an abstract, keywords for water quality, hedgerows and nitrate, the item's permanent address and its collection, Theses and Dissertations"
    caption: "An item page with its files, abstract, keywords and permanent address."
  - src: screenshots/submission.webp
    alt: "The DSpace submission form for the Theses and Dissertations collection, with a drop zone for files, the Describe section filled in with the author Mensah, Kwame, the title Hedgerow planting and farmland bird numbers on the Northfield estate and the year 2026, fields for publisher and citation, and Discard, Save, Save for later and Deposit buttons"
    caption: "Depositing a new thesis through the submission form."
---

Self-hosted DSpace is free, open-source institutional repository software and an alternative to paid
services such as Digital Commons and Figshare for Institutions. It gives a college, university, library
or research institute its own website to publish, preserve and share papers, theses, datasets and reports.

You organise the repository into communities, such as schools or departments, and collections inside
them. Authors deposit work through a form, staff review it, and each item gets a page with its files,
abstract, Dublin Core metadata and a permanent web address. Visitors search titles, abstracts and the
full text, and you decide who can see each file, with embargoes until a set date. A college library,
for example, could collect every master's thesis, the accepted manuscripts of its staff's articles and
the datasets behind them, then make them open to anyone once each embargo ends.

DSpace works in any web browser. Its pages are built for Google Scholar, and its OAI-PMH feed lets open
access aggregators collect your records. Many items can be imported at once and edited in bulk from a
spreadsheet.

Cloudgate installs DSpace with its database and search engine on a large server, gives it a secure web
address, and creates your administrator account from the email you choose.
