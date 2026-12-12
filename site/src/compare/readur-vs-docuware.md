---
app: readur
vs: docuware
vsUrl: https://start.docuware.com
title: "Readur vs DocuWare: price, OCR and hosting"
description: "Readur vs DocuWare: Readur is a free, open-source OCR archive that syncs from Nextcloud and S3 on your server; DocuWare is a paid system with approvals."
lede: "Readur or DocuWare comes down to how much process you need: Readur is a free, open-source archive on your own server that reads scans, photos and PDFs with OCR and syncs files in from Nextcloud, WebDAV or S3, while DocuWare is a paid business system with approval workflows, e-signatures and vendor support. Readur suits households and small offices that want every document searchable. DocuWare suits businesses that route invoices through approvals and connect to ERP systems."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "DocuWare says Cloud typically costs $30 to $125 or more per user a month, billed yearly; quotes come from sales or a partner"
  - label: Hosting
    app: "On your own server"
    vs: "DocuWare Cloud on Microsoft Azure, or on-premises with a perpetual licence"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Getting documents in
    app: "Browser upload, a watch folder, and scheduled sync from Nextcloud, ownCloud, other WebDAV servers, S3 or server folders"
    vs: "Any scanner, email accounts, Windows folders, print streams, web forms, Outlook and Teams"
  - label: Filing and search
    app: "Coloured, nested labels; full-text search with phrase, fuzzy and boolean modes; saved searches"
    vs: "File cabinets with index fields; AI intelligent indexing proposes values and learns from corrections"
  - label: Workflows and signatures
    app: "No approval workflows or e-signatures; comments and replies on each document"
    vs: "Drag-and-drop Workflow Manager with multi-step approvals and deadlines; e-signatures through trust providers"
  - label: Sharing outside
    app: "Share links with an optional password, expiry date and view limit"
    vs: "Web forms and access for user groups you set permissions for"
  - label: Mobile apps
    app: "A web app that fits a phone's browser; no phone app"
    vs: "Official iPhone and Android apps"
chooseApp:
  - "You want no subscription: Readur is free and open source under the MIT licence, with no paid edition or locked features."
  - "Your files already sit in Nextcloud, ownCloud, another WebDAV server or S3 storage, and you want them synced in and read automatically."
  - "You want to send one document to someone outside with a link that has a password, an expiry date and a view limit."
  - "You keep papers in several languages: Readur reads over 100, and one document can mix several."
  - "You want your scans and the text read from them on your own server."
chooseVs:
  - "Invoices and contracts need sign-off: DocuWare has multi-step approval workflows, and Readur does not."
  - "You need e-signatures or automatic deletion rules for compliance."
  - "You want documents to arrive from email, Outlook or Teams, with AI that fills in index fields; Readur has no email import and does not tag documents for you."
  - "Your staff work from phones with an official app, and you want vendor support behind it."
  - "You connect documents to SAP or another ERP system, or want a partner to set the system up for you."
moving: "Readur has no DocuWare importer. Export your documents from DocuWare as files, then decide how you want them grouped and create matching Readur labels, such as Finance/Invoices/2026, since Readur labels can be nested. Bring the files in by dragging them into the browser, by copying them into Readur's watch folder, or by putting them in a Nextcloud, WebDAV or S3 folder that Readur syncs on a schedule. Readur reads each file with OCR in the background and adds it to search; a large archive takes a while on a small server. Index values, approval history, stamps and signatures do not come across, and workflows have no match in Readur, so start with this year's documents and keep DocuWare read-only until you are sure."
faq:
  - q: Is Readur better than DocuWare?
    a: "Readur is better than DocuWare for households and small offices that want scans, photos and PDFs read with OCR and searchable for free on their own server, synced in from Nextcloud, WebDAV or S3. DocuWare is better for businesses that need approval workflows, e-signatures, official phone apps, ERP connections and vendor support."
  - q: Is Readur free?
    a: "Yes. Readur is free and open source under the MIT licence, with no paid edition and no feature behind a paywall, while DocuWare is sold on subscription or licence. To run Readur you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does DocuWare cost compared with Readur?
    a: "As of December 2026, DocuWare says its cloud typically costs between $30 and $125 or more per user a month, on a yearly subscription, and quotes on-premises licences on request. Readur has no licence or per-user fee; you pay only for the server, which Readur says needs at least 2 CPU cores and 2 GB of memory."
  - q: Can I import my DocuWare documents into Readur?
    a: "Only the files. Readur has no DocuWare importer, so you export your documents from DocuWare and upload them, drop them into Readur's watch folder or sync them from a Nextcloud, WebDAV or S3 folder. DocuWare index fields, workflow history and signatures do not come across."
  - q: Does Readur have workflows like DocuWare?
    a: "No. Readur has no approval workflows, stamps or e-signatures. Readur lets people comment on a document and reply, and share it by link, while DocuWare's Workflow Manager runs multi-step approvals with deadlines and signatures."
  - q: Can AI assistants search my Readur documents?
    a: "Yes. Readur has a built-in MCP endpoint, so Claude and other MCP clients can search, read, upload and label documents in your Readur archive. DocuWare offers AI on its side as intelligent indexing that proposes index values for each document."
sources:
  - title: DocuWare pricing
    url: https://start.docuware.com/faq/docuware-pricing
  - title: DocuWare features and capabilities
    url: https://start.docuware.com/features-and-capabilities
  - title: DocuWare Cloud
    url: https://start.docuware.com/docuware-cloud
  - title: DocuWare mobile app
    url: https://knowledgecenter.docuware.com/docs/docuware-mobile-classic
  - title: Readur on GitHub (v3.1.5)
    url: https://github.com/readur/readur/tree/v3.1.5
  - title: Readur licence
    url: https://github.com/readur/readur/blob/v3.1.5/LICENSE
  - title: Readur user guide
    url: https://github.com/readur/readur/blob/v3.1.5/docs/user-guide.md
  - title: Readur sources guide
    url: https://github.com/readur/readur/blob/v3.1.5/docs/sources-guide.md
  - title: Readur MCP guide
    url: https://github.com/readur/readur/blob/v3.1.5/docs/mcp-guide.md
---

### Readur and DocuWare pricing

DocuWare does not list fixed prices. As of December 2026, its pricing page says DocuWare Cloud typically costs between $30 and $125 or more per user a month, depending on the plan, the type of user and the scale. Cloud is sold on a yearly subscription, and DocuWare says paying yearly usually costs less than monthly. Add-ons such as the SAP connection, digital signatures and intelligent document processing are priced separately. DocuWare On-Premises uses perpetual licences, with the first year of support included and about 20% of the licence value a year after that.

Readur has no licence fee, no per-user fee and no paid edition. Your cost is the server: Readur asks for at least 2 CPU cores, 2 GB of memory and 10 GB of storage, and recommends 4 cores and 4 GB or more, because reading text from scans takes processing power.

### Hosting and privacy

DocuWare Cloud runs on Microsoft Azure, and DocuWare also sells on-premises and hybrid setups. Readur runs on a server you choose, together with its PostgreSQL database, so your files and the text read from them stay with you. You look after its updates and backups, where DocuWare does that for Cloud customers.

### Getting documents in

This is where the two differ most. DocuWare captures from scanners, email accounts, Outlook, Teams, Windows folders, print streams and web forms, and its intelligent indexing reads each document, proposes index values and learns from corrections.

Readur has no email import and does not tag documents for you. Instead it pulls files in from where they already live: you can drag files into the browser, copy them into a watch folder, or let Readur sync folders on a schedule from Nextcloud, ownCloud and other WebDAV servers, S3-compatible storage or folders on the server. It is not a scanner, so you need a scanner or a phone scanning app that saves into one of those places.

### OCR and search

Both read the text on every page with OCR and make it searchable. Readur reads PDFs, images, text files and Office documents in over 100 languages, and one document can mix several. Its search has simple, exact phrase, fuzzy and boolean modes; fuzzy search still finds a word when the scan read it with a typo. You can filter by date, type, label or source and save a search as a smart collection. Labels are coloured, a document can have several, and they can be nested, such as Finance/Invoices/2026.

### Sharing and teamwork

Readur gives each person an account as an admin or a user, with single sign-on through OIDC providers such as Keycloak or Azure AD. People can comment on a document and reply. A share link lets someone without an account open one document, with an optional password, an expiry date and a maximum number of views, and you can revoke it. Readur also has a REST API and an MCP endpoint for AI assistants such as Claude.

### What DocuWare has that Readur lacks

- **Approvals and signatures.** Multi-step approval workflows, stamps and e-signatures inside them.
- **Automatic capture and indexing.** Email, Outlook and Teams capture, and AI that fills in index fields.
- **Retention rules.** Deletion workflows that remove documents automatically by rules you set.
- **Official phone apps.** DocuWare has iPhone and Android apps; Readur works in a phone's browser.
- **Business connections and support.** ERP export, a SAP interface, connectors to over 1,000 cloud apps, and support from DocuWare and its partners. Readur has community help.
