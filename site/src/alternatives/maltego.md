---
apps:
  flowsint:
    fit: "Does Maltego's core job in the browser: you put domains, IP addresses, emails, phone numbers, people, organisations and crypto wallets on a graph, link them, and run over 30 automated lookups, called enrichers, such as DNS, WHOIS, IP and ASN information, username searches and data-breach checks. Flows chain lookups so you can re-run a search, and cases and notes stay on your own server. Maltego is more mature, with far more ready-made lookups and data partners; many Flowsint lookups need an API key from another service, and it cannot open Maltego graphs."
    import: no
moving: |
  Flowsint cannot open Maltego graphs, so start your next case in Flowsint rather than moving old ones. Create your account on the sign-up page, then add API keys in the vault for the lookup services you already pay for, such as WhoisXML, Whoxy or DeHashed, since many enrichers need one. To bring across what you already know, copy the entities you need from Maltego into a text or JSON file and import it into Flowsint, one domain, IP address or email per line, then rebuild the links and run the lookups again. Keep Maltego for any lookups Flowsint does not have.
faq:
  - q: "Can Flowsint open my Maltego graphs?"
    a: "No. Flowsint has no Maltego import. It imports entities from plain text or JSON files, so you can bring across lists of domains, IP addresses or emails and rebuild the links."
  - q: "Does Flowsint have as many lookups as Maltego's transforms?"
    a: "No. Flowsint has over 30 enrichers, covering DNS, WHOIS, domain history, IP and ASN information, websites, usernames and data breaches, far fewer than Maltego's transform hub. You can add your own enricher templates, which are in beta."
  - q: "Do Flowsint's lookups cost anything?"
    a: "Flowsint itself is free. Some enrichers use third-party services such as WhoisXML, Whoxy or DeHashed, which need your own API key and may charge for it."
  - q: "Is Flowsint a desktop app like Maltego?"
    a: "No. Self-hosted Flowsint runs in the browser on your own server, so your team opens cases from any computer and every case stays on that server."
---

Maltego is a link-analysis tool for OSINT and cyber investigations: analysts put people, companies, domains and IP addresses on a graph and run transforms, automated lookups that pull in related data from Maltego's hub and data partners. Its free plan caps the results each lookup returns and the credits you get each month, and its professional and enterprise plans are sold as paid licences.

Investigators, journalists and small security teams look for a Maltego alternative when the paid plans cost more than they can justify, or when case data should stay on a server they control. Self-hosted Flowsint maps the same kinds of entities on a graph in the browser and runs automated lookups that add what they find, free and open source. It is a younger project with fewer lookups, and it is meant for lawful, authorised investigations.
