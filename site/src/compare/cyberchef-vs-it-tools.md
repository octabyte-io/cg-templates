---
app: cyberchef
vs: it-tools
vsName: IT-Tools
vsUrl: https://it-tools.tech
title: "CyberChef vs IT-Tools: which toolbox?"
description: "CyberChef vs IT-Tools: both are free, open-source browser toolboxes. CyberChef chains data operations into recipes; IT-Tools offers quick single-purpose tools."
lede: "CyberChef and IT-Tools are both free, open-source toolboxes you can host yourself, and the job decides between them: CyberChef chains more than 500 operations into recipes to decode, convert and analyse data, while IT-Tools is a set of 86 quick, single-purpose tools such as generators, converters and calculators. CyberChef suits security, IT and support teams digging into data. IT-Tools suits developers who want handy everyday utilities on one page."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay for the server"
    vs: "Free and open source, with no paid edition; you pay for the server"
  - label: Hosting
    app: "Self-hosted, or the public copy run by GCHQ"
    vs: "Self-hosted with Docker, or the public site it-tools.tech"
  - label: Source code
    app: "Apache-2.0, by GCHQ"
    vs: "GPL-3.0"
  - label: How it works
    app: "Drag operations into a recipe; each step feeds the next and the output updates as you type"
    vs: "Pick one tool from a list; each tool has its own page"
  - label: Number of tools
    app: "More than 500 operations"
    vs: "86 tools in 10 categories"
  - label: Strengths
    app: "Encoding, encryption, compression, hashing, parsing and automatic detection of encodings (Magic)"
    vs: "Generators, format converters, network calculators and developer cheat sheets"
  - label: Files
    app: "Load files of up to about 2 GB and save the output as a file"
    vs: "Some tools take a file, such as the Base64 file converter"
  - label: Saving and sharing
    app: "Save recipes in your browser; share a recipe and input as a link"
    vs: "Mark favourite tools"
chooseApp:
  - "You need several steps in a row, such as decode Base64, then decompress, then extract addresses."
  - "You work with encodings, ciphers, hashes or binary data and want Magic to spot the format for you."
  - "You want to save a recipe, step through it, or send it to a colleague as a link."
  - "You process whole files, up to about 2 GB in the browser."
chooseVs:
  - "You want quick single-purpose tools, such as a UUID, password or QR code generator, a crontab builder or a subnet calculator."
  - "You convert between JSON, YAML, TOML and XML or format SQL and XML for everyday development work."
  - "You want a short, friendly list of tools rather than hundreds of operations to search."
  - "You want cheat sheets such as Git commands, HTTP status codes and MIME types in the same place."
moving: "There is nothing to move: both tools keep no accounts or data on the server. Add CyberChef from the Cloudgate catalogue, share its address with your team, and rebuild your common tasks as recipes, then save them in your browser or bookmark the recipe links. IT-Tools has no Cloudgate template, so if your team uses both, keep IT-Tools wherever you run it today, or use the public site, for the single-purpose tools CyberChef does not have."
faq:
  - q: Is CyberChef better than IT-Tools?
    a: "CyberChef is better than IT-Tools for multi-step data work, such as decoding, decrypting, decompressing and analysing data in one recipe. IT-Tools is better for quick single-purpose jobs, such as generating a UUID or QR code, converting JSON to YAML or working out a subnet."
  - q: Is CyberChef free?
    a: "Yes. CyberChef is free and open source under the Apache 2.0 licence, made by GCHQ, with no paid edition, and IT-Tools is also free and open source, under GPL-3.0. To run CyberChef you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can CyberChef and IT-Tools run on my own server?
    a: "Yes. Both CyberChef and IT-Tools can be self-hosted, and both have a free public site as well. CyberChef is in the Cloudgate catalogue; IT-Tools publishes a Docker image you run yourself."
  - q: Does CyberChef send my data to the server?
    a: "No. CyberChef does all its work in your browser, so nothing you paste or load is sent to the web server, whether you use the public site or your own copy. IT-Tools's README does not say where its tools process data, so a self-hosted copy of IT-Tools is the safer choice for sensitive data."
  - q: Do I need both CyberChef and IT-Tools?
    a: "Some teams use both. CyberChef covers deep data work in recipes, and IT-Tools covers small everyday utilities such as generators, converters and calculators, so they overlap only in the basics, like Base64, hashes and URL encoding."
sources:
  - title: IT-Tools
    url: https://it-tools.tech
  - title: IT-Tools README
    url: https://github.com/CorentinTh/it-tools/blob/main/README.md
  - title: IT-Tools list of tools (source code)
    url: https://github.com/CorentinTh/it-tools/blob/main/src/tools/index.ts
  - title: IT-Tools licence
    url: https://github.com/CorentinTh/it-tools/blob/main/LICENSE
  - title: CyberChef README (v11.7.0)
    url: https://github.com/gchq/CyberChef/blob/v11.7.0/README.md
  - title: CyberChef licence (v11.7.0)
    url: https://github.com/gchq/CyberChef/blob/v11.7.0/LICENSE
  - title: CyberChef public site
    url: https://gchq.github.io/CyberChef/
---

### CyberChef and IT-Tools pricing

Neither tool costs anything. CyberChef is free and open source under the Apache 2.0 licence, made by GCHQ, the UK's intelligence and security agency, with no paid edition. IT-Tools is free and open source under GPL-3.0, with no paid edition either. Both have a free public site, so as of December 2026 the only cost of running your own copy is a small server.

Teams self-host either one so they have an address they control and a copy that does not depend on a public website, which also fits company rules about where data may be pasted.

### Recipes against single tools

CyberChef works as a chain. You drag operations such as From Base64, Gunzip or AES Decrypt into a recipe, each step feeds the next, and the output updates as you type. You can pause at any step and run the recipe one step at a time, and Magic tries to detect which encodings your data is in.

IT-Tools is a list of separate tools, each on its own page, grouped into 10 categories: crypto, converters, web, images and videos, development, network, math, measurement, text and data. You pick a tool, fill it in and copy the result.

### What each does best

CyberChef is strongest on data analysis: encoding and decoding, encryption, compression, hashing, parsing network data, timestamps and text extraction, on pasted text or whole files of up to about 2 GB.

IT-Tools is strongest on quick everyday jobs:

- **Generators**: tokens, UUIDs and ULIDs, bcrypt hashes, RSA key pairs, QR codes and Wi-Fi QR codes.
- **Converters**: JSON, YAML, TOML and XML, dates and times, number bases, colours and Markdown to HTML.
- **Development helpers**: a crontab builder, a `docker run` to Docker Compose converter, a regex tester, SQL and XML formatters and a chmod calculator.
- **Network**: an IPv4 subnet calculator, MAC address lookup and IPv6 ULA generator.
- **Cheat sheets**: Git commands, HTTP status codes and MIME types.

The two overlap on the basics, such as Base64, hashes, URL encoding and JWT decoding.

### Saving, sharing and privacy

CyberChef has no accounts. You save a recipe in your browser, and the page address holds the recipe and input, so you can bookmark it or send it to a colleague. Everything runs in the browser, so what you paste is not sent to the server.

IT-Tools has no accounts either; you can mark favourite tools for quick access.
