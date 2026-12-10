---
tagline: Self-hosted e-signatures for contracts, kept on your own server.
category: documents
alternativeTo: [docusign, dropbox-sign, adobe-acrobat-sign, signnow, zoho-sign]
ease: some-setup
easeNote: You create the admin account on the first screen, then add your email server so OpenSign can email signing requests; until then, copy each signing link and send it yourself.
license: AGPL-3.0-only
goodFor: Small businesses and freelancers that sign contracts and forms with no per-envelope fee
features:
  - title: Request signatures from others
    text: Upload a PDF, Word file or image, add the people who must sign and send it for signature.
  - title: Place fields on the page
    text: Drag signature, stamp, initials, name, date, text, checkbox, dropdown and other fields exactly where each signer fills them in.
  - title: Set the signing order
    text: Add several signers and choose whether they sign in a set order, and set documents to expire.
  - title: Check who is signing
    text: Guest signers can confirm a one-time code sent to their email before they sign.
  - title: Sign documents yourself
    text: Fill in and sign a document on your own, with no other signers.
  - title: Reuse templates
    text: Save documents you send often, such as an offer letter or supply agreement, as templates.
  - title: Keep every document in one drive
    text: OpenSign Drive files your documents in folders, and a contact book keeps the people you send to.
  - title: Get a sealed PDF with an audit trail
    text: Finished documents are digitally signed, with an audit trail and a completion certificate of who signed and when.
switching:
  gain:
    - No fee per user or per envelope; you pay only for your server
    - Your contracts and signed copies stay on your own server
    - A document drive, contact book and templates come with the free app
    - Open source under the AGPL-3.0, so you can see how signing works
  different:
    - API tokens, webhooks, teams and bulk send are on OpenSign's paid cloud plans, not self-hosted
    - Signed PDFs use a self-signed certificate, so PDF readers may show them as untrusted unless you add your own
    - Signing emails go out only after you connect your own email server
faq:
  - q: Is OpenSign free?
    a: Yes, OpenSign is free and open source under the AGPL-3.0 licence, and self-hosting it costs only your server. OpenSign Labs also runs a hosted service with paid plans, which add API access, webhooks and team features that the self-hosted app does not include.
  - q: Is OpenSign a good alternative to DocuSign?
    a: Yes, for small businesses that send contracts and forms to sign and want no fee per envelope. OpenSign covers sending, several signers, templates, an audit trail and a completion certificate, but API access, webhooks and team features are on its paid cloud plans only, and its signatures use a self-signed certificate unless you add your own.
  - q: How do I sign in to OpenSign the first time?
    a: Open OpenSign's web address; the first visit opens a setup page where you create the admin account with your name, email, company and a password. That page works only until an admin exists, so do it straight away. There is no default login.
  - q: Can OpenSign email signing requests?
    a: Yes, once you add your email server. Fill in the email server details when you deploy, or later on the app's variables page in Cloudgate. Without them, OpenSign can't email signers or send password resets, but you can still copy each signing link and send it yourself.
  - q: Will PDF readers trust OpenSign's signatures?
    a: No, not by default. Each OpenSign install creates its own self-signed certificate, so finished PDFs are digitally signed, but PDF readers may show the signature as untrusted. Add a certificate from a trusted authority if you need that.
  - q: Which files can I send for signature with OpenSign?
    a: OpenSign accepts PDF, Word (DOCX), PNG and JPG files. OpenSign converts Word files to PDF before you place the fields.
  - q: What server size do I need for OpenSign?
    a: A medium server, so Cloudgate asks for one. OpenSign runs its web app, a server that converts Word files and a MongoDB database together, which needs more room than a single small app.
  - q: How do I back up self-hosted OpenSign?
    a: "Back up the MongoDB volume (opensign-db-data), which holds your users, documents' details, templates and contacts, the files volume (opensign-files), which holds the uploaded and signed PDFs, and the certificate volume (opensign-certificate), and keep a copy of the MASTER_KEY and PASS_PHRASE variables: without PASS_PHRASE the signing certificate can't be opened. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/document-editor.webp
    alt: "The OpenSign document editor for a Wholesale Coffee Supply Agreement, with page thumbnails on the left, the PDF in the middle with supplier and customer signature lines, and on the right the recipient, Prefill by owner, Add recipients and the fields to drag onto the page: signature, stamp, initials, text input, name, job title, company, email, date, cells, checkbox, dropdown, radio button and image"
    caption: "Placing fields: drag each signer's signature, date and other fields onto the page."
  - src: screenshots/request-signatures.webp
    alt: "The OpenSign Request signatures form with an uploaded agreement.pdf, the document title, a signer, the note Please review and sign this document, the OpenSign Drive folder and a Next button, and a left menu of Dashboard, Sign yourself, Request signatures, Templates, OpenSign Drive, Documents, Contactbook and Settings"
    caption: "Requesting signatures: upload a document, add signers and a note."
---

Self-hosted OpenSign is a free, open-source e-signature app, and an alternative to DocuSign, Dropbox Sign, Adobe Acrobat Sign, SignNow and Zoho Sign. You upload a contract, add the people who must sign, drag signature and date fields onto the pages and send it; signers sign in their browser, and the finished PDF is sealed with an audit trail and a completion certificate.

It suits small businesses, freelancers and teams that sign contracts, offers and forms and want to keep them on their own server with no fee per envelope or per user. A coffee roaster, for example, could turn its wholesale supply agreement into a template, send it to each new café with the owner's signature and date fields already placed, and find every signed copy later in OpenSign Drive.

OpenSign accepts PDF, Word and image files, can sign documents in a set order, ask guest signers for a one-time email code, and let documents expire. It works in a phone's browser. API tokens, webhooks and team features are on OpenSign's paid cloud plans, not in the self-hosted app.

Cloudgate installs OpenSign with its database on a server Cloudgate provides or one you connect, and gives it a secure web address. Open it to create the admin account, then add your email server so signing requests go out by email.
