---
apps:
  meilisearch-ui:
    fit: "Runs the free Community Edition of the same Meilisearch engine, with typo tolerance, filters, sorting and hybrid search, plus Meilisearch-UI, a browser dashboard to create indexes, upload JSON, search and fix documents, edit settings, follow tasks and create API keys. It has no search analytics, monitoring or team accounts, the dashboard is made for a computer screen, and you run, update and back up the server yourself."
    import: partly
moving: |
  Your website keeps talking to the same Meilisearch API, so moving is mostly about data. Open Meilisearch-UI, add your new Meilisearch address with the master key Cloudgate created, create each index and upload your records as JSON, or re-run the script that fills your indexes today. Copy each index's settings, such as searchable, filterable and sortable fields, synonyms and ranking rules, into the new index's settings. Create a search-only API key for your website, switch its host and key to your own server, and keep Meilisearch Cloud until the results match.
faq:
  - q: "Is self-hosted Meilisearch the same engine as Meilisearch Cloud?"
    a: "Yes, it is the same Meilisearch search engine and API, so your website's search code and client libraries keep working with a new address and key. This template runs the free Community Edition under the MIT licence; features of the paid Enterprise Edition, such as sharding, are not included."
  - q: "What does Meilisearch Cloud have that self-hosting does not?"
    a: "Managed servers and resizing, email support and a search analytics dashboard. Self-hosted, you look after the server, its updates and backups, and Meilisearch-UI manages your data but shows no search analytics."
  - q: "Where does Meilisearch-UI keep my keys?"
    a: "In your own browser. The Meilisearch addresses and keys you add are stored in the browser you use, not on the server, so each person adds the instance once in each browser."
developer: "Usually, yes. Cloudgate installs Meilisearch and Meilisearch-UI and gives each a secure web address, and you can manage indexes and records in the dashboard yourself, but a developer connects your website's search box and keeps your data in sync, as with Meilisearch Cloud."
---

Meilisearch Cloud is the hosted Meilisearch from the company that makes the open-source search engine. It runs and resizes the servers for you, with email support and a search analytics dashboard, for a monthly price set by the size of your instance plus disk and bandwidth.

Teams look for a Meilisearch Cloud alternative when they would rather pay for one server of their own than a hosting plan, or keep their search data in-house. Meilisearch is open source, so the same engine runs on your server, and Meilisearch-UI adds the dashboard a bare Meilisearch install lacks.
