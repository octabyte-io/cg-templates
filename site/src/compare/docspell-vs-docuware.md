---
app: docspell
vs: docuware
vsUrl: https://start.docuware.com
title: "Docspell vs DocuWare: price and features"
description: "Docspell vs DocuWare: Docspell is a free, self-hosted organizer that reads and tags your paperwork; DocuWare is a paid business system with approvals."
lede: "Docspell or DocuWare comes down to how much process you need: Docspell is a free, open-source document organizer on your own server that reads your scans and suggests tags, senders and dates, while DocuWare is a paid business system with approval workflows, e-signatures and vendor support. Docspell suits households and small offices that want paperwork searchable. DocuWare suits businesses that route invoices through approvals and need ERP links."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source, with no paid edition; you pay only for the server"
    vs: "DocuWare says Cloud typically costs $30 to $125 or more per user a month, billed yearly; quotes come from sales or a partner"
  - label: Hosting
    app: "On your own server; about 4 GB of memory for the full setup"
    vs: "DocuWare Cloud on Microsoft Azure, or on-premises with a perpetual licence"
  - label: Source code
    app: "Open source, AGPL-3.0-or-later"
    vs: "Proprietary"
  - label: Getting documents in
    app: "Browser upload, email inboxes over IMAP, upload links, an Android app and a command-line tool"
    vs: "Any scanner, email accounts, Windows folders, print streams, web forms, Outlook and Teams"
  - label: Automatic filing
    app: "Suggests correspondents, tags and dates learned from documents you already filed"
    vs: "AI intelligent indexing proposes index values and learns from corrections"
  - label: Workflows
    app: "No approval workflows; due dates with email reminders, notifications and webhooks"
    vs: "Drag-and-drop Workflow Manager with multi-step approvals, deadlines, stamps and ready-made invoice workflows"
  - label: E-signatures
    app: "None"
    vs: "Signing in workflows through trust providers such as DocuSign or Validated ID"
  - label: Mobile apps
    app: "An Android app for uploading; no iPhone app; the web app works on phones"
    vs: "Official iPhone and Android apps"
chooseApp:
  - "You want no subscription: every Docspell feature is free and open source."
  - "You want paperwork read, tagged and searchable, with suggestions of sender and dates, on your own server."
  - "Bills and letters arrive by email, and you want Docspell to collect them from an inbox and send documents on by email."
  - "You track bills and contracts by due date and custom fields such as amounts."
  - "You run a household or a small office, and a server with about 4 GB of memory is fine."
chooseVs:
  - "Invoices and contracts need sign-off: DocuWare has multi-step approval workflows, and Docspell does not."
  - "You need e-signatures, document versions or automatic deletion rules for compliance."
  - "You want a product under active development: Docspell's last release, v0.43.0, came out in March 2025."
  - "Your staff work from phones with official iPhone and Android apps and vendor support behind them."
  - "You connect documents to Outlook, Teams, SAP or another ERP system, or want a partner to run it for you."
moving: "Docspell has no DocuWare importer. Export your documents from DocuWare as files. In Docspell, sign up to create your collective, then recreate the index fields you rely on as tags, tag categories, correspondents, folders and custom fields. Upload the files in the browser, or in batches with Docspell's command-line tool; Docspell reads each one, turns it into a searchable PDF and suggests tags, a correspondent and dates. Start with this year's documents, check that search and suggestions work the way you want, then load the archive. Index values, approval history, stamps and signatures do not come across, and approval workflows have no match, so keep DocuWare read-only until you are sure. For new paper, use a scanner that emails its scans to an inbox Docspell reads."
faq:
  - q: Is Docspell better than DocuWare?
    a: "Docspell is better than DocuWare for households and small offices that want scans read, tagged and searchable for free on their own server. DocuWare is better for businesses that need approval workflows, e-signatures, official phone apps, ERP connections and vendor support."
  - q: Is Docspell free?
    a: "Yes. Docspell is free and open source under the AGPL-3.0-or-later licence, with no paid edition or locked features, while DocuWare is sold on subscription or licence. To run Docspell you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does DocuWare cost compared with Docspell?
    a: "As of December 2026, DocuWare says its cloud typically costs between $30 and $125 or more per user a month, on a yearly subscription, and sells on-premises licences with support at about 20% of the licence value a year. Docspell has no licence or per-user fee; you pay only for the server."
  - q: Is Docspell still maintained?
    a: "Slowly. Docspell's latest release is v0.43.0 from March 2025, with no newer release as of December 2026, though work on its code continues. DocuWare is a commercial product with regular updates and vendor support, so Docspell suits people happy to run software as it is."
  - q: Can I import my DocuWare documents into Docspell?
    a: "Only the files. Docspell has no DocuWare importer, so you export your documents from DocuWare and upload them in the browser or with Docspell's command-line tool. DocuWare index fields do not come across, so you recreate them first as tags, correspondents and custom fields in Docspell."
  - q: Does Docspell have workflows like DocuWare?
    a: "No. Docspell has due dates, emailed lists of what is due, notifications and webhooks, but no multi-step approvals with sign-off, which DocuWare's Workflow Manager provides. Docspell is built to organize and find documents, not to route them for approval."
sources:
  - title: DocuWare pricing
    url: https://start.docuware.com/faq/docuware-pricing
  - title: DocuWare features and capabilities
    url: https://start.docuware.com/features-and-capabilities
  - title: DocuWare Cloud
    url: https://start.docuware.com/docuware-cloud
  - title: DocuWare mobile app
    url: https://knowledgecenter.docuware.com/docs/docuware-mobile-classic
  - title: Docspell features
    url: https://docspell.org/docs/features/
  - title: Docspell changelog
    url: https://docspell.org/docs/install/changelog/
  - title: Docspell scan mailboxes
    url: https://docspell.org/docs/webapp/scanmailbox/
  - title: Docspell Android app
    url: https://docspell.org/docs/tools/android/
  - title: Docspell file processing
    url: https://docspell.org/docs/joex/file-processing/
---

### Docspell and DocuWare pricing

DocuWare does not list fixed prices. As of December 2026, its pricing page says DocuWare Cloud typically costs between $30 and $125 or more per user a month, depending on plan, user type and number of users. Cloud is sold on a yearly subscription, and add-ons such as SAP integration are priced separately. DocuWare On-Premises uses perpetual licences, with the first year of support included and support at about 20% of the licence value each year after that.

Docspell has no licence fee, no per-user fee and no paid edition. Your only cost is the server. Docspell runs two Java services, a database and a search engine, and its docs give the text analysis at least 1.4 GB of memory, so plan on about 4 GB in all.

### Hosting and privacy

DocuWare Cloud runs on Microsoft Azure, and DocuWare also sells on-premises and hybrid setups. Docspell runs on a server you choose, and its text reading and suggestions run there too, so no document goes to a cloud service. Docspell never changes the files you upload: you can always download the original.

### Capture and filing

Both read the text on every page and make it searchable. Docspell uses Tesseract for scans, turns office files, web pages and emails into PDFs, and makes image-only PDFs into searchable PDF/A files. It learns from documents you have filed to suggest a correspondent, tags and dates for each new one. Documents arrive by browser upload, by reading email inboxes over IMAP, through upload links you create, from an Android app or from a command-line tool.

DocuWare's intelligent indexing proposes index values and learns from corrections, reads handwriting and barcodes, and captures from Outlook, Teams and print streams.

### Workflows and approvals

Docspell has no approval workflows. It gives bills and contracts due dates, shows what is due on the dashboard, can email you a regular list of what is coming up, and sends notifications by email, Matrix or Gotify, or to a webhook. You can also send a document by email or share it with a public link.

DocuWare's Workflow Manager builds multi-step processes with branching rules, deadlines, deputies and stamps, and comes with ready-made invoice workflows. It can collect e-signatures through providers such as DocuSign.

### Releases and support

DocuWare is a commercial product, set up and supported by DocuWare and its partners. Docspell is a community project: its latest release, v0.43.0, came out on March 15, 2025, and none has followed as of December 2026, though work on the code continues. It works well as it is, but expect new features and fixes to arrive slowly.

### What DocuWare has that Docspell lacks

- **Approvals and signatures.** Multi-step approval workflows and e-signatures inside them.
- **Versions and retention.** Document versions and automatic deletion by rules you set.
- **Official phone apps.** DocuWare has iPhone and Android apps; Docspell has an Android app for uploading.
- **Business connections.** ERP export, an SAP interface and connections to Outlook and Teams.
