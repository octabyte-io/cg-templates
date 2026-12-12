---
tagline: Keep your customers' personal data in its own encrypted vault.
category: security
alternativeTo: [skyflow]
ease: some-setup
easeNote: You sign in to the admin pages with the root token Cloudgate generated, then a developer connects your website or app to Databunker's API.
license: MIT
goodFor: Developers whose apps store customer personal data and need GDPR tools
features:
  - title: Store personal data encrypted
    text: Names, emails, phone numbers and other customer details are encrypted record by record, and nothing is kept in plain text.
  - title: Keep a token instead of the data
    text: Your app's own database keeps a random token for each customer, so a leaked copy of it shows no personal details.
  - title: See who looked at what
    text: An audit trail records every time a customer's record is created, read or changed, and by whom.
  - title: Record and withdraw consent
    text: Keep each customer's consents with their legal basis, and let customers withdraw them.
  - title: Answer GDPR requests
    text: Customers can ask to see, correct or delete their data, and your admin approves each request in the web pages.
  - title: Give customers a privacy page
    text: Customers sign in with a one-time code to see their profile, consents and access history, and can ask to be forgotten.
  - title: Delete old data on schedule
    text: Set how long records, audit entries and sessions are kept, and Databunker removes them when the time is up.
switching:
  gain:
    - Your customers' personal data stays on your own server, not with a vault provider
    - Free and open source under the MIT licence, with no fee per record
    - Consents, access history and forget-me requests come built in
  different:
    - A developer has to connect your website or app to its API; it is not a no-code tool
    - No payment card tokenization; that is in the paid Databunker Pro
    - It covers the data you store in it, not cookie banners or company-wide privacy paperwork
    - Lose the master key and the stored data cannot be read again
faq:
  - q: Is Databunker free?
    a: "Yes, the open-source Databunker is free under the MIT licence, including for commercial use, and you pay only for your server. Databunker Pro is a separate paid product; key rotation, multi-tenancy, record versioning, fine-grained access control, encrypted file storage and payment card tokenization are only in Pro."
  - q: Is Databunker a good alternative to Skyflow?
    a: Yes, if you want to keep customer records out of your main database in a vault you run yourself. Like Skyflow, Databunker stores personal data encrypted and gives your app tokens instead; unlike Skyflow, it has no payment card tokenization in its free edition and fewer ready-made integrations.
  - q: Does Databunker help with GDPR requests such as the right to be forgotten?
    a: "Yes, Databunker has built-in support for the right of access, correction, consent withdrawal, data portability and the right to be forgotten for the records it stores. Customers make requests from its privacy page and your admin approves them; a deleted record is gone from Databunker without touching your other systems."
  - q: Do I need a developer to use Databunker?
    a: Yes, Databunker is a vault your own website or app talks to through its API, so someone has to change your software to store customer details there. Once that is done, your staff and customers use its web pages for requests, consents and history.
  - q: How do I sign in to self-hosted Databunker the first time?
    a: "You sign in to the admin pages with the root token Cloudgate generated, the DATABUNKER_ROOTTOKEN value on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). Keep it private: the same token gives full access to the API. Customers' one-time sign-in codes are sent by email or text message, so they work only after you add a mail server or SMS gateway."
  - q: How do I back up self-hosted Databunker?
    a: "Back up the databunker-db-data volume, which holds the PostgreSQL database with every encrypted record, consent and audit entry, and keep a copy of the MASTER_KEY, DATABUNKER_ROOTTOKEN and POSTGRES_PASSWORD variables somewhere safe. Without the master key, a backup cannot be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/user-profile.webp
    alt: "The Databunker customer privacy page, My profile data, with a menu for Profile, Data, My Consents, History and Logout, editable fields for email, first name, last name and phone, a yellow Forget me button and a blue Save button"
    caption: "A customer's own privacy page: edit their details or ask to be forgotten."
    credit: { text: "Databunker · MIT", url: "https://github.com/securitybunker/databunker/blob/master/images/ui-profile-edit-and-save.png" }
  - src: screenshots/consent-management.webp
    alt: "The Databunker Consent Management page listing three consents, contract-approval, send-sms and send-sms-twilio-on-login, each with its creation date, the identity used, the lawful basis, Consent Given: yes and a Withdraw link"
    caption: "Every consent with its legal basis, and a link to withdraw it."
    credit: { text: "Databunker · MIT", url: "https://github.com/securitybunker/databunker/blob/master/images/ui-consent-management.png" }
  - src: screenshots/access-history.webp
    alt: "The Databunker Profile activity access history table, with columns for time, who accessed, user record identifier and activity, listing entries such as create user record, create user app record, change user app record and get user app record"
    caption: "The access history: who created, read or changed a record, and when."
    credit: { text: "Databunker · MIT", url: "https://github.com/securitybunker/databunker/blob/master/images/ui-audit-log.png" }
---

Self-hosted Databunker is an open-source vault for your customers' personal data, an alternative to Skyflow that keeps names, emails, phone numbers and ID details encrypted on your own server instead of in your app's main database. Your website or app sends each customer record to Databunker and keeps only a random token, so a leaked database copy or a careless query reveals no personal details.

Databunker also handles the GDPR side. It records who read or changed each record, stores consents with their legal basis, deletes old data on a schedule you set, and gives customers a privacy page where they can see their data, withdraw consent or ask to be forgotten. An online shop, for example, could keep its customers' contact details in Databunker and answer a "delete my data" email with one approved request instead of a search through every system.

It is a tool for developers: your software talks to it through its API, with ready-made modules for Node.js. The free edition covers encrypted records, tokens, consents and requests; payment card tokenization and enterprise features are in the paid Databunker Pro.

Cloudgate installs Databunker on a server Cloudgate provides or one you connect, with the PostgreSQL database it needs, and gives it a secure web address.
