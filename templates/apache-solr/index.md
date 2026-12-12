---
tagline: Self-hosted Apache Solr adds full-text search to your site or shop.
category: developer-tools
alternativeTo: [algolia, elastic-cloud]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate made, create a collection, then a developer loads your data and connects your search box.
license: Apache-2.0
goodFor: Developers building full-text and filtered search into a website, online shop, catalogue or intranet, with an admin screen, on their own server
features:
  - title: Search all your text
    text: Find records by words, phrases or wildcards, ranked by relevance, with the matching words highlighted.
  - title: Filter with counts
    text: Faceted search shows how many results fall in each category, price range or date, so people can narrow them down.
  - title: Help people type
    text: Autocomplete suggests searches as people type, and spelling suggestions catch misspelled words.
  - title: Search by meaning
    text: Vector search finds results by meaning, and hybrid search mixes it with keyword results.
  - title: Search near a place
    text: Filter and sort results by distance from a point or by an area on the map.
  - title: Search in many languages
    text: Text analysis for English, German, French, Chinese, Japanese and many more, with synonyms and stop words.
  - title: Manage it in the browser
    text: The built-in admin screens create collections, edit fields, run test searches and manage users and roles.
switching:
  gain:
    - No fee per search or per record; you pay only for your server
    - Every feature is in the free, open-source release, with no paid edition
    - Your data and your visitors' searches stay on your own server
    - A web admin screen for collections, fields, test searches and users
  different:
    - A developer designs the fields, loads the data and builds the search box
    - Typing mistakes need setting up; there is no automatic typo tolerance like Algolia's
    - Reading PDFs and Word files needs a separate Apache Tika Server, which this template does not include
    - Data is re-indexed from your own source; there is no import from Algolia or Elasticsearch
faq:
  - q: Is Apache Solr free?
    a: Yes, Apache Solr is free and open source under the Apache 2.0 licence, and there is no paid edition, so every feature is included. You pay only for the server it runs on.
  - q: Is Apache Solr a good alternative to Algolia?
    a: Yes, if a developer can set it up and you want no fee per search or record. Solr has full-text search, facets, autocomplete, spelling suggestions and vector search, plus an admin screen. Algolia is easier to start with and adds automatic typo tolerance, ready-made search widgets, A/B tests and personalisation.
  - q: How is Solr different from Elasticsearch?
    a: Solr and Elasticsearch are both search servers built on the Apache Lucene library, with full-text, faceted and vector search. Solr is an Apache Software Foundation project under the Apache 2.0 licence with no paid tier and its own admin screens, while Elastic sells hosted Elasticsearch and paid subscription features.
  - q: How do I sign in to Solr the first time?
    a: "Sign in to Solr with the username admin and the password Cloudgate generated, which is the SOLR_ADMIN_PASSWORD value on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Solr has no sign-in of its own, so Cloudgate turns it on at the first start. Apps that search Solr send the same username and password, or a user you add on Solr's Security screen."
  - q: Can Solr search inside PDFs and Word documents?
    a: No, not with this template alone. Since Solr 10, reading text from PDF and Office files needs a separate Apache Tika Server, which this template does not include. Text and records sent as JSON, XML or CSV work straight away.
  - q: What server size do I need for Solr?
    a: Start with 2 GB of memory, which is the size Cloudgate gives this template, with 1 GB for Solr itself. Solr's own guide says production servers with large indexes often use 8 to 16 GB, so move to a bigger server as your data grows.
  - q: How do I back up self-hosted Solr?
    a: "Back up Solr's one data volume (solr-data), which holds your collections, their settings and Solr's users, and keep a copy of the SOLR_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/query.webp
    alt: "The Solr admin Query screen for a bookshop collection: a search for bread returns three cookery books with their authors and prices, and counts of matching books by genre"
    caption: "The Query screen: run a test search and see the results and filter counts."
  - src: screenshots/dashboard.webp
    alt: "The Solr admin dashboard showing Solr 10.1.0 and Lucene 10.4.0, memory use bars and a security panel with basic authentication on and the admin user signed in"
    caption: "The dashboard: version, memory and who is signed in."
  - src: screenshots/schema.webp
    alt: "The Solr Schema screen for a bookshop collection showing the description field, its text type and its indexed and stored flags, with buttons to add fields"
    caption: "The Schema screen: see and add the fields Solr searches."
  - src: screenshots/collections.webp
    alt: "The Solr Collections screen with a bookshop collection selected and buttons to add, delete and reload collections"
    caption: "Collections: each one is a separate search index."
---

Self-hosted Apache Solr is a free, open-source search server that adds fast full-text search to a website, online shop or catalogue, an alternative to paying Algolia or Elastic Cloud for hosted search. You send it your records, such as products, articles or documents, and your site asks it for results ranked by relevance, with highlighted matches and filters that show how many results each one has.

Solr has autocomplete, spelling suggestions, search by meaning, search near a place and text analysis for many languages, and its admin screens let you create collections, edit fields and run test searches in the browser. An independent bookshop, for example, could let customers search 20,000 titles for "sourdough" and narrow the results by genre, format and price, without a fee per search.

A developer loads your data over Solr's web API, as JSON, XML or CSV, and builds the search box with Solr's Java client or any language that can call a web address. Drupal sites can use the Search API Solr module. Solr is a Java server, so give it at least 2 GB of memory.

Cloudgate installs Solr on a server Cloudgate provides or one you connect, gives it a secure web address, and turns on a sign-in with an admin account and a generated password, which Solr leaves off by default.
