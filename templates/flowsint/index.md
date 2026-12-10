---
tagline: Map an OSINT investigation as a graph, on your own server.
category: security
alternativeTo: [maltego]
ease: some-setup
easeNote: You create your account on the sign-up page, then add API keys for the lookup services you use, since many enrichers need one.
license: Apache-2.0
goodFor: Security, fraud and threat-intelligence analysts and journalists mapping domains, IPs, people and companies
features:
  - title: Map an investigation as a graph
    text: Put domains, IP addresses, emails, phone numbers, people and companies on one canvas and link them with labelled relationships.
  - title: Run automated lookups
    text: Over 30 enrichers, such as DNS, WHOIS, domain history, IP and ASN lookups, website crawling and username search, add what they find to the graph.
  - title: Chain lookups into flows
    text: Save a series of enrichers as a flow and run it again on any entity of the same type.
  - title: Keep API keys in a vault
    text: Store the keys for the lookup services you pay for, encrypted on your server.
  - title: Organise cases and write up findings
    text: Group several graphs and written analyses in one case, and invite colleagues on the same server to work on it.
  - title: Bring in your own lists
    text: Import entities from text or JSON files, and export a graph as JSON.
switching:
  gain:
    - Free and open source, with no licence fee per analyst
    - Every case stays on your own server
    - Works in the browser, so there is nothing to install on each computer
    - Add your own enrichers for the sources you use
  different:
    - Far fewer ready-made lookups than Maltego's transform hub
    - Many enrichers need a paid API key from the service they query
    - A young project that is still changing quickly
    - Maltego graphs can't be imported
faq:
  - q: Is Flowsint free?
    a: Yes, the self-hosted Flowsint Community edition is free and open source under the Apache-2.0 licence, so you pay only for your server. Its makers also sell a hosted cloud version and an on-premise licence with custom enrichers, and some enrichers need a paid key from the service they query.
  - q: Is Flowsint a good alternative to Maltego?
    a: Yes, for the core job of mapping people, companies, domains and IP addresses on a graph and enriching them with automated lookups. Maltego is more mature and has many more ready-made lookups and enterprise integrations; Flowsint is free, runs in the browser and keeps every case on your own server.
  - q: How do I sign in to Flowsint the first time?
    a: Flowsint has no default account. Open your Flowsint address, go to the sign-up page (/register) and create an account with your email and a password. Sign-up stays open in Flowsint 1.2.14, with no setting to close it, so anyone who can reach the address can create an account; each person's cases stay private unless they share them.
  - q: Do all of Flowsint's enrichers work in this template?
    a: No, six of Flowsint's enrichers don't run in this template. Subdomain discovery (subfinder), the port scan (naabu), httpx, dnsx, mapcidr and asnmap start separate tools that would need control of the server's Docker, which this template doesn't give the app. DNS, WHOIS, IP information, ASN, website and the API-key based enrichers do work.
  - q: Can I import my Maltego graphs into Flowsint?
    a: No, Flowsint 1.2.14 has no Maltego import. It imports entities from plain text or JSON files, so you can bring across lists of domains, IP addresses or emails and rebuild the links.
  - q: What server size do I need for Flowsint?
    a: A medium server with 2 GB of memory is enough to start Flowsint. Flowsint uses about 850 MB when idle, most of it for its graph database, and Cloudgate sets up the app, its background worker and its three databases together.
  - q: How do I back up self-hosted Flowsint?
    a: "Back up the PostgreSQL volume (flowsint-db-data), which holds accounts, cases and the encrypted vault, the Neo4j volume (flowsint-neo4j-data), which holds your graphs, and the Redis volume (flowsint-redis-data), and keep a copy of the MASTER_VAULT_KEY, AUTH_SECRET, POSTGRES_PASSWORD and NEO4J_PASSWORD variables. Without MASTER_VAULT_KEY, the API keys in the vault cannot be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/investigation-graph.webp
    alt: "The Flowsint graph for a case called Lookalike domain report: a list of 11 entities tagged domain, ip, asn, email, individual, organization, phone and website on the left, and on the canvas a lookalike domain linked to two IP addresses, an ASN, a billing email, the real bakery domain it imitates, its website and a company with a director, a phone number and a second domain"
    caption: "An investigation graph: a lookalike domain and everything linked to it."
  - src: screenshots/entity-details.webp
    alt: "The Flowsint graph with one domain selected, its relationships highlighted with labels such as RESOLVES_TO, HAS_MX, HAS_EMAIL, REGISTERED_BY and IMITATES, and a details panel with an Enrich button, Properties, Neighbors, Relations and Style tabs and a notes field"
    caption: "Select an entity to see its links, properties and notes, and to enrich it."
  - src: screenshots/enrichers.webp
    alt: "The Flowsint Select an enricher panel searched for who, listing domain_to_history, domain_to_whois and domain_to_whois_history, with Enrichers and Flows tabs and a Launch enricher button"
    caption: "Pick an enricher or a saved flow to run on the selected domain."
  - src: screenshots/analysis-notes.webp
    alt: "A Flowsint analysis called Who is behind the lookalike domain open in the rich-text editor, with a Findings so far heading and three short paragraphs on who registered the domain, a shared mail server and the next step"
    caption: "Write up your findings as an analysis inside the case."
---

Flowsint is a self-hosted, open-source OSINT investigation tool and a free alternative to Maltego: you map domains, IP addresses, email addresses, people and companies as a visual graph and run automated lookups that add what they find. Lookups, called enrichers, cover DNS, WHOIS, domain history, IP and ASN information, websites, usernames across social platforms and data breaches, and flows chain several of them into a search you can repeat.

The IT lead at a small company, for example, could investigate a lookalike domain that is emailing the company's customers: check who registered it, where it is hosted, which other domains share its mail server, and write the findings up for the hosting provider's abuse desk. Flowsint is meant for lawful, authorised investigations, and its makers publish responsible-use guidelines next to the licence.

Flowsint works in the browser. Many enrichers query outside services and need your own API key for them, which Flowsint keeps encrypted in its vault. In this template six enrichers that start separate scanning tools, such as subdomain discovery and port scans, don't run. [Flowsint vs Maltego](/compare/flowsint-vs-maltego/) compares price, lookups and hosting, and for quick one-off DNS and email checks without a graph, [Networking Toolbox](/templates/networking-toolbox/) runs them from your server.

Cloudgate installs Flowsint on your server with its databases and a secure web address. Create your account on the sign-up page; anyone who can reach the address can sign up, so share it with care.
