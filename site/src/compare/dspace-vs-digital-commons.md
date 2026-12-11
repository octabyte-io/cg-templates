---
app: dspace
vs: digital-commons
vsUrl: https://www.elsevier.com/products/digital-commons
title: "DSpace vs Digital Commons: cost and hosting"
description: "DSpace vs Digital Commons: DSpace is free, open-source repository software you host; Digital Commons is a hosted subscription. Compare cost and features."
lede: "DSpace or Digital Commons comes down to who runs the repository: DSpace is free, open-source software you run on your own server, while Digital Commons is a hosted subscription from Elsevier with support, updates and journal publishing included. DSpace suits libraries that want to own their repository and have someone to look after a server. Digital Commons suits institutions that want a managed service and a vendor to call."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Yearly subscription; no prices published, quotes from Elsevier's sales team"
  - label: Hosting
    app: "On your own server, or with a paid DSpace hosting provider"
    vs: "Hosted by Elsevier only, with automatic updates and over 99.9% uptime"
  - label: Source code
    app: "Open source, BSD-3-Clause"
    vs: "Proprietary"
  - label: Deposits and review
    app: "Submission form, save for later, and review steps before an item goes live"
    vs: "Customisable submit form, batch upload, editorial workflows and peer review tools"
  - label: Discovery
    app: "Full-text search, OAI-PMH feed and pages built for Google Scholar"
    vs: "OAI-PMH 2.0 feed, search engine optimisation and Google Scholar indexing"
  - label: Journal publishing
    app: "Not built in; pair it with Open Journal Systems"
    vs: "Journals module for open access journals, with peer review"
  - label: DOIs
    app: "DataCite and Crossref integrations you set up yourself; not set up in this install"
    vs: "Shows DOIs for any item; DOI registration support for some journals"
  - label: Support
    app: "Community mailing lists and docs, or a paid service provider"
    vs: "Vendor support, usually within one business day, plus training"
chooseApp:
  - "You want no subscription: DSpace is free, open-source software with no paid edition."
  - "You want your records and files on a server you control, in standard Dublin Core metadata."
  - "You want full control over collections, workflows, access rules, embargoes and the look of the home page."
  - "You want the software many university repositories already run, with a large open community behind it."
chooseVs:
  - "You have no one to run a server: Elsevier hosts Digital Commons, applies updates and states over 99.9% uptime."
  - "You want vendor support that usually answers within one business day, with training and certification courses for repository managers."
  - "You publish open access journals and want them in the same platform as the repository, with peer review tools."
  - "You want exhibits, a research data module and a readership dashboard that shows which organisations and regions use your work, without adding other software."
moving: "There is no one-click importer from Digital Commons to DSpace. Export your records first: Digital Commons offers batch export from its batch upload tools, an OAI-PMH feed with Dublin Core and qualified Dublin Core, and an outbound API. Then load the records and their files into DSpace with its batch import or a CSV of metadata, mapping each Digital Commons series to a DSpace community or collection. Test one small collection first and check that authors, dates and licences came across. Journals do not move into DSpace; run them in Open Journal Systems instead. Readership history stays behind. Redirect your old Digital Commons addresses to the new DSpace items so links and citations keep working, and expect Google Scholar to take some time to pick up the new addresses."
faq:
  - q: Is DSpace better than Digital Commons?
    a: "DSpace is better than Digital Commons for an institution that wants a free repository it owns and runs on its own server. Digital Commons is better for an institution that wants Elsevier to host the repository, give support and publish its journals for a yearly fee."
  - q: Is DSpace free?
    a: "Yes. DSpace is free, open-source software under the BSD-3-Clause licence, with no paid edition, while Digital Commons is a paid subscription. To run DSpace you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Digital Commons cost compared with DSpace?
    a: "As of December 2026, Elsevier publishes no prices for Digital Commons; its product page asks you to contact the sales team for a quote on the yearly subscription. DSpace has no licence fee, so its cost is the server and the staff time to run it."
  - q: Can I move my repository from Digital Commons to DSpace?
    a: "Yes, but not in one click. You export your Digital Commons records through batch export, OAI-PMH or its API, load them into DSpace with batch import or a CSV of metadata, and redirect the old addresses to the new DSpace items."
  - q: Does DSpace publish journals like Digital Commons?
    a: "No. DSpace is a repository for papers, theses and data, while Digital Commons includes a journals module. Libraries that move from Digital Commons to DSpace usually run their journals in Open Journal Systems."
  - q: Do DSpace and Digital Commons both work with Google Scholar?
    a: "Yes. DSpace and Digital Commons both build item pages for Google Scholar and share their records over OAI-PMH with harvesters. A DSpace repository needs a public web address on your own domain, and indexing is always up to Google."
sources:
  - title: Digital Commons (Elsevier)
    url: https://www.elsevier.com/products/digital-commons
  - title: Digital Commons and OAI-PMH
    url: https://digitalcommons.elsevier.com/integration-preservation/digital-commons-and-oai-pmh
  - title: Digital Commons digital object identifiers
    url: https://digitalcommons.elsevier.com/managing-submissions-publishing/digital-object-identifiers
  - title: Digital Commons outbound API
    url: https://digitalcommons.elsevier.com/integration-preservation/digital-commons-api-getting-started
  - title: Digital Commons on Wikipedia
    url: https://en.wikipedia.org/wiki/Digital_Commons_(Elsevier)
  - title: DSpace README
    url: https://raw.githubusercontent.com/DSpace/DSpace/dspace-10.1/README.md
  - title: DSpace licence
    url: https://raw.githubusercontent.com/DSpace/DSpace/dspace-10.1/LICENSE
  - title: DSpace on Wikipedia
    url: https://en.wikipedia.org/wiki/DSpace
  - title: University of Tennessee moves from Digital Commons to DSpace
    url: https://dspace.org/?p=234807
---

### DSpace and Digital Commons pricing

As of December 2026, Elsevier publishes no prices for Digital Commons. Its product page asks you to contact the sales team, and the service is sold as a yearly subscription that includes hosting, updates and support.

DSpace has no licence fee and no paid edition. Your costs are the server and the time to look after it. DSpace runs a database and a search engine next to the app, so it needs a large server: at least 4 GB of memory, with 8 GB more comfortable for a busy repository, plus disk for your files. If you would rather not run it, some companies sell DSpace hosting and support.

### Hosting and support

Digital Commons is a hosted service only. Elsevier runs it on its cloud platform, states over 99.9% uptime, applies updates for you and offers support that usually answers within one business day, along with training and certification courses for repository managers. Elsevier has owned it since buying bepress in 2017.

DSpace runs on a server you choose, so the records, files and web addresses stay with you. The trade-off is that your team, or a paid provider, handles updates, backups and the server. Help comes from DSpace's community mailing lists and documentation, not a vendor.

### Repository features side by side

Both tools do the core job of an institutional repository:

- **Organising content.** DSpace groups items into communities, such as schools, and collections inside them; Digital Commons hosts the repository, journals and exhibits on one site.
- **Deposits.** Both have a submission form and batch upload. DSpace adds review steps before an item goes live; Digital Commons has editorial workflows and peer review tools.
- **Access.** Both let you restrict content and set embargoes. DSpace sets access down to single files and groups.
- **Discovery.** Both have an OAI-PMH feed for harvesters and pages built for Google Scholar. DSpace also searches the full text inside files.
- **Statistics.** DSpace has views and downloads in its statistics pages. Digital Commons has an author dashboard and a dashboard showing which organisations and regions read your work.

### What Digital Commons has that DSpace lacks

- **Journal publishing.** Digital Commons has a journals module for open access journals. DSpace does not publish journals; libraries pair it with Open Journal Systems.
- **Exhibits and data.** Digital Commons adds exhibits for virtual collections and a module for research data. DSpace stores datasets as items, without a separate exhibit tool.
- **Managed service.** Hosting, updates and support come with the subscription.

### What this DSpace install leaves out

Cloudgate's DSpace template gives every item a permanent address on your own domain, but it does not register handle.net handles or DOIs, set up email, or add country-level statistics. DSpace can do these with extra setup. The DSpace project itself says it has no production-ready Docker images, so plan your own updates and backups.
