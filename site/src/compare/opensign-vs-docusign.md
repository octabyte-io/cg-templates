---
app: opensign
vs: docusign
vsUrl: https://www.docusign.com
title: "OpenSign vs DocuSign: price, features, hosting"
description: "OpenSign vs DocuSign: OpenSign is free, open source and self-hosted with no envelope limit; DocuSign charges per user and caps envelopes. Compare plans."
lede: "OpenSign or DocuSign comes down to cost and control: self-hosted OpenSign is free and open source, with no fee per user or per envelope, while DocuSign charges per user and limits how many envelopes each user can send. OpenSign suits small businesses and freelancers who send contracts and forms and want them on their own server. DocuSign suits teams that need an API, phone apps, many integrations, payments or EU qualified signatures."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source when self-hosted; you pay for the server. Hosted plans from $9.99 a month"
    vs: "Personal $11 a month; Standard $30 and Business Pro $45 per user a month, on annual plans"
  - label: Envelope limits
    app: "None when self-hosted"
    vs: "5 a month on Personal; 100 per user a year on Standard and Business Pro annual plans"
  - label: Hosting
    app: "On your own server, or OpenSign's hosted cloud"
    vs: "DocuSign's cloud service"
  - label: Source code
    app: "Open source, AGPL-3.0, with an exception for one server folder"
    vs: "Proprietary"
  - label: Signers and fields
    app: "Several signers in order, email one-time codes, expiry, templates and 14 field types, all free"
    vs: "Templates on every plan; bulk send, payments and web forms on Business Pro"
  - label: Signed PDF
    app: "Digitally signed with an audit trail and certificate; self-signed unless you add your own"
    vs: "Certificate of completion; all eIDAS levels in the EU, including advanced and qualified"
  - label: Integrations and API
    app: "API tokens, webhooks and Zapier are on OpenSign's paid cloud plans, not self-hosted"
    vs: "1,000+ integrations, REST and SOAP APIs and embedded signing"
  - label: Mobile apps
    app: "None; senders and signers use the web browser"
    vs: "iPhone and Android apps to send and sign"
chooseApp:
  - "You want no fee per user or per envelope: self-hosted OpenSign has no envelope limit."
  - "You want your contracts and signed copies on your own server."
  - "You want templates, signing order, expiry and email one-time codes for guest signers without a higher plan."
  - "You like having a document drive and a contact book next to your signing requests."
  - "You want an open-source licence (AGPL-3.0) so you can see how signing works."
chooseVs:
  - "You need an API, webhooks or ready-made integrations such as Salesforce: self-hosted OpenSign has none of these."
  - "You need EU advanced or qualified electronic signatures, which DocuSign offers."
  - "You send and sign from your phone: DocuSign has iPhone and Android apps."
  - "You want to collect payments, verify IDs or send SMS signing requests inside the signing flow."
  - "You want a managed service with support instead of running a server and an email server yourself."
moving: "OpenSign has no importer for DocuSign, so nothing moves across on its own. First download your completed envelopes and their certificates from DocuSign and keep them as your archive; OpenSign does not take them in. Then create OpenSign's admin account on its first screen straight after install, and add your email server so it can email signing requests. Upload the PDFs and Word files you send most often, place the signature, date and other fields again, set the signers and their order, and save each one as a template. Add the people you send to in the contact book. DocuSign templates, PowerForms, automations and integrations do not carry over. Send a test document to yourself and a colleague before your first real contract."
faq:
  - q: Is OpenSign better than DocuSign?
    a: "OpenSign is better than DocuSign for small businesses that want free, self-hosted e-signatures with templates, signing order and an audit trail and no per-user or envelope limits. DocuSign is better for teams that need an API, phone apps, many integrations, payments or EU advanced and qualified signatures."
  - q: Is OpenSign free?
    a: "Yes. OpenSign is open source under the AGPL-3.0 licence, and self-hosting it has no licence fee and no envelope limit. OpenSign Labs also sells hosted plans that add API access and webhooks. DocuSign eSignature starts at $11 a month. To run OpenSign you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does DocuSign cost compared with OpenSign?
    a: "As of December 2026, DocuSign eSignature costs $11 a month for Personal, and $30 or $45 per user a month for Standard or Business Pro, on annual plans with envelope limits. Self-hosted OpenSign has no licence fee and no envelope limit; you pay only for the server."
  - q: Can I import my DocuSign documents into OpenSign?
    a: "No. OpenSign has no DocuSign importer. Download your signed documents from DocuSign to keep them, then upload your files to OpenSign, place the fields again and save them as templates."
  - q: Will PDF readers trust OpenSign signatures like DocuSign ones?
    a: "Not by default. Self-hosted OpenSign seals each finished PDF with a self-signed certificate, so readers such as Adobe Acrobat may show the signature as untrusted until you add a certificate from a trusted authority. DocuSign also offers EU advanced and qualified signatures."
  - q: Does self-hosted OpenSign have an API like DocuSign?
    a: "No. OpenSign's API tokens and webhooks need its paid Professional or Teams cloud plans, and the self-hosted app does not include them. DocuSign offers REST and SOAP APIs and over 1,000 integrations."
sources:
  - title: DocuSign eSignature plans and pricing
    url: https://ecom.docusign.com/plans-and-pricing/esignature
  - title: DocuSign eSignature features
    url: https://www.docusign.com/products/electronic-signature/features
  - title: DocuSign digital signatures
    url: https://www.docusign.com/products/digital-signature
  - title: OpenSign source code and README
    url: https://github.com/OpenSignLabs/OpenSign
  - title: OpenSign vs Documenso (OpenSign plans, API and self-hosting notes)
    url: https://www.opensignlabs.com/opensign-vs-documenso
  - title: OpenSign website
    url: https://www.opensignlabs.com
---

### OpenSign and DocuSign pricing

As of December 2026, DocuSign eSignature has four plans on its pricing page:

- **Personal**: $11 a month, an annual commitment of $132, with 5 envelopes a month.
- **Standard**: $30 per user a month ($360 a year), with 100 envelopes per user a year, shared templates and your own branding.
- **Business Pro**: $45 per user a month ($540 a year), adding bulk send, payment collection and web forms.
- **Enhanced plans**: priced by DocuSign's sales team, with custom envelope limits.

These are annual plans billed monthly. DocuSign says Standard and Business Pro also come as monthly plans with up to 10 envelopes per user a month, and envelopes over the limit are charged one by one.

Self-hosted OpenSign has no licence fee and no envelope limit. Your cost is the server: OpenSign runs a web app, an API server that converts Word files, and a MongoDB database, so Cloudgate gives it a medium server. You also need an email server to send signing requests. OpenSign Labs sells a hosted cloud too: a free plan, Professional at $9.99 a month and Teams at $19.99 per user a month, both shown billed yearly.

### Sending and signing

Both cover the everyday job: upload a document, add the people who sign, place fields and send it. Signers sign in the browser and do not need an account.

OpenSign takes PDF, Word, PNG and JPG files. You can drag 14 kinds of field onto the page, including signature, stamp, initials, date, checkbox, dropdown and image, set a signing order, ask guest signers for a one-time code sent to their email, let documents expire, and let signers reject with a reason. It also has "sign yourself", templates, OpenSign Drive for folders of documents, and a contact book. All of this is in the free app.

On DocuSign, templates come with every plan, your own branding starts on Standard, and bulk send, payments and web forms are on Business Pro. SMS delivery and ID verification are paid add-ons.

### Signed PDFs and legal standing

OpenSign digitally signs every finished PDF and adds an audit trail and a completion certificate showing who signed and when. A self-hosted install creates its own self-signed certificate, so Adobe Acrobat and other readers may not show the signature as trusted. You can supply your own PFX certificate instead.

DocuSign offers every eIDAS level in the EU, including advanced and qualified signatures, and can check signers against government photo IDs and European eIDs.

### Integrations, API and apps

DocuSign lists over 1,000 integrations, REST and SOAP APIs, embedded signing, and iPhone and Android apps.

OpenSign's API tokens, webhooks and Zapier integration are on its paid cloud plans; the self-hosted app does not include them. OpenSign has no phone apps; senders and signers use the web browser on a phone or computer.

### Hosting and your data

DocuSign is a cloud service: your agreements are stored on DocuSign's servers. Self-hosted OpenSign keeps your contracts, signed copies and contacts on your own server, and you look after its updates and backups, including the signing certificate and its passphrase.
