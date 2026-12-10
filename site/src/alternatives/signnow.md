---
apps:
  opensign:
    fit: "Covers SignNow's everyday job: upload a PDF, Word file or image, add signers in a set order, place signature, initials, date, checkbox, dropdown and other fields, and send it, with email one-time codes for guest signers, reminders, expiry, templates and a completion certificate. API tokens, webhooks, teams and bulk sending are only on OpenSign's paid cloud plans, and signed PDFs use a self-signed certificate unless you add your own."
    import: no
moving: |
  OpenSign cannot import from SignNow. Download your signed documents and their audit trails from SignNow and keep them as your archive. In OpenSign, create the admin account on the first screen straight after install, then add your email server so signing requests go out by email; until then you can copy each signing link and send it yourself. Upload the documents you send most often and save them as templates with their fields in place, and add the people you send to in the contact book. Send a test document to yourself and a colleague before the first real contract.
faq:
  - q: "Do OpenSign signers need an account?"
    a: "No. Signers open the link in their email and sign in the browser. OpenSign can ask guest signers for a one-time code sent to their email first."
  - q: "Does self-hosted OpenSign have an API like SignNow?"
    a: "No. API tokens and webhooks are on OpenSign's paid cloud plans, not in the self-hosted app. If you need to send documents from your own software, look at Documenso or DocuSeal, which include an API when self-hosted."
  - q: "Will PDF readers trust OpenSign's signatures?"
    a: "Not by default. Each OpenSign install creates its own self-signed certificate, so PDF readers may show the signature as untrusted. Add a certificate from a trusted authority if your documents need that."
---

SignNow, from airSlate, is an online e-signature service. You upload a document, add fields and signers, and send it; signers sign in the browser or on their phone, and everyone gets the signed copy with an audit trail. Higher plans add features such as bulk sending, payments and conditional documents.

People look for an alternative because SignNow is a subscription, with the useful extras on the more expensive plans, and every signed contract is stored on its servers. A self-hosted OpenSign handles the same upload, place fields, send and sign flow with no per-document fee, and adds a document drive and contact book, with signed PDFs kept on your own server.
