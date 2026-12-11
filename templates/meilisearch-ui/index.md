---
tagline: A self-hosted Meilisearch search engine with an admin dashboard.
category: developer-tools
alternativeTo: [algolia, meilisearch-cloud]
ease: some-setup
easeNote: Open the dashboard, add your Meilisearch address with the master key Cloudgate shows, then upload your data and connect your site's search box.
license: Apache-2.0
goodFor: Developers who run Meilisearch site search and want a dashboard for it
features:
  - title: See your search data
    text: Browse and search every index as a table, a grid or raw data, with filters, sorting and relevance scores.
  - title: Create and fill indexes
    text: Create an index in a few clicks and add records by uploading a JSON file.
  - title: Fix a record in place
    text: Update or delete a single document straight from the search results.
  - title: Tune how search works
    text: Change which fields are searchable, filterable and sortable, the ranking rules, synonyms and stop words.
  - title: Watch every task
    text: Follow imports and settings changes in a task list, see what failed and cancel what is still waiting.
  - title: Manage access keys
    text: Create API keys with only the rights and indexes each website or app needs.
  - title: Look after several servers
    text: Add more than one Meilisearch and switch between them from the same dashboard.
switching:
  gain:
    - No fee per search or per record; you pay only for your server
    - Your products, articles and search data stay on your own server
    - A dashboard to look at and fix your search data, which a bare search engine lacks
  different:
    - You run, update and back up the search server yourself
    - The dashboard has no search analytics or team accounts
    - The dashboard is made for a computer screen, not a phone
    - Moving from Algolia means exporting your records and loading them again
faq:
  - q: Is Meilisearch-UI free?
    a: Yes. Meilisearch-UI is free and open source under the Apache 2.0 licence, and the Meilisearch search engine Cloudgate installs with it is the free, open-source Community Edition under the MIT licence. You pay only for the server.
  - q: Is Meilisearch a good alternative to Algolia?
    a: Yes, for site and app search you host yourself. Meilisearch handles typos, filters and sorting, and with Meilisearch-UI you get a dashboard to manage indexes, documents and settings. Unlike Algolia there is no fee per search or record, but you run the server and there are no built-in search analytics.
  - q: How do I sign in to Meilisearch-UI the first time?
    a: Meilisearch-UI has no account to create. Open the dashboard, click the plus button to add an instance, and enter your Meilisearch web address as the host and the master key Cloudgate shows on the app's Sign in card as the API key.
  - q: Where does Meilisearch-UI keep my login?
    a: In your own browser. Meilisearch-UI stores the Meilisearch addresses and keys you add in the browser you use, not on the server, so each person and each browser adds the instance once.
  - q: How do I add my data to Meilisearch?
    a: Create an index in Meilisearch-UI and upload a JSON file of your records, such as products or articles. Websites and apps then add and update records through Meilisearch's own API with a key you create in the dashboard.
  - q: How do I back up self-hosted Meilisearch?
    a: "Back up the meilisearch-data volume, which holds every index, document, setting and API key, and keep a copy of the MEILI_MASTER_KEY variable. The dashboard itself stores nothing on the server. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies the volume to S3-compatible storage on a schedule ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
  - q: What server size do I need for Meilisearch?
    a: A small server is enough to start, and Cloudgate sets this one up with 1 GB of memory. Meilisearch needs more memory and disk as you index more records, and you can move to a bigger server later.
screenshots:
  - src: screenshots/documents.webp
    alt: "Meilisearch-UI's documents page for a bike shop's products index, with the search box set to light and five results in a table, such as Rear Light Pulse and LED Front Light 800, each with its category, description and Update and Delete buttons"
    caption: "Search an index, then view results as a table, a grid or raw data."
  - src: screenshots/instance.webp
    alt: "A Meilisearch instance page in Meilisearch-UI showing its address, database size, Available status and version 1.60.1, links to Keys, Tasks and Dump, and three indexes: help-articles with 3 documents, products with 18 and rentals with 2"
    caption: "Each Meilisearch server with its status and indexes."
  - src: screenshots/index-settings.webp
    alt: "The settings page of the products index in Meilisearch-UI, showing the index configuration with filterable fields category, in_stock and price, price as sortable, the ranking rules, and a Danger Zone with buttons to delete the index or all documents"
    caption: "Change what can be searched, filtered and sorted."
  - src: screenshots/tasks.webp
    alt: "The Meilisearch-UI task list with filters for index, type and status, showing five tasks such as document additions and settings updates, all marked Succeeded"
    caption: "Every import and settings change in one list."
---

Meilisearch-UI is a free, open-source admin dashboard for Meilisearch, and Cloudgate installs the two together as a self-hosted search engine you can manage from your browser, an alternative to Algolia with no fee per search. Meilisearch powers the search box on a website or in an app; Meilisearch-UI lets you see and change what is inside it.

From the dashboard you create indexes, upload your records, search them with filters and sorting, fix a single record, adjust ranking and synonyms, follow every task and create access keys for your sites. A small online shop, for example, can load its product list, check that a search for "light" finds the bike lights first, add "lamp" as a synonym, and give its website a search-only key.

Meilisearch-UI keeps the servers and keys you add in your own browser, not on the server, and it is made for a computer screen. Your website talks to Meilisearch directly through its own web address, using libraries Meilisearch offers for common programming languages.

Cloudgate installs Meilisearch and the dashboard on a server Cloudgate provides or one you connect, gives each a secure web address, and creates the master key you use to sign in.
