---
app: docat
vs: read-the-docs
vsUrl: https://about.readthedocs.com/
title: "DOCAT vs Read the Docs: price, builds, hosting"
description: "DOCAT vs Read the Docs: DOCAT is free and self-hosted and hosts every version of docs you build; Read the Docs builds from Git, with ads or a paid plan."
lede: "DOCAT or Read the Docs comes down to who builds and hosts your docs: DOCAT is free, open source and hosts docs you have already built on your own server, while Read the Docs builds them from your Git repository, free with ads for open source and from $50 a month for private docs. DOCAT suits teams with their own build pipeline. Read the Docs suits teams that want builds, search, previews and analytics handled for them."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Community free for open source, with ads; Business from $50 a month; Enterprise from $10,000 a year"
  - label: Hosting
    app: "On your own server"
    vs: "Read the Docs' cloud; its code is open, but it does not recommend running your own copy in production"
  - label: Source code
    app: "Open source, MIT"
    vs: "Open source, MIT"
  - label: Building docs
    app: "None: you build with MkDocs, Sphinx or any tool and upload a zip"
    vs: "Builds from GitHub, GitLab or Bitbucket on every push; direct upload also possible"
  - label: Versions
    app: "Every uploaded version side by side, a version menu, a latest tag, hide or delete old ones"
    vs: "Versions built from branches, tags or commits, plus pull request previews"
  - label: Search
    app: "Search by project name; your docs tool's own search works inside each version"
    vs: "Search across all your projects and versions"
  - label: Private docs
    app: "No: anyone with the address can read; changes need the admin sign-in"
    vs: "Private docs on Business plans, with GitHub, GitLab or Google sign-in"
  - label: Extras
    app: "Share links, project icons, favourites, an API"
    vs: "PDF and EPUB downloads, redirects, custom domains, page view and search analytics"
chooseApp:
  - "You want no ads and no monthly plan: DOCAT is free under the MIT licence, with no paid edition."
  - "You already build your docs in your own pipeline and only need somewhere to host every version."
  - "You want every product and every release on one address on a server you control."
  - "You use a docs tool of any kind: DOCAT hosts any static HTML, and PDFs open in the browser."
chooseVs:
  - "You want your docs built for you from Git on every push, with previews for each pull request."
  - "Readers need search across all your projects and versions, which DOCAT does not have."
  - "You need private docs that only signed-in people can read, which Read the Docs Business offers and DOCAT does not."
  - "You want PDF and EPUB downloads, redirects, custom domains and page view analytics without extra work."
  - "You would rather pay for a managed service with email support than look after a server."
moving: "DOCAT cannot import your Read the Docs projects, but it hosts the same output. Build each version you want to keep with the MkDocs or Sphinx setup you already use, zip the built HTML folder and upload it as a new version from DOCAT's upload form, signing in as admin with the password Cloudgate created. Tag the newest version as latest. Then add a step to your build pipeline that uploads each release with the docatl tool or one curl request. Read the Docs builds, search across projects, analytics, redirects and PDF or EPUB downloads do not carry over."
faq:
  - q: Is DOCAT better than Read the Docs?
    a: "DOCAT is better than Read the Docs for teams that already build their docs and want to host every version on their own server, with no ads and no monthly plan. Read the Docs is better for teams that want builds from Git, pull request previews, search across projects, private docs and analytics in one managed service."
  - q: Is DOCAT free?
    a: "Yes. DOCAT is free and open source under the MIT licence, with no paid edition, while Read the Docs is free only for open-source projects, with ads. To run DOCAT you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Read the Docs cost compared with DOCAT?
    a: "As of December 2026, Read the Docs Community is free for open-source docs with ads, and Read the Docs Business costs $50, $150 or $250 a month, billed monthly, with Enterprise from $10,000 a year. DOCAT has no licence fee; you pay only for the server it runs on."
  - q: Can I import my Read the Docs projects into DOCAT?
    a: "Not directly. DOCAT has no Read the Docs importer, but it hosts the same built HTML: build each version with your MkDocs or Sphinx setup, zip it and upload it to DOCAT as a version."
  - q: Does DOCAT build docs from Git like Read the Docs?
    a: "No. Read the Docs builds your docs from GitHub, GitLab or Bitbucket, while DOCAT only hosts docs you have already built. A build pipeline can upload each release to DOCAT with the docatl tool or a curl request."
  - q: Can I self-host Read the Docs instead?
    a: "The Read the Docs code is open source under the MIT licence, but its own install guide is for development and says it does not recommend that guide for a production instance. DOCAT is a single small app made to run on your own server."
sources:
  - title: Read the Docs pricing
    url: https://about.readthedocs.com/pricing/
  - title: Read the Docs features
    url: https://about.readthedocs.com/features/
  - title: Read the Docs private documentation
    url: https://docs.readthedocs.com/platform/stable/commercial/privacy-level.html
  - title: Read the Docs development install
    url: https://docs.readthedocs.com/dev/latest/install.html
  - title: Read the Docs licence
    url: https://github.com/readthedocs/readthedocs.org/blob/main/LICENSE
  - title: DOCAT on GitHub
    url: https://github.com/docat-org/docat
  - title: DOCAT getting started
    url: https://github.com/docat-org/docat/blob/main/doc/getting-started.md
  - title: docatl command-line tool
    url: https://github.com/docat-org/docatl
---

### DOCAT and Read the Docs pricing

As of December 2026, Read the Docs has two products:

- **Community**: free for open-source software. Docs are public and the hosting is paid for by ads.
- **Business**: Basic at $50 a month (2 concurrent builds), Advanced at $150 a month (4 builds, 5 custom domains, 30 days of analytics) and Pro at $250 a month (6 builds, 15 custom domains, Google sign-in, 90 days of analytics). Prices are billed monthly, with annual plans available, and every plan starts with a 30-day free trial.
- **Enterprise**: from $10,000 a year, adding SAML single sign-on, dedicated builders and a support SLA.

DOCAT has no licence fee and no paid edition. Your cost is the server, and DOCAT is one light app that serves files, so the smallest server is enough. The space it needs grows with the docs you upload.

### Building docs or only hosting them

This is the main difference. Read the Docs connects to GitHub, GitLab or Bitbucket and builds your docs with Sphinx, MkDocs, Docusaurus, VitePress and other tools each time you push. It builds a version for each branch or tag you choose and a preview for each pull request.

DOCAT does not write or build docs. You build them yourself, in your build pipeline or on your laptop, zip the HTML and upload it. The upside is that any tool works: MkDocs, Sphinx, mdBook or any static site, and PDFs open in the browser.

### Versions and search

Both keep every version online. In DOCAT each upload is a version of a project, readers switch versions from a menu on every page, and a `latest` tag makes one link always open the newest docs. You can hide old versions from the menu or delete them.

Read the Docs adds search across all your projects and versions. DOCAT searches only project names; the search built into your docs tool, such as MkDocs search, still works inside each version.

### Private docs and access

Read the Docs keeps private docs for its Business plans: private versions are seen only by people with permission, and others get a "not found" page. DOCAT has no per-reader access. Anyone with the address can read every project, while uploading, tagging and deleting ask for the admin sign-in. Use DOCAT for docs that anyone with the link may read.

### Hosting and source code

Both are open source under the MIT licence. Read the Docs runs its own cloud, and its install guide is meant for development, not production. DOCAT is made to run on your own server, so your docs stay with you, and you look after its updates and backups.
