---
tagline: Subnet calculators, DNS tools and network lookups on your own server.
category: developer-tools
alternativeTo: [mxtoolbox]
ease: easy
easeNote: There is nothing to set up and no account to create; open the address and pick a tool.
license: MIT
goodFor: IT admins and network engineers who want subnet calculators and DNS lookups in one private toolbox
features:
  - title: Plan subnets
    text: Work out IPv4 and IPv6 subnets, split a network for several teams with the VLSM calculator, and plan or merge address ranges.
  - title: Convert CIDR and IP addresses
    text: Turn CIDR into subnet masks, summarize or split ranges, find gaps, and convert IP and MAC addresses, with the maker of a MAC address looked up for you.
  - title: Look up and check domains
    text: Run DNS lookups, reverse DNS, propagation and DNSSEC checks, blacklist checks, and HTTP, TLS certificate and RDAP lookups from your server.
  - title: Check email settings
    text: Test a domain's SPF, DMARC and MX records and its mail server's TLS when email goes missing or lands in spam.
  - title: Build DNS and DHCP records
    text: Generate SPF, DMARC, CAA, SRV and TLSA records, DKIM keys, and DHCP options such as Option 43 for wireless controllers.
  - title: Look things up in the reference
    text: Short guides to common subnets, reserved and private ranges, ports, IPv6 address types and more.
  - title: Make it your own
    text: Bookmark the tools you use most, search with Ctrl+K, switch to dark mode and change the title, colours and layout.
  - title: Call it from scripts
    text: A free REST API does the same calculations as the web pages, with no API key.
switching:
  gain:
    - Your own private toolbox, with no ads and no account to make
    - Subnet, CIDR and IP address calculators sit next to the DNS and email lookups in one place
    - DNS and DHCP record builders and a networking reference, which lookup sites don't offer
    - A free API on your own address for scripts and other tools
  different:
    - One-off checks only, with no monitoring, schedules or alerts when a domain lands on a blacklist
    - Lookups run from your server, so results show the internet as your server sees it
    - No sign-in, so anyone with the address can use the tools, including lookups from your server
    - English only
faq:
  - q: Is Networking Toolbox free?
    a: Yes, Networking Toolbox is free and open source under the MIT licence, made by Alicia Sykes. There is no paid edition; you pay only for your server, and a very small one is enough.
  - q: Is Networking Toolbox a good MxToolbox alternative?
    a: Yes, for one-off checks. Networking Toolbox runs DNS lookups, blacklist checks, MX health, SPF and DMARC checks and mail TLS tests on your own server, and adds subnet calculators and record builders. It does not watch your domains over time or send alerts, which MxToolbox's paid monitoring does.
  - q: Do I need to sign in to Networking Toolbox?
    a: No, Networking Toolbox has no accounts. Anyone who opens the address can use every tool, so keep the address to your team if you don't want others running lookups from your server.
  - q: Where are my settings and bookmarks kept?
    a: Networking Toolbox keeps settings and bookmarks in each person's own browser. The server keeps no data, so there is nothing on it to back up, and Cloudgate's copy turns off the visitor statistics the app sends to its author by default.
  - q: Where do the lookups come from?
    a: From your server. Networking Toolbox makes DNS, email, HTTP, TLS and other live lookups from the server it runs on to the names and addresses you enter. The calculators and record builders need no outside lookup.
  - q: Does Networking Toolbox have an API?
    a: Yes, Networking Toolbox has a free REST API that returns JSON and needs no API key. It does the same subnet, CIDR, IP address and DNS calculations as the web pages, at your own address.
  - q: Does it work on a phone or offline?
    a: Yes, Networking Toolbox's pages are made for phones as well as computers, and tools you bookmark stay available offline. Live lookups still need a connection to your server.
screenshots:
  - src: screenshots/homepage.webp
    alt: "Networking Toolbox home page with a menu of Subnetting, CIDR, IP Tools, DNS Tools, DHCP, Lookups and Ref, six featured tool cards such as IPv4 Subnet Calculator, CIDR to Mask and MAC Address Converter, and panels listing 44 lookups and 5 subnetting tools"
    caption: "Every tool is one click from the home page, grouped by job."
  - src: screenshots/vlsm-calculator.webp
    alt: "Networking Toolbox VLSM Calculator splitting 10.20.0.0/24 into three subnets: Office staff needing 50 hosts gets 10.20.0.0/26, Guest Wi-Fi needing 30 gets 10.20.0.64/27, and Cameras and printers needing 10 gets 10.20.0.96/28, with masks, 84.9% efficiency and the next free network 10.20.0.112"
    caption: "Split one network into right-sized subnets for staff, guests and devices."
  - src: screenshots/ipv4-subnet-calculator.webp
    alt: "Networking Toolbox Subnet Calculator for 10.20.0.0/22 showing network address 10.20.0.0, broadcast 10.20.3.255, wildcard mask 0.0.3.255, 1,024 total and 1,022 usable hosts, first host 10.20.0.1, last host 10.20.3.254 and the addresses in binary"
    caption: "Type a network in CIDR form and see its range, masks and host count straight away."
---

Self-hosted Networking Toolbox is a free, open-source web app of network tools for sysadmins, run on your own server: subnet and CIDR calculators, IP address converters, DNS and DHCP record builders, and live DNS, email and website lookups. It is a private alternative to lookup sites such as MxToolbox and the many online subnet calculators, made by Alicia Sykes.

An IT person at a small firm, for example, could split one office network into subnets for staff, guest Wi-Fi and cameras with the VLSM calculator, then check that a new mail domain's SPF and DMARC records are right before the first newsletter goes out, all from one bookmarked address.

The calculators and builders answer as you type. Live lookups, such as DNS propagation, blacklist and TLS certificate checks, run from your server. There are no accounts: bookmarks and settings stay in each person's browser, and a free API lets scripts use the same tools. [Networking Toolbox vs MxToolbox](/compare/networking-toolbox-vs-mxtoolbox/) compares the lookups and price, and to keep a record of the subnets you plan, [phpIPAM](/templates/phpipam/) and [NetBox](/templates/netbox/) track your IP addresses.

Cloudgate installs Networking Toolbox on a server Cloudgate provides or one you connect and gives it a secure web address. There is no sign-in, so anyone with the address can use it.
