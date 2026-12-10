---
apps:
  opensign:
    fit: "Does Zoho Sign's main job: send a PDF, Word file or image to several signers in order, with signature, initials, date, checkbox and other fields, email one-time codes for guest signers, reminders, expiry, templates, a document drive and a completion certificate. It has no links to Zoho CRM, Books or other Zoho apps, API tokens, webhooks, teams and bulk sending are only on OpenSign's paid cloud plans, and signed PDFs use a self-signed certificate unless you add your own."
    import: no
moving: |
  OpenSign has no importer from Zoho Sign. Download your signed documents and completion certificates from Zoho Sign and keep them as your archive. In OpenSign, create the admin account on the first screen straight after install, add your email server so signing requests go out by email, then upload the documents you send most often and save them as templates. Documents you sent from other Zoho apps, such as Zoho CRM, now need sending from OpenSign by hand. Send a test document to yourself and a colleague before the first real contract.
faq:
  - q: "Does OpenSign work with Zoho CRM?"
    a: "No. OpenSign has no connection to Zoho CRM or other Zoho apps, so you send documents from OpenSign itself. The self-hosted app has no API or webhooks for building one either; those are on OpenSign's paid cloud plans."
  - q: "Do OpenSign signers need an account?"
    a: "No. Signers open the link in their email and sign in the browser, on a phone or a computer, after an optional one-time code check."
  - q: "Will PDF readers trust OpenSign's signatures?"
    a: "Not by default. Each install creates its own self-signed certificate, so PDF readers may show the signature as untrusted. Add a certificate from a trusted authority if your documents need that."
---

Zoho Sign is the e-signature app in Zoho's suite of business software. You send documents for signature, signers sign online, and the signed copies are stored in Zoho's cloud, with links to Zoho CRM, Zoho Books and other Zoho apps.

People look for an alternative because Zoho Sign's business plans are priced per user, and every signed contract lives in Zoho's cloud. A self-hosted OpenSign covers sending, signing in order, templates and completion certificates with no per-user fee, and keeps signed documents on your own server. It suits a business that doesn't need Zoho Sign's links to the rest of Zoho.
