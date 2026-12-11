---
tagline: "Self-hosted Manticore Search: full-text and vector search with SQL."
category: developer-tools
alternativeTo: [elastic-cloud, algolia]
ease: some-setup
easeNote: There is no web screen; a developer signs in to the API with the admin password Cloudgate creates, then loads your data and builds the search box.
license: GPL-3.0-or-later
goodFor: Developers who want fast full-text, vector and hybrid search behind a site, shop or app, queried with SQL, without running Elasticsearch
features:
  - title: Search text the way people type it
    text: Full-text search with over 20 search operators, relevance ranking, highlighting, fuzzy matching, spelling correction and autocomplete.
  - title: Ask in plain SQL
    text: Query with SQL from any MySQL client or over HTTP, or use the JSON API and the official libraries for PHP, Python, JavaScript, Java, Go and more.
  - title: Search by meaning
    text: Vector and hybrid search find results by meaning as well as by matching words, and Manticore can create the embeddings for you.
  - title: Filter, facet and search near a place
    text: Narrow results by any field, show counts per filter, and find records near a point on the map.
  - title: Handle many languages
    text: Stemming, lemmatization, stop words, synonyms and Chinese word segmentation make searches match the words people mean.
  - title: Keep data from your other systems in sync
    text: Load data from MySQL, PostgreSQL, Microsoft SQL Server, CSV, XML or Kafka, or send it from Logstash, Filebeat, Fluent Bit and Vector.
  - title: Grow past your server's memory
    text: Columnar storage keeps tables larger than the server's memory searchable, and new records can be searched as soon as they are added.
switching:
  gain:
    - Open source with no paid edition; you pay only for your server
    - Your data and your visitors' searches stay on your own server
    - Light on memory compared with Elasticsearch, and queried with plain SQL
    - Accepts Elasticsearch-style bulk writes, so many log shippers work unchanged
  different:
    - No web screen or dashboard; everything happens through the API, SQL or a client library
    - Kibana 8 does not work with it, and OpenSearch Dashboards works with limits
    - No one-click import from Elasticsearch or Algolia; you send your records again
    - No Algolia-style hosted dashboard, analytics or InstantSearch adapter
faq:
  - q: Is Manticore Search free and open source?
    a: Yes, Manticore Search is free and open source under the GPL-3.0-or-later licence, and there is no paid edition or enterprise-only feature. You pay only for your server. The makers sell support and consulting, not a hosted version.
  - q: Is Manticore Search a good alternative to Elasticsearch?
    a: Yes, for full-text, vector and log search when you want something lighter, queried with SQL. Manticore accepts Elasticsearch-style bulk writes, so tools like Logstash, Filebeat and Fluent Bit can send data to it. It does not run the rest of the Elastic stack, Kibana 8 does not work with it, and OpenSearch Dashboards works only with limits.
  - q: How do I sign in to Manticore Search the first time?
    a: "Manticore Search has no sign-in page, because it is a search database without a web screen. Cloudgate turns on its authentication and creates the user admin with a generated password, which you copy from the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). Send that user and password with every request to the web address, or create a token for your app; opening the address in a browser asks for them and then shows a short JSON reply."
  - q: Does self-hosted Manticore Search have a dashboard?
    a: No, Manticore Search has no web interface of its own. You work with it from a MySQL client, the HTTP JSON API or an official client library. For charts, it can be used with Grafana, Apache Superset, OpenSearch Dashboards (with limits) or Kibana 7.6.
  - q: How do I move from Elasticsearch to Manticore Search?
    a: There is no migration tool; you create your tables in Manticore and send your records again. Manticore accepts Elasticsearch's bulk and insert format, so a script or log shipper that writes to Elasticsearch can often point at Manticore with small changes. Searches have to be rewritten in SQL or Manticore's JSON format.
  - q: What server size do I need for Manticore Search?
    a: A small server with 1 GB of memory is enough to start; an empty Manticore uses about 200 MB while idle, including its helper processes. Memory grows with the size of your tables, and columnar storage helps when the data is larger than the server's memory.
  - q: Does Manticore Search send data to its makers?
    a: Yes, Manticore Search sends anonymous usage statistics to its makers by default, and this template keeps that setting. Manticore's manual explains how to switch it off.
  - q: How do I back up self-hosted Manticore Search?
    a: "Back up Manticore's one data volume (manticore-data), which holds your tables, users and tokens, and keep a copy of the MANTICORE_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots: []
---

Self-hosted Manticore Search is an open-source search database that gives a website, online store or app fast full-text, vector and hybrid search, an alternative to Elasticsearch and to hosted search services like Algolia. You put your records, such as products, articles, documents or logs, into tables and ask for results in plain SQL or through a JSON web API.

Manticore ranks results by relevance and handles filters, facets, typing mistakes, spelling suggestions, autocomplete, highlighting and search near a place, in many languages. A bookshop, for example, could let customers search its whole catalogue by title, author or a half-remembered phrase, narrowed by format and price, and show "similar books" found by meaning, without paying per search.

There is no web interface: a developer connects with any MySQL client, the HTTP API or the official libraries for PHP, Python, JavaScript, Java, Go, Rust and other languages. Manticore can keep data in sync from MySQL, PostgreSQL or Kafka, accepts Elasticsearch-style writes from Logstash, Filebeat, Fluent Bit and Vector, and works with Grafana for charts.

Cloudgate installs Manticore Search on a server Cloudgate provides or one you connect, gives it a secure web address, and turns on its sign-in with an admin user and a generated password, so your data is not open to anyone who finds the address.
