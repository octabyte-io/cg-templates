---
apps:
  networking-toolbox:
    fit: "Runs the same one-off checks as MxToolbox's free lookups, DNS lookups, reverse DNS, DNS propagation, blacklist checks, MX health, SPF and DMARC checks and mail TLS tests, from your own server with no account, and adds subnet and CIDR calculators, DNS record builders and a free API. It checks only when you ask: there is no monitoring, scheduled check or alert like MxToolbox's monitoring plans."
    import: no
moving: |
  There is nothing to move: Networking Toolbox has no accounts, settings to copy or saved checks to import. Open its address and run the same lookups you used on MxToolbox, and bookmark the tools you use most so they are pinned to the home page. If you relied on MxToolbox to watch your domains and email you when something breaks, keep a monitoring service for that part, because Networking Toolbox only checks when you ask.
faq:
  - q: "Can Networking Toolbox monitor my domains like MxToolbox?"
    a: "No. Networking Toolbox runs one-off checks when you ask, with no schedules, history or alerts. For blacklist or DNS monitoring with alerts, keep a monitoring service alongside it."
  - q: "Which MxToolbox lookups does Networking Toolbox have?"
    a: "DNS lookup, reverse DNS, DNS propagation, blacklist checker, MX health, SPF and DMARC checks and mail TLS tests, as well as HTTP header, TLS certificate, port and RDAP lookups. It also has subnet calculators and builders for SPF, DMARC and other DNS records."
  - q: "Where do Networking Toolbox's lookups come from?"
    a: "From your own server. Lookups run from the server's network, so results such as DNS propagation reflect where that server is."
  - q: "Do I need an account to use Networking Toolbox?"
    a: "No. There is no sign-in, so anyone with the address can use it. Keep the address private, or put a sign-in in front of it."
---

MxToolbox is a website of free network and email lookups, such as MX records, DNS, blacklist checks and SPF and DMARC checks, that IT teams use to check a domain or a mail server. Its free plan adds weekly blacklist monitoring for one domain; fuller monitoring, bulk lookups and API access are sold in paid plans.

People look for an MxToolbox alternative when they run these checks every day and want them without an account and without sending the domains they check to a public site. Self-hosted Networking Toolbox puts DNS, email and website lookups next to subnet calculators and DNS record builders on an address of your own, free and open source, though it has no monitoring or alerts.
