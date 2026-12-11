---
apps:
  dspace:
    fit: "Does the same core job: communities and collections for each school or series, a submission form with review steps, Dublin Core metadata, any file type, access control down to single files with embargoes, full-text search, usage statistics, and OAI-PMH and pages built for Google Scholar so your work can be found. Digital Commons is hosted and supported for you and includes journal publishing; DSpace is run on your own server, needs at least 4 GB of memory, and pairs with Open Journal Systems for journals. This template does not register handles or DOIs, so items get permanent addresses on your own domain."
    import: partly
moving: |
  There is no one-click importer from Digital Commons. Export your records, for example by harvesting them over OAI-PMH or from a spreadsheet export, then load them into DSpace with its batch import or a CSV of metadata, matching Digital Commons series to DSpace communities and collections. Move the files with the records, test a small collection first, and check that each item kept its author, date and licence. Add redirects from your old Digital Commons addresses to the new DSpace items so links and citations keep working, and give it time for Google Scholar to pick up the new addresses. Set up your mail server in DSpace so password resets and submission notices go out.
faq:
  - q: "Can I move my repository from Digital Commons to DSpace?"
    a: "Yes, but not in one click. Institutions that have moved export their records, for example over OAI-PMH, and load them with DSpace's batch import or CSV metadata import, then redirect the old addresses."
  - q: "Does DSpace publish journals like Digital Commons?"
    a: "No. DSpace is a repository for papers, theses and data. To run peer-reviewed journals, pair it with Open Journal Systems."
  - q: "Will Google Scholar index a DSpace repository?"
    a: "Yes. DSpace is built with Google Scholar indexing in mind and shares its records over OAI-PMH with harvesters, so your items can appear in Google Scholar and open access search services."
  - q: "Who runs DSpace if we leave Digital Commons?"
    a: "You do, or a hosting provider. DSpace is free software led by Lyrasis, so there is no vendor support included; your team or a paid DSpace service provider looks after updates, backups and the server."
---

Digital Commons is a hosted institutional repository from bepress, part of Elsevier since 2017. Colleges and universities use it to publish their research, theses and journals online, with hosting and support included in a yearly subscription.

Institutions look for an alternative because of the subscription cost and because their repository's software and data sit with a commercial publisher. DSpace is the open-source repository software many universities use instead: you run it on your own server, with no subscription, and keep full control of the records, files and addresses, in exchange for looking after the server yourself.
