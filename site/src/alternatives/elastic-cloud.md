---
apps:
  apache-solr:
    fit: "Built on the same Apache Lucene library as Elasticsearch, so it covers the same search ground: full-text search with highlighting, facets, autocomplete and spelling suggestions, vector and hybrid search, geospatial search, and statistics and SQL over the index, managed from a built-in admin interface. Every feature is in the one free release under the Apache 2.0 licence. It has its own query API, not Elasticsearch's, so your app's search code changes, and it has no Kibana-style dashboards or log and security tools."
    import: no
moving: |
  There is no import from Elasticsearch into Solr, so you re-index. Sign in to Solr's admin interface as admin with the password Cloudgate made, create a collection and set up its fields, as an Elasticsearch mapping does, in the Schema screen or through the Schema API. A developer then sends your documents to Solr's update API as JSON, from your own database or an export of your Elasticsearch index, rewrites your app's searches for Solr's query syntax, and compares results with Elastic Cloud before switching over. To index text from PDF and Word files, Solr 10 needs a separate Apache Tika Server, which this setup does not include.
faq:
  - q: "Is Apache Solr the same as Elasticsearch?"
    a: "No, but they are close relatives. Both are search servers built on the Apache Lucene library, with similar full-text, faceted and vector search, but each has its own query API, so an app written for one needs changes to use the other."
  - q: "Is Elasticsearch open source?"
    a: "Partly, depending on the licence you choose. Since 2024 Elastic offers Elasticsearch's code under the AGPLv3 next to its own Elastic License and the SSPL, and its releases come under the Elastic License; Elastic Cloud itself is a paid hosted service. Apache Solr has always been under the Apache 2.0 licence, with no paid edition."
  - q: "Can Apache Solr replace Kibana and Elastic Observability?"
    a: "No. Solr covers search. For logs, metrics, traces and dashboards, see the self-hosted [Datadog alternatives](/alternatives/datadog/), such as SigNoz and OpenObserve."
  - q: "How much memory does Apache Solr need?"
    a: "This setup gives Solr a 1 GB Java heap on a 2 GB server, enough to get started. Solr's own guide notes that production servers with large indexes often use 8 to 16 GB of heap."
developer: "Yes. Cloudgate installs Solr on your server with sign-in turned on and gives it a secure web address, but a developer designs the schema, indexes your data and changes your app's search code, as with Elasticsearch."
---

Elastic Cloud is Elastic's hosted service for Elasticsearch and the rest of its stack, such as Kibana, observability and security. Serverless projects are billed by the compute used to add and search data and by the data you keep, and hosted deployments by their size and subscription tier.

Teams look for an Elastic Cloud alternative for search when the bill grows with their data and traffic, or when they want their search index on their own server under an open-source licence. Self-hosted Apache Solr, the Apache Software Foundation's search server, is built on the same Lucene library as Elasticsearch, with full-text, faceted, vector and geospatial search and an admin interface, and no paid edition. It takes a developer to set up and tune. For instant site search with less setup, see the Algolia alternatives, where Typesense is the pick.
