---
tagline: A self-hosted search engine that forgives typos, run from code.
category: developer-tools
alternativeTo: [algolia, meilisearch-cloud]
ease: some-setup
easeNote: There is no web screen; a developer uses the master key Cloudgate creates to load your data and connect your search box.
license: MIT
goodFor: Developers adding search to a website, shop or app who manage it from code and don't need a dashboard
title: "Self-hosted Meilisearch: open-source search API"
features:
  - title: Forgive typing mistakes
    text: Searches find the right records even when a word is misspelled, with no setup.
  - title: Show results as people type
    text: Results can update with each letter, so visitors don't have to finish the word first.
  - title: Filter and sort
    text: Let visitors narrow results by category, price or any other field you choose, and sort them their way.
  - title: Tune the results
    text: Add synonyms, ignore common words and change the ranking rules to suit your data.
  - title: Search near a place
    text: Filter and sort records by location, such as the shops closest to a customer.
  - title: Search by meaning
    text: Connect an AI embedding model to find results by meaning as well as by matching words.
  - title: Limit who sees what
    text: Create keys that allow only certain actions and indexes, and give each customer access to only their own records.
switching:
  gain:
    - No fee per search or per record; you pay only for your server
    - Your records and your visitors' searches stay on your own server
    - The same search engine and API as Meilisearch Cloud
    - Works with Algolia's InstantSearch widgets through a plugin, for the widgets it supports
  different:
    - No dashboard, search analytics or A/B tests; everything happens through the API
    - You run, update and back up the server yourself
    - It runs on one server, with no automatic failover
    - Moving from Algolia means exporting your records and loading them again
faq:
  - q: Is Meilisearch free?
    a: Yes, Meilisearch Community Edition, which Cloudgate installs, is free and open source under the MIT licence, including for commercial use. You pay only for your server. Splitting data across several servers, snapshots sent straight to S3 and search rule previews belong to the paid Enterprise Edition, which is not installed.
  - q: Does self-hosted Meilisearch have a dashboard?
    a: No, this template installs only the search engine and its API, so opening its address shows a short status message. If you want to see and edit your search data in a browser, install [Meilisearch-UI](/templates/meilisearch-ui/) instead, which comes with its own Meilisearch.
  - q: How do I connect to Meilisearch the first time?
    a: Meilisearch has no account to create. Copy the master key Cloudgate shows on the app's Sign in card and use it to list the ready-made keys, which include a search key for your website and an admin key for loading data. Never put the master key or the admin key in a web page.
  - q: What is the difference between Meilisearch and Typesense?
    a: Both are open-source search engines with typo tolerance and no dashboard of their own on your server. The main difference is memory. [Typesense](/templates/typesense/) keeps its whole index in memory, while Meilisearch keeps it on disk and uses memory to speed searches up.
  - q: How do I move from Algolia to Meilisearch?
    a: A developer exports your records from Algolia with a script, loads them into Meilisearch and sets up the matching search settings. There is no one-click import, and some Algolia settings have no equivalent in Meilisearch.
  - q: How much memory and disk does Meilisearch need?
    a: Meilisearch needs at least 256 MB of memory, and Cloudgate sets this one up with 1 GB. Its makers advise planning disk space of at least ten times the size of your raw data. Searches are fastest when the index fits in memory, so choose a bigger server as your data grows.
  - q: "Do I need a developer to use Meilisearch?"
    a: "Yes, to put it to work. Cloudgate installs Meilisearch and gives it a secure web address without any technical work, but there is no screen to click through, so a developer loads your data and builds the search box."
  - q: How do I back up Meilisearch and its search data?
    a: "Back up the meilisearch-data volume, which holds your indexes, records, settings and API keys, and keep a copy of the MEILI_MASTER_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)). Take one before every upgrade."
screenshots: []
---

Self-hosted Meilisearch is an open-source search engine that adds typo-tolerant search to a website, shop or app, an alternative to Algolia with no fee per search. You send it your records, such as products or articles, and it returns ranked results as people type.

A bakery could load its cakes, breads and recipes, so a customer who types "choclate" still finds the chocolate cake, then narrows the list to what is nut-free or under a certain price. You can add synonyms, change the ranking and sort by any field you choose.

This template is the search engine only. There is no screen to click through: a developer loads the data, keeps it up to date and builds the search box, using Meilisearch's libraries for languages such as JavaScript, Python, PHP, Ruby and Go. If you would rather manage your search data in a browser, choose [Meilisearch-UI](/templates/meilisearch-ui/), which installs Meilisearch together with a dashboard.

Cloudgate installs Meilisearch on a server Cloudgate provides or one you connect, gives it a secure web address and creates the master key that protects it. Meilisearch's anonymous usage reporting is turned off.
