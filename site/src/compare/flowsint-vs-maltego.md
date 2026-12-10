---
app: flowsint
vs: maltego
vsUrl: https://www.maltego.com
title: "Flowsint vs Maltego: price, lookups and hosting"
description: "Flowsint vs Maltego: Flowsint is a free, open-source OSINT graph on your own server; Maltego is a paid desktop suite. Compare price, lookups and data."
lede: "Flowsint or Maltego comes down to cost and data: Flowsint is free, open source and keeps every case on your own server, while Maltego is a desktop app whose paid plans start at €3,000 a year and include far more ready-made lookups and commercial data. Flowsint suits analysts, journalists and small teams mapping domains, IP addresses and people on a budget. Maltego suits professional and government teams that need its data partners, support and training."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for the server and any API keys you add"
    vs: "Free Basic plan with 200 credits a month; Entry €3,000 and Professional €7,500 a year; Enterprise by quote"
  - label: Hosting
    app: "Web app on your own server; its makers also sell a hosted cloud and an on-premise licence"
    vs: "Desktop app for Windows, macOS and Linux, with Maltego's cloud for case storage"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Automated lookups
    app: "Over 30 enrichers (DNS, WHOIS, IP, ASN, usernames, breaches); many need your own API key"
    vs: "100+ ready-made connectors and 120+ data partners, paid for with monthly credits"
  - label: Free edition limits
    app: "No credits or paid tier to unlock in the self-hosted app"
    vs: "Free edition: up to 10,000 entities a graph and 24 results per lookup"
  - label: Repeatable searches
    app: "Flows chain enrichers and re-run them on other entities"
    vs: "Automates repetitive investigation steps"
  - label: Import from the other tool
    app: "No Maltego import; text and JSON entity lists only"
    vs: "Not needed"
  - label: Computer requirements
    app: "Any browser; the server needs about 2 GB of memory"
    vs: "64-bit Java and at least 8 GB of memory on each analyst's computer, 16 GB recommended"
chooseApp:
  - "You want no licence fee: Flowsint is free under Apache-2.0, with no plan, credit or seat to buy."
  - "Case data must stay on a server you control, not on each laptop or a vendor's cloud."
  - "Your team works in the browser, with nothing to install on each computer."
  - "You already pay for lookup services such as WhoisXML, Whoxy or DeHashed and want to plug in your own keys."
  - "You want to read the code or write your own enrichers."
chooseVs:
  - "You need many ready-made lookups: Maltego offers over 100 connectors and data from more than 120 partners, far more than Flowsint's 30-odd enrichers."
  - "You want commercial data included in the price, such as company records and breach data, rather than buying API keys one by one."
  - "Your team needs vendor support, training and a mature product; Flowsint is a young project still in early development."
  - "You use Maltego's wider platform: Search for quick checks, Monitor for social media and Evidence for capturing posts."
  - "You have years of Maltego graphs you still open, which Flowsint cannot import."
moving: "Flowsint cannot open Maltego graphs, so most teams start new cases in Flowsint and keep Maltego for old ones. Create your account on Flowsint's sign-up page, then add API keys in the vault for the lookup services you already use, such as WhoisXML, Whoxy or DeHashed, since many enrichers need one. To carry over what you already know, list the entities you need (one domain, IP address or email per line) in a text or JSON file and import it into Flowsint, then rebuild the links and run the lookups again. Maltego transforms, machines and data partner access do not carry over."
faq:
  - q: Is Flowsint better than Maltego?
    a: "Flowsint is better than Maltego for analysts and small teams who want a free, open-source OSINT graph that runs in the browser and keeps every case on their own server. Maltego is better for teams that need far more ready-made lookups, commercial data, vendor support and training, and can pay for a licence."
  - q: Is Flowsint free?
    a: "Yes. Flowsint is free and open source under the Apache-2.0 licence, while Maltego's free Basic plan limits credits, results and data. Some Flowsint enrichers need a paid API key from the service they query. To run Flowsint you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Maltego cost compared with Flowsint?
    a: "As of December 2026, Maltego's pricing page lists Basic at €0 with 200 credits a month, Entry at €3,000 a year, Professional at €7,500 a year for up to 5 users billed per seat, and Enterprise by quote. Flowsint has no licence fee; you pay for the server and any lookup services you choose."
  - q: Can I import my Maltego graphs into Flowsint?
    a: "No. Flowsint has no Maltego import. It imports entities from plain text or JSON files, so you can move lists of domains, IP addresses or emails from Maltego and rebuild the links in Flowsint."
  - q: Is Flowsint a desktop app like Maltego?
    a: "No. Self-hosted Flowsint is a web app that runs on your server, so analysts open it in a browser. Maltego Graph is a Java desktop app for Windows, macOS and Linux that needs at least 8 GB of memory on each computer."
  - q: Does Maltego have a free version?
    a: "Yes. Maltego's Basic plan, the Maltego Graph Community Edition, is free with 200 credits a month, up to 10,000 entities a graph, 24 results per lookup and limited commercial data. Flowsint is free with no credits to buy, but has far fewer built-in lookups."
sources:
  - title: Maltego pricing
    url: https://www.maltego.com/pricing/
  - title: Maltego Graph
    url: https://www.maltego.com/graph/
  - title: What is Maltego Graph Community Edition (CE)?
    url: https://docs.maltego.com/support/solutions/articles/15000018947-what-is-maltego-community-edition-ce-
  - title: Maltego Graph (Desktop) client requirements
    url: https://docs.maltego.com/support/solutions/articles/15000008703-client-requirements
  - title: Flowsint README (v1.2.14)
    url: https://github.com/flowsint/flowsint/blob/v1.2.14/README.md
  - title: Flowsint licence (Apache-2.0)
    url: https://github.com/flowsint/flowsint/blob/v1.2.14/LICENSE
  - title: Flowsint pricing
    url: https://www.flowsint.io/en/pricing
---

### Flowsint and Maltego pricing

As of December 2026, Maltego's pricing page lists four plans, in euros and billed by the year:

- **Basic**: €0, the Maltego Graph Community Edition with 200 credits a month and a limited set of commercial data. Users with an official government or organisation email can be offered Basic+, with 1,000 credits a month.
- **Entry**: €3,000 a year with 10,000 credits a month, for users who pass Maltego's vetting.
- **Professional**: €7,500 a year for individual investigators or small teams of up to 5 users, billed per seat, with 20,000 or 40,000 credits a month, unlimited Search and unlimited out-of-the-box commercial data.
- **Enterprise**: contact sales, for teams of 5 or more, with a credit allowance set to your needs, optional Monitor and Evidence, training and support.

Flowsint's Community edition is free and open source under Apache-2.0, with no plans, credits or seats. Your costs are the server and any lookup services you add: several enrichers query services such as WhoisXML, Whoxy or DeHashed, which need your own API key and may charge for it. Flowsint's makers also sell a hosted cloud, priced per enriched entity, and an on-premise licence by quote.

### Desktop app or your own server

Maltego Graph is a Java desktop app for Windows, macOS and Linux. Maltego asks for at least 8 GB of memory on each analyst's computer and recommends 16 GB, and it offers cloud storage for cases.

Self-hosted Flowsint is a web app with a graph database, so analysts open it in the browser and every case, graph and note stays on your server. Several people on the same install can work on a case together. The trade-off is that you look after the server, its updates and its backups.

### Maltego transforms and Flowsint enrichers

This is where Maltego leads. Maltego lists over 100 ready-made connectors and data from more than 120 partners, including company records, social media and breach data, which its paid plans include and its credits pay for.

Flowsint has over 30 enrichers: DNS and reverse DNS, WHOIS and domain history, IP and ASN information, website crawling, username search across social platforms, email and phone breach checks, and crypto wallet lookups. Many need an API key from the service they query, which Flowsint keeps encrypted in its vault. You can write your own enricher templates in YAML, a feature still in beta. In this Cloudgate template, six enrichers that start separate scanning tools, such as subdomain discovery and port scans, don't run.

### Graphs, flows and limits

Both tools put entities such as domains, IP addresses, emails, people and companies on a graph and link them. Maltego's free Community Edition caps a graph at 10,000 entities and each lookup at 24 results; its paid plans lift those limits. Self-hosted Flowsint has no credits or paid tier to unlock, so how much you map depends on your server.

To repeat a search, Flowsint's flows chain enrichers so one's output feeds the next, and you can run a saved flow on any entity of the same type. Flowsint also has graph, table and map views and written analyses inside each case. It is a younger project than Maltego and is still changing quickly.
