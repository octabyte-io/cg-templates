---
tagline: Self-hosted Typesense adds fast, typo-tolerant search to your site.
category: developer-tools
alternativeTo: [algolia]
ease: some-setup
easeNote: There is no web screen; a developer uses the admin API key Cloudgate creates to load your data and build the search box.
license: GPL-3.0-only
goodFor: Developers adding fast, typo-tolerant search to a website, online store or app, with an Algolia-style API on their own server
features:
  - title: Forgive typing mistakes
    text: Searches find the right results even when a word is misspelled, with no setup.
  - title: Show results as people type
    text: Results come back in milliseconds, fast enough to update with every keystroke.
  - title: Filter, sort and facet
    text: Narrow results by category, price or any field, show counts per filter, and choose the sort order at search time.
  - title: Search by meaning
    text: Vector, semantic and hybrid search find results by meaning as well as by matching words, with built-in or external AI models.
  - title: Search near a place
    text: Find records within a radius or an area on the map.
  - title: Tune the results
    text: Add synonyms, pin or boost chosen records for a search, and adjust the ranking.
  - title: Keep keys safe
    text: Create search-only and scoped API keys for browsers and for each customer, and keep the admin key private.
switching:
  gain:
    - No fee per record or per search; you pay for your server
    - Every feature is in the open-source server, with no paid edition
    - Your data and your visitors' searches stay on your own server
    - Works with Algolia's InstantSearch widgets through an adapter
  different:
    - No dashboard or admin screen; everything happens through the API
    - The whole search index lives in memory, so the server needs RAM to match your data
    - No personalisation or A/B tests like Algolia's
    - Data is re-indexed from your own source; there is no one-click import from Algolia
faq:
  - q: Is Typesense free?
    a: Yes, Typesense is free and open source under the GPL-3.0 licence, and every feature is in the open-source server. You pay only for your server. Typesense Cloud, the makers' managed hosting, is the paid option.
  - q: Is Typesense a good alternative to Algolia?
    a: Yes, for instant, typo-tolerant search on a website or app. Typesense has filters, facets, synonyms, pinned results and works with Algolia's InstantSearch widgets through an adapter, with no fee per record or search. Algolia adds a hosted dashboard, personalisation, A/B tests and a global network.
  - q: How do I use Typesense the first time?
    a: "Typesense has no sign-in page or admin account, because it is an API without a web screen. Copy the admin API key Cloudgate created from the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) and send it with each request to create collections and add records. Then create a search-only key for your website, and never put the admin key in a web page."
  - q: Does self-hosted Typesense have a dashboard?
    a: No, the self-hosted server has no admin screen; opening its address in a browser shows only a short error message. You manage it through the API or the official client libraries. Community-made dashboards exist that connect with your API key, but they are separate projects.
  - q: How do I move from Algolia to Typesense?
    a: Export your records from Algolia as JSON and import them into a Typesense collection, then point your search box at Typesense. If your site uses Algolia's InstantSearch widgets, the Typesense InstantSearch adapter lets you keep them with small code changes.
  - q: What server size do I need for Typesense?
    a: A small server with 1 GB of memory is enough to start, because a fresh Typesense uses about 30 MB. Typesense keeps the whole index in memory, so plan memory larger than the data you search; Typesense says one million Hacker News titles took about 165 MB in its own test.
  - q: How do I back up self-hosted Typesense?
    a: "Back up Typesense's one data volume (typesense-data), which holds your collections, records and API keys, and keep a copy of the TYPESENSE_API_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots: []
---

Self-hosted Typesense is an open-source search engine that adds instant, typo-tolerant search to a website, online store or app, an alternative to Algolia and to running Elasticsearch for site search. You send it your records, such as products, articles or places, and it returns matching results as people type, usually in under 50 milliseconds.

Typesense handles typing mistakes on its own and supports filters, facets, sorting, synonyms and pinned results, as well as search by meaning and search near a place. An online furniture shop, for example, could let customers type "sofa bed grey" or even "sofa bde" and see matching products at once, narrowed by price, colour and stock, without paying per search.

There is no web interface: a developer loads data and builds the search box with Typesense's client libraries for JavaScript, Python, PHP, Ruby and other languages, or with Algolia's InstantSearch widgets through the Typesense adapter. Plugins exist for Laravel, WordPress and WooCommerce. Because the whole index sits in memory, the server needs more memory as your data grows.

Cloudgate installs Typesense on a server Cloudgate provides or one you connect, gives it a secure web address that a website can call directly, and creates the admin API key that keeps it private.
