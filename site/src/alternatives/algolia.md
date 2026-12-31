---
apps:
  typesense:
    fit: "The closest like-for-like match: instant, typo-tolerant search with filters, facets, sorting, geo search, synonyms, pinned results, vector and hybrid search and scoped API keys, from one small server. It works with Algolia's InstantSearch widgets through the typesense-instantsearch-adapter, so a search page can keep its interface. It has no admin dashboard, A/B testing or personalisation, its search analytics are API only, and a developer re-indexes your data."
    import: partly
  manticore-search:
    fit: "A search database you query with SQL or a JSON API: full-text search with ranking, filters, facets, fuzzy search, autocomplete, synonyms, highlighting, geo search, and vector and hybrid search. It keeps data on disk, with columnar storage for tables larger than memory, and also searches logs. It has no admin dashboard and no InstantSearch adapter, so a developer builds the search page against its API."
    import: no
  meilisearch-ui:
    fit: "Installs Meilisearch, an open-source search engine with typo tolerance, filters, facets, sorting and hybrid search, together with Meilisearch-UI, a browser dashboard to create indexes, upload JSON, search and fix documents, edit ranking rules and synonyms, follow tasks and create API keys. It is the option on this page with a dashboard, but it has no search analytics, A/B testing or personalisation, and a developer connects your search box."
    import: partly
  apache-solr:
    fit: "A full search server with facets, highlighting, autocomplete, spelling suggestions, synonyms, vector and hybrid search and geospatial filters, and a built-in admin interface for collections, schemas and test queries. It keeps its index on disk rather than wholly in memory, so it suits large catalogues. It is heavier than Typesense, a Java server that wants 2 GB of memory, it has no automatic typo tolerance like Algolia's, only fuzzy queries and spelling suggestions you configure, and no InstantSearch adapter, so the search box is rebuilt."
    import: no
  meilisearch:
    fit: "The same Meilisearch search engine without the dashboard: typo-tolerant results as people type, filters, facets, sorting, synonyms and hybrid search, called over an API. It keeps its index on disk and uses memory as a cache, where Typesense holds the whole index in memory, and it works with InstantSearch widgets through the instant-meilisearch plugin. Choose Meilisearch-UI instead if you want to see and edit your data in a browser."
    import: partly
moving: |
  Typesense cannot read Algolia's indexes, so a developer re-indexes your data: export the records from Algolia as JSON, create a Typesense collection with a schema for the fields you search and filter on, and import the records as JSONL with the admin API key Cloudgate created. Create a search-only key for the browser, and never put the admin key in a website. If your search page uses InstantSearch, swap Algolia's search client for the typesense-instantsearch-adapter and keep your widgets. Recreate your synonyms and pinned results, test the results side by side, then switch over. With Meilisearch, add your Meilisearch address and the master key Cloudgate created in Meilisearch-UI, create an index and upload your exported Algolia records as JSON, set the searchable, filterable and sortable fields, synonyms and ranking rules in its settings, then create a search-only key for your website and point your search box at Meilisearch. If you install Meilisearch on its own, a developer does the same through its API: load the exported records with a script, send the settings, and use the ready-made search key in your website, never the master key.

  Solr cannot read Algolia's indexes either. Sign in to Solr's admin interface as admin with the password Cloudgate made, create a collection, and define the fields you search, filter and sort on in the Schema screen. A developer exports your records from Algolia as JSON, or reads them from your own database, posts them to Solr's update API, and rewrites the search box to call Solr's query API from your server with the admin credentials or a search-only user added in Solr's security settings, never from the browser. Recreate your synonyms, compare results side by side, then switch over.

  Manticore Search cannot read Algolia's indexes either. Export your records from Algolia as JSON, create a table in Manticore for the fields you search and filter on, and load the records through its JSON API's bulk endpoint, signed in as admin with the password Cloudgate created. Create a user with read permission only for your app, keep its credentials in your backend rather than in a web page, and have a developer rewrite the search calls as Manticore JSON or SQL queries, or with one of its client libraries for PHP, Python, JavaScript, Java, Go and others. Recreate your synonyms, test the results side by side, then switch over.
faq:
  - q: "Can I keep my InstantSearch interface when I move from Algolia to Typesense?"
    a: "Yes. The typesense-instantsearch-adapter lets InstantSearch.js and its React, Vue and Angular versions talk to Typesense, so most search pages keep their widgets and change only the search client."
  - q: "Does Typesense have a dashboard like Algolia?"
    a: "No. Self-hosted Typesense is an API with no web interface: you manage collections, keys and synonyms through the API or a client library. Typesense Cloud, its paid hosting, adds a dashboard, and community-made dashboards exist. If you want a dashboard on your own server, Meilisearch-UI with Meilisearch gives you one."
  - q: "How much memory does Typesense need?"
    a: "It depends on your data, because Typesense keeps the whole index in memory. An empty server uses about 30 MB, and its makers measured about 165 MB for 1 million Hacker News titles, so choose a server with more memory than the data you index."
  - q: "Should I choose Typesense or Manticore Search?"
    a: "Choose Typesense for instant, typo-tolerant search on a website or shop, especially if your search page uses InstantSearch widgets. Choose Manticore Search if you want to query with SQL, have more data than fits in memory, or also want to search logs."
  - q: "Does Typesense have AI and vector search like Algolia?"
    a: "Yes. It has vector, semantic and hybrid search with built-in embedding models or the OpenAI API, plus image search and conversational search; the features that use a language model need an API key."
  - q: "Should I choose Typesense or Meilisearch?"
    a: "Choose Typesense if your search page uses Algolia's InstantSearch widgets and you want the closest like-for-like move. Choose Meilisearch if your data may outgrow the server's memory, since it keeps the index on disk. Install Meilisearch-UI, which includes Meilisearch, for a browser dashboard to look at and fix indexes, records and settings; install Meilisearch on its own if you manage everything from code."
  - q: "Should I choose Typesense or Apache Solr?"
    a: "Choose Typesense for instant, typo-tolerant search on a small server, and to keep an InstantSearch interface. Choose Apache Solr for large catalogues, intranets or document search that need deep faceting, many languages, SQL or geospatial queries and an admin interface, if you can give it 2 GB of memory and a developer to tune it."
  - q: "Does Apache Solr have typo tolerance like Algolia?"
    a: "Not automatically. Solr has fuzzy queries and spelling suggestions, which a developer configures; Algolia and Typesense tolerate typos with no setup."
developer: "Yes. Cloudgate installs Typesense, Meilisearch, Apache Solr or Manticore Search on your server and gives it a secure web address, but a developer indexes your data and builds or connects the search box, as with Algolia."
---

Algolia is a hosted search service: you send it your records, and its API returns instant, typo-tolerant results for the search box on your website, shop or app, with InstantSearch widgets for the interface and a dashboard for analytics, A/B tests and personalisation.

Teams look for an Algolia alternative when the bill grows with every search and record, or when they want their search data on their own servers. Self-hosted Typesense offers the same style of instant, typo-tolerant search API on one small server, with no fee per search or record, and its InstantSearch adapter lets an existing search page switch with few changes. It has no dashboard, so plan on a developer to set it up and index your data. Meilisearch, installed with the Meilisearch-UI dashboard, does the same job and lets you manage indexes and records in the browser. Developers who don't need a dashboard can install Meilisearch on its own.

Apache Solr is the heavier option for larger catalogues and intranets: a full search server with deep faceting, many languages, geospatial search and a built-in admin interface, with no paid edition, though it takes more setup and tuning than Typesense.

Manticore Search is another self-hosted option: a search database you query with SQL or JSON, which keeps its data on disk rather than all in memory and also handles log search. It has no InstantSearch adapter or dashboard, so it suits teams with a developer who will build the search page.
