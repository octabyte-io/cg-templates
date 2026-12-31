---
app: typesense
vs: algolia
vsUrl: https://www.algolia.com
title: "Typesense vs Algolia: price, features, hosting"
description: "Typesense vs Algolia: Typesense is free, open source and self-hosted; Algolia is a hosted search API billed by searches and records. Compare price and features."
lede: "Typesense or Algolia comes down to cost and control: Typesense is a free, open-source search engine you run on your own server with no fee per search or record, while Algolia is a hosted search service billed by search requests and records. Typesense suits developers who want instant, typo-tolerant search for a site or app on their own server. Algolia suits teams that want a managed service with a dashboard, A/B tests, personalisation and recommendations."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with every feature included; you pay only for the server"
    vs: "Free up to 10K searches and 50K records a month; Grow from $0.50 per extra 1K searches; Elevate by quote"
  - label: Hosting
    app: "On your own server; the makers also sell managed hosting, Typesense Cloud"
    vs: "Algolia's hosted service"
  - label: Source code
    app: "Open source, GPL-3.0 (client libraries Apache-2.0)"
    vs: "Proprietary service; its InstantSearch libraries are open source"
  - label: Search features
    app: "Typo tolerance, filters, facets, sorting, geo search, synonyms, pinned results, vector and hybrid search"
    vs: "Typo tolerance, filters, facets, synonyms, query rules, AI ranking on Grow Plus and Elevate"
  - label: Search interface
    app: "Algolia's InstantSearch widgets through the typesense-instantsearch-adapter"
    vs: "InstantSearch libraries for JavaScript, React, Vue and Angular"
  - label: Dashboard and analytics
    app: "No dashboard on a self-hosted server; search analytics through the API once switched on"
    vs: "Web dashboard; analytics kept 7 days on Free, 30 on Grow and 90 on Grow Plus and Elevate"
  - label: Personalisation and A/B tests
    app: "Not built in; Typesense suggests testing with separate collections"
    vs: "Built-in A/B testing; personalisation on Grow Plus and Elevate"
  - label: Import from Algolia
    app: "Export records, synonyms and rules from Algolia and import them; Typesense documents each step"
    vs: "Not needed"
chooseApp:
  - "You want no fee per search or per record: self-hosted Typesense costs the same however much your visitors search."
  - "You want your records and your visitors' searches on your own server."
  - "You want every feature, including vector, hybrid and geo search, in a free open-source server with no paid edition."
  - "Your search page uses InstantSearch and you want to keep its widgets while you move."
  - "You need an open-source licence (GPL-3.0) you can read and audit."
chooseVs:
  - "You want a managed service, with no server, updates or backups to look after."
  - "You rely on Algolia's dashboard for analytics, merchandising and A/B tests, which Typesense does not have on a self-hosted server."
  - "You want personalisation and recommendations out of the box; Typesense has neither built in."
  - "Your team is not technical: Typesense has no web screen, so a developer runs it through its API."
  - "You need a 99.99% availability SLA and single sign-on, which Algolia offers on its Elevate plan."
moving: "Typesense cannot read Algolia's indexes, and its API is not wire-compatible with Algolia's, so a developer moves the data. Export your records from Algolia as JSON, change each objectID into an id, create a Typesense collection with a schema for the fields you search and filter on, and import the records with the admin API key Cloudgate created. Algolia synonyms import through Typesense's synonyms API, and query rules become Typesense overrides with a converter Typesense links to. If your search page uses InstantSearch, swap Algolia's search client for the typesense-instantsearch-adapter; most widgets keep working, and a few need small changes. Create a search-only key for the browser, then have your backend send new records to Typesense instead of Algolia. Algolia's analytics history, A/B tests and personalisation do not carry over."
faq:
  - q: Is Typesense better than Algolia?
    a: "Typesense is better than Algolia for developers who want instant, typo-tolerant search on their own server with no fee per search or record. Algolia is better for teams that want a managed service with a dashboard, A/B tests, personalisation and recommendations built in."
  - q: Is Typesense free?
    a: "Yes. Typesense is free and open source under the GPL-3.0 licence, and every feature is in the open-source server, while Algolia's free plan stops at 10,000 searches and 50,000 records a month. To run Typesense you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Algolia cost compared with Typesense?
    a: "As of December 2026, Algolia is free for 10,000 search requests and 50,000 records a month. Its Grow plan, billed monthly, then charges $0.50 per extra 1,000 searches and $0.40 per extra 1,000 records, and Elevate is priced by quote. Self-hosted Typesense has no usage fee; you pay only for the server."
  - q: Can I move my Algolia data to Typesense?
    a: "Yes, with a developer. Export your records from Algolia as JSON and import them into a Typesense collection; Algolia synonyms and query rules can be imported too. Algolia's analytics, A/B tests and personalisation settings do not carry over to Typesense."
  - q: Can Typesense use Algolia's InstantSearch widgets?
    a: "Yes. The typesense-instantsearch-adapter lets Algolia's InstantSearch libraries for JavaScript, React, Vue and Angular search a Typesense server, so most search pages keep their widgets and change only the search client."
  - q: Does Typesense have a dashboard like Algolia?
    a: "Not when you host it yourself. Self-hosted Typesense is an API with no web screen, while Algolia has a full dashboard. Typesense Cloud, the makers' paid hosting, adds a dashboard, and community-made dashboards exist."
sources:
  - title: Algolia pricing
    url: https://www.algolia.com/pricing
  - title: Algolia A/B testing
    url: https://www.algolia.com/doc/guides/ab-testing/what-is-ab-testing/
  - title: Migrating from Algolia to Typesense
    url: https://typesense.org/docs/guide/migrating-from-algolia.html
  - title: Typesense on GitHub
    url: https://github.com/typesense/typesense
  - title: Typesense InstantSearch adapter
    url: https://github.com/typesense/typesense-instantsearch-adapter
  - title: Typesense analytics and query suggestions
    url: https://typesense.org/docs/30.2/api/analytics-query-suggestions.html
---

### Typesense and Algolia pricing

As of December 2026, Algolia's pricing page shows four plans:

- **Free**: 10,000 search requests and 50,000 records a month, with 5,000 recommendation requests and 5,000 crawls, and no credit card.
- **Grow**: 10,000 searches and 100,000 records a month included, then $0.50 per extra 1,000 search requests and $0.40 per extra 1,000 records, billed monthly with no contract.
- **Grow Plus**: the same included amounts, then $1.75 per extra 1,000 search requests and $0.40 per extra 1,000 records, with AI ranking and personalisation added.
- **Elevate**: priced by volume through Algolia's sales team, on an annual contract.

Typesense has no licence fee and no usage fee when you host it yourself, so a busy month costs the same as a quiet one. Your cost is the server. Typesense keeps the whole index in memory: a fresh server uses about 30 MB, and its makers measured about 165 MB for one million Hacker News titles. Typesense Cloud, the makers' managed hosting, is billed per hour for the cluster plus bandwidth, not per search or record.

### Hosting: your own server or Algolia's service

Algolia is a hosted service: your records and your visitors' searches live on Algolia's servers, and Algolia runs the infrastructure for you.

Typesense runs on a server you choose, so the data stays with you. The trade-off is that you look after the server, its updates and its backups. For high availability, Typesense can run as a cluster of several servers.

### Search features in Typesense and Algolia

Both give instant, typo-tolerant search as people type, with filters, facets, synonyms and pinned or promoted results. Typesense also has sort orders chosen at search time, geo search, grouping, search across several collections in one request, scoped API keys for multi-tenant apps, and vector, hybrid and conversational search. Its search-by-meaning features use built-in models or an external AI provider's API key.

Typesense's own migration guide puts it at about 85% of Algolia's features.

[Meilisearch](../../templates/meilisearch/) is another free search engine you can run on your own server; [Meilisearch vs Typesense](../meilisearch-vs-typesense/) compares the two.

### What Algolia has that Typesense lacks

- **A dashboard.** Algolia has a web dashboard for indexes, analytics and merchandising. Self-hosted Typesense has none; you work through its API or client libraries.
- **A/B testing.** Algolia runs A/B tests on search settings. Typesense has no built-in A/B tests and suggests comparing two collections from your own code.
- **Personalisation and recommendations.** Algolia includes both, with personalisation on Grow Plus and Elevate. Typesense has neither built in.
- **Event tracking.** Algolia tracks clicks and conversions out of the box. Typesense has analytics, but you switch them on in the server and read them through the API.
- **An availability SLA.** Algolia offers 99.99% on its Elevate plan. A self-hosted Typesense server is as available as you make it.

### Building the search box with InstantSearch

Neither is a ready-made search page: a developer connects your site to the API. Algolia's InstantSearch libraries give ready widgets for JavaScript, React, Vue and Angular, and Typesense works with the same widgets through its InstantSearch adapter. Typesense also has official clients for JavaScript, PHP, Python and Ruby, and plugins for Laravel, WordPress and WooCommerce.
