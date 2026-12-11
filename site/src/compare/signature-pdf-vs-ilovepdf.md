---
app: signature-pdf
vs: ilovepdf
vsUrl: https://www.ilovepdf.com
title: "Signature PDF vs iLovePDF: signing and privacy"
description: "Signature PDF vs iLovePDF: Signature PDF signs and organizes PDFs free on your own server; iLovePDF is a fuller online PDF service with paid plans."
lede: "Signature PDF or iLovePDF comes down to how much you need: Signature PDF is a free, open-source app on your own server for signing, merging, reordering and compressing PDFs, with no accounts, while iLovePDF is a full online PDF service with Office conversion, OCR, signature requests and apps. Signature PDF suits offices that mostly sign and tidy PDFs and want files kept in-house. iLovePDF suits people who need many PDF tools or tracked signing."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition or usage limits; you pay only for a small server"
    vs: "Free plan with limits; Premium US$5 a month billed yearly or US$9 monthly; Business by quote"
  - label: Hosting
    app: "On your own server, as a web app"
    vs: "iLovePDF's servers, plus desktop apps on paid plans"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Where files go
    app: "To your server; only PDFs shared for signing are kept, optionally encrypted, until the time you pick"
    vs: "Uploaded to iLovePDF and deleted automatically within two hours"
  - label: Signing
    app: "Draw, type or upload a signature; share a link so several people sign. Visual signatures, no audit log"
    vs: "Sign yourself on every plan; requests with signing order, reminders and audit trail on Premium"
  - label: PDF tools
    app: "Merge, reorder, rotate, delete and extract pages, make a booklet, compress, edit metadata"
    vs: "A full toolbox, including Word, Excel and PowerPoint conversion, editing, redaction and OCR on paid plans"
  - label: Accounts
    app: "None; anyone with the web address can use it"
    vs: "One user on Free; 1 to 25 on Premium; single sign-on on Business"
  - label: Apps
    app: "None; works in any web browser, in 15 languages"
    vs: "Windows, Mac, iPhone and Android apps on Premium and Business"
chooseApp:
  - "You mostly sign PDFs and merge, reorder or compress them, and want those jobs on your own server instead of a PDF website."
  - "You want several people to sign the same PDF through a link, with the shared copy stored encrypted and deleted after the time you choose."
  - "You want no accounts, task limits or per-person fees, so everyone in the office can use it from day one."
  - "You want an open-source licence (AGPL-3.0) and an app that runs on a small server with no database."
chooseVs:
  - "You convert Word, Excel or PowerPoint files to PDF and back, edit text, or run OCR on scanned pages, which Signature PDF does not do."
  - "You send documents out for signature and need signing order, email notifications, reminders and an audit trail, which iLovePDF Premium includes."
  - "You need advanced e-signatures (AES) rather than signatures placed on the page as images."
  - "You want Windows, Mac, iPhone and Android apps, or Google Drive and Dropbox links."
  - "You don't want to run a server at all."
moving: "There is nothing to import. iLovePDF works on files you upload and download, and Signature PDF opens the same PDFs. Download any signed documents and results you still need from iLovePDF, then share Signature PDF's web address with your team. To sign alone, open a PDF, place your signature and download it. To have several people sign, use Share to sign with multiple people and send the link it gives you by email or chat yourself. iLovePDF's signature requests, audit trails, Office conversion, OCR and Workflows have no match in Signature PDF."
faq:
  - q: Is Signature PDF better than iLovePDF?
    a: "Signature PDF is better than iLovePDF for signing, merging and compressing PDFs on your own server, free, with no accounts or task limits. iLovePDF is better if you need Office conversion, OCR, tracked signature requests with an audit trail, or phone and desktop apps."
  - q: Is Signature PDF free?
    a: "Yes. Signature PDF is free and open source under the AGPL-3.0 licence, with no paid edition or usage limits, while iLovePDF's free plan has limits and Premium costs US$5 a month billed yearly. To run Signature PDF you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does iLovePDF cost compared with Signature PDF?
    a: "As of December 2026, iLovePDF has a free plan with limited processing, Premium at US$5 a month billed yearly (US$60 a year) or US$9 billed monthly for 1 to 25 users, and Business priced by quote. Signature PDF has no fee; you pay only for a small server."
  - q: Are Signature PDF signatures the same as iLovePDF e-signatures?
    a: "No. Signature PDF places your drawn, typed or uploaded signature on the page as an image, with no certified digital signature or audit log, so it suits everyday paperwork. iLovePDF Premium adds signature requests with an audit trail and advanced e-signatures, which fit contracts better."
  - q: Are my files uploaded with Signature PDF or iLovePDF?
    a: "Signature PDF sends files only to your own server, which keeps nothing except PDFs shared for several signers, stored encrypted if you choose and deleted after the period you pick. iLovePDF uploads files to its servers and says it deletes them automatically within two hours."
  - q: Can I switch from iLovePDF to Signature PDF?
    a: "Yes, and there is nothing to import. iLovePDF and Signature PDF both work on PDFs you open and download, so you download what you need from iLovePDF and open it in Signature PDF. Only signing, page organizing and compressing carry over."
sources:
  - title: iLovePDF pricing
    url: https://www.ilovepdf.com/pricing
  - title: iLovePDF Sign PDF
    url: https://www.ilovepdf.com/sign-pdf
  - title: iLovePDF features
    url: https://www.ilovepdf.com/features
  - title: Signature PDF source code and README
    url: https://github.com/24eme/signaturepdf
  - title: Signature PDF at NLnet
    url: https://nlnet.nl/project/SignaturePDF/
---

### Signature PDF and iLovePDF pricing

As of December 2026, iLovePDF has three plans:

- **Free**: one user, web only, with limited processing, unlimited self-signing and a limited number of signature requests. No OCR and no apps.
- **Premium**: US$5 a month billed yearly (US$60 a year), or US$9 billed monthly, for 1 to 25 users. It adds OCR, desktop and phone apps, unlimited signature requests with an audit trail, and 5 advanced e-signatures.
- **Business**: priced by quote for 25 or more users, with single sign-on.

Signature PDF has no fee, no paid edition and no premium-only tools. It is made by 24ème, a French cooperative. Your cost is the server, and a small one is enough: it runs as one container with no database.

### Signing: on the page or with an audit trail

Both let you sign a PDF yourself. In Signature PDF you draw, type or upload a signature, add initials, a stamp, text, dates and check marks, and place them anywhere on the page.

To have several people sign, Signature PDF gives you a link to send yourself, and everyone who opens it adds a signature to the same PDF. There are no signing emails, reminders, signing order or fields to fill, and its signatures are images on the page, not certified digital signatures.

iLovePDF's signature requests set the order of signers, email you when someone has signed, send reminders and produce an audit trail at the end. Paid plans add advanced e-signatures (AES). For contracts with formal signing needs, iLovePDF, or a self-hosted signing app such as [DocuSeal](../../templates/docuseal/), fits better.

### PDF tools

Signature PDF covers the organize jobs: combine PDFs and images into one file, reorder, rotate, delete and extract pages, change the paper size, make a booklet, compress a file and edit its metadata.

iLovePDF has far more. It converts to and from Word, Excel and PowerPoint, edits PDFs, adds page numbers, protects, unlocks and redacts files, and its paid plans add OCR and Workflows. Its free plan limits each task; Merge PDF, for example, takes 25 files of up to 100 MB.

### Privacy and where files go

Signature PDF runs on your own server. PDFs you sign alone, organize or compress are processed there and not kept. A PDF shared for several signers is stored, encrypted with a key only the signers have if you leave that option on, and deleted after the period you pick, from one hour to one year after the last signature. There are no accounts, so anyone with the web address can use it.

iLovePDF's web tools upload files to its servers and, it says, delete them automatically within two hours. Its desktop app, on paid plans, works on your computer.
