---
app: networking-toolbox
vs: mxtoolbox
vsUrl: https://mxtoolbox.com
title: "Networking Toolbox vs MxToolbox: lookups, price"
description: "Networking Toolbox vs MxToolbox: free, open-source network lookups on your own server against a public site with paid email monitoring. Compare tools and price."
lede: "Networking Toolbox or MxToolbox comes down to one-off checks against monitoring: Networking Toolbox is free, open source and runs DNS, blacklist, SPF, DMARC and mail TLS checks from your own server with no account, while MxToolbox is a public website that sells email monitoring and alerts from $129 a month. Networking Toolbox suits IT admins who want private lookups and subnet calculators. MxToolbox suits teams that need their domains and mail watched around the clock."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for a small server"
    vs: "Free lookups; Delivery Center $129 and Delivery Center Plus $399 a month"
  - label: Hosting
    app: "On your own server, at your own address"
    vs: "MxToolbox's website and cloud service"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Account
    app: "None: open the address and use any tool"
    vs: "Lookups on the website; an account for monitoring, API keys and paid plans"
  - label: DNS and email lookups
    app: "DNS, reverse DNS, propagation, DNSSEC, blacklist, MX health, SPF, DMARC and mail TLS checks"
    vs: "MX, DNS, blacklist, SPF, DKIM, DMARC, BIMI, MTA-STS, SMTP test, header analyzer and domain health"
  - label: Monitoring and alerts
    app: "None; it checks only when you ask"
    vs: "Weekly blacklist monitoring for one domain free; hourly monitoring and mail flow monitoring on paid plans"
  - label: Subnet and IP tools
    app: "IPv4 and IPv6 subnet, VLSM and supernet calculators, CIDR tools, IP and MAC converters, DHCP option builders"
    vs: "A subnet calculator next to the lookups"
  - label: API
    app: "Free REST API with no key and no quota, on your own address"
    vs: "REST API with a small daily DNS quota free; paid plans raise quotas and add network and monitor queries"
chooseApp:
  - "You want the everyday lookups without an account, and without typing the domains you check into a public site."
  - "You also plan networks: subnet, VLSM and CIDR calculators, IP and MAC converters and DHCP option builders sit next to the lookups."
  - "You want builders for SPF, DMARC, CAA, SRV and TLSA records and DKIM keys in the same place as the checks."
  - "Your scripts need an API with no key and no daily quota."
  - "You want an open-source tool (MIT) with no paid tier and nothing to buy later."
chooseVs:
  - "You need your domains watched over time: MxToolbox monitors blacklists, and its paid plans add hourly monitoring, mail flow monitoring and alerts. Networking Toolbox has none of that."
  - "You work on email delivery: Delivery Center plans add inbox placement tests, DMARC delivery reports, complaint reporting, BIMI management and domain impersonation protection."
  - "You want an email header analyzer or bulk lookups, which MxToolbox lists and Networking Toolbox does not."
  - "You want lookups from a well-known public service instead of running and securing a server yourself."
moving: "There is nothing to export from MxToolbox and nothing to import: Networking Toolbox keeps no accounts or saved checks, and its settings and bookmarks live in each person's browser. Deploy it, open its address, run the lookups you used on MxToolbox and bookmark the ones you use most so they are pinned to the home page. Scripts that call the MxToolbox API need rewriting against Networking Toolbox's own API, which covers the calculators and lookups but not monitors. If you rely on MxToolbox monitoring or Delivery Center reports, keep that service for those jobs, because Networking Toolbox only checks when you ask."
faq:
  - q: Is Networking Toolbox better than MxToolbox?
    a: "Networking Toolbox is better than MxToolbox for private, one-off checks: it runs DNS, blacklist, SPF, DMARC and mail TLS lookups on your own server with no account, and adds subnet calculators and DNS record builders. MxToolbox is better when you need ongoing monitoring, alerts and email delivery reports."
  - q: Is Networking Toolbox free?
    a: "Yes. Networking Toolbox is free and open source under the MIT licence, with no paid edition, while MxToolbox charges for monitoring and Delivery Center plans. To run Networking Toolbox you need Cloudgate and a server, which hosted Cloudgate can provide; a very small server is enough."
  - q: How much does MxToolbox cost?
    a: "As of December 2026, MxToolbox lookups on its website are free, and its free plan includes weekly blacklist monitoring for one domain. Delivery Center costs $129 a month and Delivery Center Plus $399 a month, each for five domains. Networking Toolbox has no plans or fees."
  - q: Can Networking Toolbox monitor my domains like MxToolbox?
    a: "No. Networking Toolbox runs a check only when you ask, with no schedules, history or alerts. MxToolbox monitors blacklists and, on paid plans, mail flow, so keep MxToolbox or another monitoring service if you need alerts."
  - q: Is there a self-hosted MxToolbox?
    a: "MxToolbox runs only as its own website and cloud service. Networking Toolbox is a self-hosted alternative for the one-off lookups: DNS, reverse DNS, propagation, blacklist, MX health, SPF, DMARC and mail TLS checks run from your server."
  - q: Do Networking Toolbox lookups give the same results as MxToolbox?
    a: "Networking Toolbox and MxToolbox usually agree on records such as MX, SPF and DMARC, which are the same wherever you ask. Networking Toolbox makes its lookups from your own server, so results that depend on location, such as DNS propagation, show the internet as your server sees it, and MxToolbox shows it from its own network."
sources:
  - title: MxToolbox pricing
    url: https://mxtoolbox.com/c/products/pricing
  - title: MxToolbox network tools
    url: https://mxtoolbox.com/NetworkTools.aspx
  - title: MxToolbox REST API
    url: https://mxtoolbox.com/restapi.aspx
  - title: Networking Toolbox on GitHub
    url: https://github.com/Lissy93/networking-toolbox
  - title: Networking Toolbox API docs
    url: https://github.com/Lissy93/networking-toolbox/blob/main/.github/docs/api.md
  - title: Networking Toolbox lookups
    url: https://networking-toolbox.as93.net/diagnostics
---

### Networking Toolbox and MxToolbox pricing

As of December 2026, MxToolbox's pricing page shows three plans, priced by the month:

- **Free**: $0, with weekly blacklist monitoring for one domain.
- **Delivery Center**: $129 a month for five domains and 500,000 email messages, with 30 inbox placement tests a month, DMARC delivery reports, blacklist and mail flow monitoring, BIMI management and domain impersonation protection.
- **Delivery Center Plus**: $399 a month for five domains and 5,000,000 messages, with 100 inbox placement tests a month, SPF flattening and advanced threat tools.

The lookups on the MxToolbox website itself cost nothing. Its REST API gives free accounts a small daily quota of DNS requests; paid plans raise the quotas and add network lookups and monitor queries.

Networking Toolbox has no plans, quotas or licence fee. It is MIT-licensed, needs no database, and runs on a very small server, which is your only cost.

### DNS and email lookups in each tool

Both cover the checks an admin runs when email goes missing or a domain misbehaves. Networking Toolbox has DNS lookup, reverse DNS, DNS propagation, DNS trace and DNSSEC validation, a blacklist checker, SPF evaluation and SPF flattening, DMARC checks, MX health, SMTP TLS and greylisting tests, along with HTTP header, TLS certificate, TCP port, service banner, ASN, BGP and RDAP lookups (RDAP is the successor to whois).

MxToolbox lists a longer set of email tools: lookups for MX, TXT, SPF, DKIM, DMARC, BIMI, MTA-STS and many other record types, an SMTP test on port 25, an email header analyzer, domain health and email health reports, whois, ping, traceroute and bulk lookups.

### What MxToolbox has that Networking Toolbox lacks

- **Monitoring and alerts.** MxToolbox watches blacklists for you, weekly on the free plan and hourly on paid plans, with mail flow monitoring. Networking Toolbox checks only when someone opens a tool.
- **Email delivery reports.** Delivery Center adds inbox placement tests, DMARC delivery reports, complaint reporting and domain impersonation protection.
- **A few tools.** An email header analyzer and bulk lookups are on MxToolbox's tools page and not in Networking Toolbox's list.

### What Networking Toolbox adds

Networking Toolbox is also a set of network calculators, which MxToolbox covers with a single subnet calculator:

- IPv4 and IPv6 subnet calculators, a VLSM calculator, a supernet calculator and a subnet planner.
- CIDR tools to convert, split, summarize and compare ranges and find gaps.
- IP and MAC address converters, with the maker of a MAC address looked up.
- Builders for SPF, DMARC, CAA, SRV and TLSA records, DKIM keys and DHCP options such as Option 43.
- A short networking reference on common subnets, private ranges, ports and IPv6 address types.

Its REST API does the same calculations as the web pages and needs no API key.

### Hosting and privacy: your server or a public site

MxToolbox is a public website: the domains and addresses you check go to MxToolbox, and its lookups come from its network. Networking Toolbox runs at your own address, keeps no data on the server, and Cloudgate's copy turns off the visitor statistics it sends to its author by default. Its lookups go from your server straight to the names you enter.

The trade-off is that Networking Toolbox has no sign-in, so anyone with its address can use it, including lookups from your server. Keep the address to your team, or put a sign-in in front of it.
