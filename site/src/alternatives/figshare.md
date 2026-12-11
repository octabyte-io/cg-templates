---
apps:
  dspace:
    fit: "Holds datasets alongside papers, theses and reports, with a Dataset item type, any file format, Dublin Core metadata, deposit and review steps, access control down to single files with embargoes, full-text search and OAI-PMH for harvesters. Figshare is a polished hosted service built around research data, with DOIs for every item and file previews; DSpace runs on your own server, needs at least 4 GB of memory, and its DataCite or Crossref DOI registration must be set up with your own account, which this template does not do."
    import: no
moving: |
  DSpace has no importer for Figshare. Download your items and their metadata from Figshare, through its API or exports, and load them into DSpace with its batch import or a CSV of metadata, one collection at a time. Keep the DOIs your items already have by recording them in the metadata and pointing them at the new DSpace addresses through your DOI provider. Test with a small collection first, and set up DSpace's mail server so depositors get submission and review notices.
faq:
  - q: "Can DSpace hold research data like Figshare?"
    a: "Yes. DSpace stores files of any type and has a Dataset item type, with embargoes and access control down to single files. It does not preview as many data formats in the browser as Figshare."
  - q: "Does DSpace give items DOIs?"
    a: "It can, through DataCite or Crossref, once you set up your own account with them. This template does not set that up, so items start with permanent addresses on your own domain."
  - q: "Is DSpace free?"
    a: "Yes. DSpace is open source under the BSD licence, with no licence fee. You pay only for the server and the time to run it, or for a hosting provider."
---

Figshare for Institutions, from Digital Science, is a hosted repository where universities share their research data, papers and other outputs, with DOIs, file previews and usage statistics. Institutions pay for it with an annual licence.

Institutions look for an alternative to avoid the licence fee or to keep their repository on their own infrastructure. A self-hosted DSpace holds datasets as well as papers and theses in one repository, with deposit workflows and access control, at the cost of running the server and setting up DOI registration yourself.
