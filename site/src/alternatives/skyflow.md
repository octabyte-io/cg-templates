---
apps:
  databunker:
    fit: "Does the same main job as Skyflow: your app sends customer personal data to Databunker, which stores each record encrypted and gives back a token your own database keeps instead. It adds an audit trail of every read and change, consent records, GDPR requests that your admin approves and a privacy page where customers see their own data. The free edition has no payment card tokenization, key rotation or fine-grained access policies, which are in the paid Databunker Pro, and it has far fewer ready-made integrations."
    import: no
moving: |
  There is no import from Skyflow, so a developer moves the records through the two APIs. Sign in to Databunker's admin pages with the root token Cloudgate generated, and keep the master key and root token somewhere safe, since the data cannot be read without the master key. Then have a script read each record from Skyflow and create it in Databunker through its REST API, storing the new Databunker token in your app's database in place of the Skyflow one. Point your app's reads and writes at Databunker, check the audit trail shows them, and only then delete the data from Skyflow.
faq:
  - q: "Does Databunker tokenize payment card numbers like Skyflow?"
    a: "No, not the free edition. The open-source Databunker stores personal data such as names, emails, phone numbers and addresses. Payment card tokenization is only in the paid Databunker Pro."
  - q: "How does Databunker keep personal data safe?"
    a: "Every record is encrypted with AES-256, nothing is kept in plain text, and your app's database holds only a random token for each customer. An audit trail records every time a record is created, read or changed, and by whom."
  - q: "Can I search Databunker records by name?"
    a: "No. Records are looked up by email, phone, login name, a custom index or token, through hashed indexes, so plain-text search by name is not possible."
developer: "Yes. Cloudgate installs Databunker and gives it a secure web address, but Databunker is a back-end service with no data entry screens for staff: a developer changes your website or app to send customer records to its API and keep the tokens it returns, just as with Skyflow."
---

Skyflow is a hosted data privacy vault: companies send sensitive data such as personal details and payment card numbers to Skyflow, which stores it encrypted and returns tokens their own systems keep instead, with access policies and many ready-made integrations. It is sold on custom enterprise pricing.

Teams look for a Skyflow alternative when an enterprise contract is more than a small company needs, or when they want customer personal data kept on their own server rather than with another provider. Self-hosted Databunker, open source under the MIT licence, does the same vault job for personal data: encrypted records, tokens instead of the data, an audit trail, consents and GDPR requests, with no fee per record, though card tokenization and some enterprise controls are only in the paid Databunker Pro.
