---
app: papermerge
vs: docuware
vsUrl: https://start.docuware.com
title: "Papermerge vs DocuWare: price and features"
description: "Papermerge vs DocuWare: Papermerge is a free, open-source archive of folders and OCR scans on your own server; DocuWare is a paid system with approvals."
lede: "Papermerge or DocuWare comes down to how much process you need: Papermerge DMS is a free, open-source archive on your own server that reads your scans with OCR and files them in folders, while DocuWare is a paid business system with approval workflows, e-signatures and vendor support. Papermerge suits households and small offices that want paperwork searchable in folders they arrange. DocuWare suits businesses that route invoices through approvals and connect to ERP systems."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid self-hosted edition; you pay only for the server"
    vs: "DocuWare says Cloud typically costs $30 to $125 or more per user a month, billed yearly; quotes come from sales or a partner"
  - label: Hosting
    app: "On your own server; Papermerge Cloud is a separate paid service with its own code"
    vs: "DocuWare Cloud on Microsoft Azure, or on-premises with a perpetual licence"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Getting documents in
    app: "Browser upload, the REST API or a command-line tool that imports whole folders; no email or watched-folder import"
    vs: "Any scanner, email accounts, Windows folders, print streams, web forms, Outlook and Teams"
  - label: Filing
    app: "Folders you arrange, coloured tags, categories with custom fields, and path templates that file by category"
    vs: "File cabinets with index fields; AI intelligent indexing proposes values and learns from corrections"
  - label: Workflows
    app: "No approval workflows"
    vs: "Drag-and-drop Workflow Manager with multi-step approvals, deadlines, stamps and ready-made invoice workflows"
  - label: E-signatures
    app: "None"
    vs: "Signing in workflows through trust providers such as DocuSign or Validated ID"
  - label: Mobile apps
    app: "A web app that works in any browser, including a phone's"
    vs: "Official iPhone and Android apps"
chooseApp:
  - "You want no subscription: Papermerge DMS is free and open source, with no locked features in the self-hosted app."
  - "You like to file documents in folders, with a desktop-like web app, drag and drop and two panels side by side."
  - "You want categories such as Invoice or Contract with your own fields, such as total, supplier and date, shown as a sortable table."
  - "You want your scans, their OCR text and the search index on your own server."
  - "You run a household, a freelance business or a small office, and do not need approvals or signatures."
chooseVs:
  - "Invoices and contracts need sign-off: DocuWare has multi-step approval workflows, and Papermerge does not."
  - "You need e-signatures or automatic deletion rules for compliance."
  - "You want documents to arrive by themselves from email, scanners, Outlook or Teams, with AI that fills in index fields."
  - "Your staff work from phones with an official app, and you want vendor support behind it."
  - "You connect documents to SAP or another ERP system, or want a partner to set the system up for you."
moving: "Papermerge has no DocuWare importer. Export your documents from DocuWare as files, then set up your categories and custom fields in Papermerge first, so they match the DocuWare index fields you rely on, and add path templates if you want documents filed into folders by category. Bring the files in through the browser upload, the REST API, or Papermerge's command-line tool, which imports a whole folder and keeps its folder structure. Papermerge reads each scan with OCR and adds it to search. Index values, approval history, stamps and signatures do not come across, and approval workflows have no match in Papermerge, so start with this year's documents and keep DocuWare read-only until you are sure."
faq:
  - q: Is Papermerge better than DocuWare?
    a: "Papermerge DMS is better than DocuWare for households and small offices that want scans read with OCR, filed in folders and searchable for free on their own server. DocuWare is better for businesses that need approval workflows, e-signatures, official phone apps, ERP connections and vendor support."
  - q: Is Papermerge free?
    a: "Yes. Papermerge DMS is free and open source under the Apache-2.0 licence, with no paid self-hosted edition, while DocuWare is sold on subscription or licence. Papermerge Cloud is a separate paid service. To run Papermerge DMS you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does DocuWare cost compared with Papermerge?
    a: "As of December 2026, DocuWare says its cloud typically costs between $30 and $125 or more per user a month, on a yearly subscription, and quotes on-premises licences on request. Papermerge DMS has no licence or per-user fee; you pay only for the server."
  - q: Can I import my DocuWare documents into Papermerge?
    a: "Only the files. Papermerge DMS has no DocuWare importer, so you export your documents from DocuWare and upload them in the browser, through the REST API or with Papermerge's command-line folder import. DocuWare index fields do not come across, so you recreate them first as Papermerge categories and custom fields."
  - q: Does Papermerge have workflows like DocuWare?
    a: "No. Papermerge DMS has no approval workflows; its path templates only move each document into a folder by its category. DocuWare's Workflow Manager runs multi-step approvals with deadlines, stamps and e-signatures."
  - q: Does Papermerge have index fields like DocuWare?
    a: "Yes, in a simpler form. Papermerge DMS gives each category its own custom fields, such as text, dates, numbers and money, and lists every document of a category as a table you can sort by those fields. DocuWare adds AI indexing that reads a document and proposes the values for you."
sources:
  - title: DocuWare pricing
    url: https://start.docuware.com/faq/docuware-pricing
  - title: DocuWare features and capabilities
    url: https://start.docuware.com/features-and-capabilities
  - title: DocuWare Cloud
    url: https://start.docuware.com/docuware-cloud
  - title: DocuWare mobile app
    url: https://knowledgecenter.docuware.com/docs/docuware-mobile-classic
  - title: Papermerge DMS on GitHub
    url: https://github.com/papermerge/papermerge-core
  - title: Papermerge documentation
    url: https://docs.papermerge.io/3.5/
  - title: Papermerge document types
    url: https://docs.papermerge.io/3.5/user/document-types/
  - title: Papermerge path templates
    url: https://docs.papermerge.io/3.5/user/path-templates/
  - title: Papermerge upload documents
    url: https://docs.papermerge.io/3.5/user/upload-documents/
  - title: Papermerge system requirements
    url: https://docs.papermerge.io/3.5/setup/requirements/
---

### Papermerge and DocuWare pricing

DocuWare does not list fixed prices. As of December 2026, its pricing page says DocuWare Cloud typically costs between $30 and $125 or more per user a month. Cloud is sold in tiers by named users and storage, on a yearly subscription, and DocuWare says paying yearly usually costs less than monthly. DocuWare On-Premises uses perpetual licences, with support at about 20% of the licence value each year.

Papermerge DMS has no licence fee, no per-user fee and no paid self-hosted edition. Your cost is the server: the project says 1 GB of memory is the absolute minimum for the web app alone, and OCR needs more. Papermerge Cloud, sold at papermerge.com, is a separate paid service with its own code, and its features are not part of the self-hosted app.

### Hosting and privacy

DocuWare Cloud runs on Microsoft Azure, in data centres in the US, EU, Japan and Australia, and DocuWare also sells on-premises and hybrid setups. Papermerge DMS runs on a server you choose, together with its database, its OCR worker and its Solr search index, so your scans and their text stay with you. You look after its updates and backups, where DocuWare does that for Cloud customers.

### Capture and filing

Both read the text on every page with OCR and make it searchable. Papermerge adds the OCR text to the PDF as a new version, so you can download the original or the searchable copy. Documents arrive by browser upload, the REST API or a command-line tool that imports a folder and keeps its structure.

Papermerge files documents in folders, in a web app that looks like a file browser, with drag and drop and two panels side by side. Each document can have coloured tags and a category with its own custom fields, and a path template can move it into the right folder by category.

DocuWare files documents in cabinets by index fields. Its intelligent indexing proposes index values and learns from corrections, reads handwriting and barcodes, and captures from email, Outlook, Teams and print streams.

### Search, versions and access

Papermerge's full-text search looks through the text, titles and tags of every document, with AND, OR, wildcards and tag filters. Page edits such as rotate, reorder, merge or split create a new version, and older versions stay available. Users, groups and roles control access, and documents or folders can be shared with a person or a group.

DocuWare also keeps versions and sets permissions for each user group, and can delete documents automatically by rules you set.

### What DocuWare has that Papermerge lacks

- **Approvals and signatures.** Multi-step approval workflows, stamps and e-signatures inside them.
- **Automatic capture.** Email inboxes, Outlook, Teams and AI indexing; Papermerge has no email or watched-folder import and does not tag documents for you.
- **Official phone apps.** DocuWare has iPhone and Android apps; Papermerge is used in a browser.
- **Business connections.** ERP export, a certified SAP interface and connectors to over 1,000 cloud apps.
- **Vendor support.** DocuWare and its partners set it up and support it; Papermerge has community help.
