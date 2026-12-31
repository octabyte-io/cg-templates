---
app: meilisearch
vs: typesense
title: "Meilisearch vs Typesense: memory, features, cost"
description: "Meilisearch vs Typesense: both are free, self-hosted search engines. Meilisearch keeps its index on disk, Typesense in memory. Compare features and licences."
lede: "Meilisearch or Typesense comes down mostly to memory: both are free, open-source search engines for your own server, but Meilisearch keeps its index on disk and uses memory to speed it up, while Typesense keeps the whole index in memory. Meilisearch suits developers whose data may outgrow the server's memory or who want an MIT licence. Typesense suits those who need pinned results, search analytics or a cluster of servers without a paid edition."
checked: 2026-12
glance:
  - label: Price
    app: "Community Edition is free; you pay only for the server"
    vs: "Free, with every feature included; you pay only for the server"
  - label: Hosting
    app: "On your own server; the makers also sell managed hosting, Meilisearch Cloud"
    vs: "On your own server; the makers also sell managed hosting, Typesense Cloud"
  - label: Source code
    app: "Community Edition MIT; a separate Enterprise Edition needs a commercial agreement in production"
    vs: "Open source, GPL-3.0 (client libraries Apache-2.0)"
  - label: Where the index lives
    app: "On disk, with memory used as a cache"
    vs: "In memory, with a copy of the raw data on disk"
  - label: Search features
    app: "Typo tolerance, filters, facets, sorting, synonyms, geo search, semantic and hybrid search"
    vs: "Typo tolerance, filters, facets, sorting, synonyms, geo, vector and hybrid search, grouping, joins"
  - label: Pinned results
    app: "Search rules, experimental and off by default"
    vs: "Built in"
  - label: Several servers
    app: "Sharding and the replication built on it are in the paid Enterprise Edition"
    vs: "Clustering is in the free server; three servers survive the loss of one"
  - label: Dashboard and analytics
    app: "Neither on a self-hosted server; the separate Meilisearch-UI adds a dashboard"
    vs: "No dashboard on a self-hosted server; search analytics through the API once switched on"
chooseApp:
  - "Your data may outgrow the server's memory: Meilisearch reads its index from disk and does not need all of it in memory."
  - "You want the permissive MIT licence, which the Meilisearch Community Edition uses, instead of Typesense's GPL-3.0."
  - "You want a dashboard on your own server: the Meilisearch-UI template installs Meilisearch with one."
  - "You want to send records without writing a schema first; you then choose which fields can be filtered and sorted."
chooseVs:
  - "You want search to survive the loss of a server: Typesense includes clustering in its free server."
  - "You want pinned results as a standard feature; in Meilisearch they are experimental and off by default."
  - "You want to record popular searches on your own server, which Typesense does through its analytics API."
  - "You need to join collections at search time or group similar results together."
  - "You want one edition with every feature in it, with nothing held back for a paid licence."
moving: "There is no one-click import from Typesense to Meilisearch, so a developer moves the data. Export each Typesense collection, which gives a JSONL file with one record per line, and load it into a Meilisearch index as NDJSON, the same layout under another name. Split large files, because Meilisearch accepts about 100 MB per request by default. Each record's id can stay as its primary key. Then set up the index: fields you filter or facet on become filterable attributes, fields you sort by become sortable attributes, and synonyms and ranking are entered again. Location fields need changing to Meilisearch's own format. Create new API keys and rewrite the search calls, because the two APIs differ. If your search page uses InstantSearch, swap the Typesense adapter for the instant-meilisearch plugin and check each widget. Pinned results, joins and analytics rules do not carry over. Run both side by side before you switch."
faq:
  - q: Is Meilisearch better than Typesense?
    a: "Meilisearch is better than Typesense when your data may outgrow the server's memory, or when you prefer an MIT licence. Typesense is better than Meilisearch when you need clustering, pinned results or search analytics in the free, self-hosted version. Both handle typing mistakes, filters, facets and synonyms."
  - q: What is the main difference between Meilisearch and Typesense?
    a: "The main difference is where the search index lives. Meilisearch keeps its index on disk and uses memory as a cache, while Typesense keeps the whole index in memory, so a Typesense server needs more memory as the fields you search grow."
  - q: Are Meilisearch and Typesense free?
    a: "Yes. Meilisearch Community Edition is free under the MIT licence, and Typesense is free under GPL-3.0. Both can be used commercially. To run either one you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much memory do Meilisearch and Typesense need?
    a: "Meilisearch asks for at least 256 MB, and its makers say memory of about a third of the index's size on disk works without a real slowdown. Typesense's makers advise memory of two to three times the size of the fields you search, because its index must fit in memory."
  - q: Do Meilisearch and Typesense have a dashboard?
    a: "Neither Meilisearch nor Typesense has a dashboard of its own on a self-hosted production server; a developer uses the API. The separate Meilisearch-UI project adds one for Meilisearch, community-made dashboards exist for Typesense, and both makers include a dashboard in their paid cloud hosting."
  - q: Can I move from Typesense to Meilisearch?
    a: "Yes, with a developer. Typesense exports a collection as JSONL, which Meilisearch can load as NDJSON. The index settings, API keys and search code must be set up again, and Typesense joins, pinned results and analytics rules do not carry over to Meilisearch."
sources:
  - title: Meilisearch on GitHub (features and editions)
    url: https://github.com/meilisearch/meilisearch
  - title: How Meilisearch uses disk and memory
    url: https://www.meilisearch.com/docs/resources/internals/storage
  - title: Meilisearch's comparison with Typesense
    url: https://www.meilisearch.com/docs/resources/comparisons/typesense
  - title: Meilisearch Cloud pricing
    url: https://www.meilisearch.com/pricing
  - title: Typesense on GitHub
    url: https://github.com/typesense/typesense
  - title: Typesense system requirements
    url: https://typesense.org/docs/guide/system-requirements.html
  - title: Typesense high availability
    url: https://typesense.org/docs/guide/high-availability.html
  - title: Typesense's comparison with Meilisearch and others
    url: https://typesense.org/typesense-vs-algolia-vs-elasticsearch-vs-meilisearch/
  - title: Typesense Cloud pricing
    url: https://cloud.typesense.org/pricing
---

### Memory and disk

This is the difference that decides most choices.

Meilisearch stores its index on disk and lets the server's memory act as a cache. It is fastest when everything fits in memory, but its makers say memory of about a third of the index's size on disk works without a real slowdown, and that it won't crash because the data is bigger than memory. The cost is disk space: they advise at least ten times the size of your raw data.

[Typesense](../../templates/typesense/) holds the whole search index in memory and keeps a copy of the raw data on disk. Its makers advise memory of two to three times the size of the fields you search. Fields you only display stay on disk and don't count. As an example, they measured about 165 MB for one million Hacker News titles.

For a small shop or blog, either fits on a small server. With millions of long records, Typesense needs a server with much more memory.

### Meilisearch and Typesense pricing

Neither charges a licence fee, or a fee per search or record, when you host it yourself. Your cost is the server.

As of December 2026, the makers' managed hosting is priced like this:

- **Meilisearch Cloud**: billed hourly by server size, from about $20 a month with disk included, plus $0.15 per GB of outbound traffic. There is a 14-day trial and no charge per search.
- **Typesense Cloud**: billed hourly for the cluster you choose, plus bandwidth, with no charge per search or record. Prices come from a calculator, and there is a free tier to start.

### Search features

Both return results as people type and forgive misspelled words. Both have filters, facets, synonyms, geo search, semantic and hybrid search, and API keys that limit each customer to their own records.

Typesense has more built in:

- pinned results, so a chosen record always comes first;
- grouping of similar results, and joins between collections;
- search analytics, once you switch them on in the server;
- conversational search, where answers are written from your data.

Meilisearch has search rules for pinning, document relations and conversational search too, but in the version Cloudgate installs they are experimental and off until you turn them on.

Setup differs as well. Typesense collections have a schema, which you write yourself or let it detect. Meilisearch takes records as they are, then you list the fields people can filter and sort by.

### Licences and running several servers

Meilisearch comes in two editions. Cloudgate installs the Community Edition, which is MIT and free for commercial use. Splitting data across servers, the replication built on that, and snapshots sent straight to S3 belong to the Enterprise Edition, which needs a commercial agreement in production.

Typesense has one edition under GPL-3.0. Its clustering copies all the data to every server, and three servers keep working if one fails. Cloudgate's Typesense template runs a single server, so a cluster is something you set up yourself.

### Building the search box

Neither is a ready-made search page: a developer connects your site to the API. Both work with Algolia's InstantSearch widgets, Meilisearch through its instant-meilisearch plugin and Typesense through its InstantSearch adapter.

Both templates are an API with no web screen. If you want to see and edit your search data in a browser, [Meilisearch-UI](../../templates/meilisearch-ui/) installs Meilisearch with a dashboard. If you are leaving a hosted service, see [Meilisearch vs Algolia](../meilisearch-ui-vs-algolia/) and [Typesense vs Algolia](../typesense-vs-algolia/).
