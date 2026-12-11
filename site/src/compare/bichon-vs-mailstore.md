---
app: bichon
vs: mailstore
vsUrl: https://www.mailstore.com/en/products/mailstore-server/
title: "Bichon vs MailStore: price and features"
description: "Bichon vs MailStore: Bichon is free, open-source email archiving in one light container; MailStore Server is paid Windows software. Compare cost and features."
lede: "Bichon or MailStore comes down to cost and compliance: Bichon's free Community edition is open source, runs in one light container and has no per-mailbox fee, while MailStore Server is paid Windows software that includes retention policies, legal hold and journaling. Bichon suits small businesses and households that want one searchable archive of several IMAP mailboxes. MailStore Server suits businesses that must prove retention and want an Outlook add-in and vendor support."
checked: 2026-12
glance:
  - label: Price
    app: "Community edition free; Pro from €172 and Enterprise from €440 the first year for 1 to 10 accounts"
    vs: "Starter kit from US$259 plus VAT for up to 5 users, with 12 months of update and support"
  - label: Hosting
    app: "On your own server as one container, with no separate database or search engine"
    vs: "On your own Windows 11 or Windows Server 2016 to 2025 machine"
  - label: Source code
    app: "Open source, AGPL-3.0 (Community edition); Pro and Enterprise are commercial"
    vs: "Proprietary"
  - label: Mail sources
    app: "IMAP accounts with a password or OAuth 2.0, one account at a time; an SMTP receiver for new mail"
    vs: "Microsoft 365, Exchange, Google Workspace, IMAP and POP3; PST and EML files"
  - label: Search
    app: "Full-text search of subject, body, senders and recipients across all accounts; attachment text in Pro"
    vs: "Full-text search in Web Access and an Outlook add-in"
  - label: Compliance
    app: "Audit log in Pro; legal hold, retention locks and journaling in Enterprise"
    vs: "Retention policies, legal hold, journaling, auditing and an Auditor user type included"
  - label: Import and export
    app: "Imports EML, MBOX and Outlook PST files; exports MBOX"
    vs: "Exports or restores emails, folders or the whole archive in standard formats"
  - label: Import from MailStore
    app: "No direct importer; bring MailStore exports in as EML or PST files"
    vs: "Not needed"
chooseApp:
  - "You want email archiving with no licence fee: Bichon's Community edition has no limit on accounts."
  - "You would rather run one small container on Linux than keep a Windows machine for the archive."
  - "You want mail from several IMAP accounts and old PST, MBOX or EML files in one search."
  - "You want open-source code (AGPL-3.0) you can read, and mail that can leave as MBOX files."
chooseVs:
  - "You must meet retention rules: MailStore Server includes retention policies, legal hold and journaling, which Bichon keeps for its paid Enterprise edition."
  - "You archive Microsoft Exchange, a whole Google Workspace or Microsoft 365 organisation, or POP3 mailboxes, which MailStore connects to directly."
  - "Your staff work in Outlook and want the archive there through MailStore's Outlook add-in."
  - "You want a mature product with vendor support, including phone support on the Premium plan, rather than a young project that changes quickly."
moving: "Bichon cannot read a MailStore archive, so start with the live mailboxes. Sign in to Bichon as admin with the default password admin@bichon, set a new one as it asks, then add each mailbox as an IMAP account, with a password or OAuth 2.0 sign-in. Bichon copies the existing mail and keeps syncing new mail on a schedule. Mail that now exists only in MailStore can come across as files: export it from MailStore as EML or PST and upload it into a local account in Bichon. The web page takes PST files up to 2 GB and EML files up to 100 MB each; larger files go through the bichon-cli tool on the server. MailStore's retention policies, legal holds and audit history do not carry over. Keep MailStore running until you have checked that the mail you must keep is searchable in Bichon."
faq:
  - q: Is Bichon better than MailStore?
    a: "Bichon is better than MailStore for small businesses and households that want a free, open-source archive of several IMAP mailboxes in one light container. MailStore Server is better for businesses that need retention policies, legal hold and journaling included, Exchange archiving, an Outlook add-in and vendor support."
  - q: Is Bichon free?
    a: "Yes. Bichon's Community edition is free and open source under the AGPL-3.0 licence, with no limit on accounts, while MailStore Server is paid per user. Searching inside PDF and Word attachments, single sign-on, legal hold and journaling are in Bichon's paid Pro and Enterprise editions. To run Bichon you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does MailStore cost compared with Bichon?
    a: "As of December 2026, MailStore Server starts at US$259 plus VAT for a starter kit of up to five users, with 12 months of Standard Update and Support; larger licences are quoted on request. Bichon's Community edition has no licence fee. For 1 to 10 accounts, Bichon Pro costs €172 the first year and €34 a year after, and Enterprise €440 and then €170 a year, excluding VAT."
  - q: Can I import my MailStore archive into Bichon?
    a: "Not directly. Bichon has no MailStore importer, but it imports EML, MBOX and Outlook PST files, so mail exported from MailStore as EML or PST can be brought into Bichon."
  - q: Does Bichon need Windows like MailStore?
    a: "No. Bichon runs as a single container or binary with its search index and storage built in, and is used in a web browser. MailStore Server needs Windows 11 or Windows Server 2016 to 2025."
  - q: Is Bichon an email client like Outlook?
    a: "No. Bichon only archives and searches mail; it does not send, reply to or forward email. MailStore Server is also an archive, but it adds an Outlook add-in so staff can search it from Outlook."
sources:
  - title: MailStore Server
    url: https://www.mailstore.com/en/products/mailstore-server/
  - title: MailStore Server licensing and scope of service
    url: https://www.mailstore.com/en/products/mailstore-server/how-to-buy/
  - title: Bichon editions and pricing
    url: https://bichon.rustmailer.com/docs/editions
  - title: Bichon import and export
    url: https://bichon.rustmailer.com/docs/import-export
  - title: Bichon FAQ
    url: https://bichon.rustmailer.com/docs/faq
  - title: Bichon source code
    url: https://github.com/rustmailer/bichon
---

### Bichon and MailStore pricing

As of December 2026, MailStore Server's starter kit costs from US$259 plus VAT for up to five users, and includes 12 months of Standard Update and Support. Update and support contracts run for one, two or three years, at two levels:

- **Standard**: updates and new major versions, and email support during business hours.
- **Premium**: adds hotfix versions, phone support and answers within 24 hours on working days.

MailStore shows no prices for more users on that page; larger licences come from its calculator or a quote.

Bichon's Community edition has no licence fee and no limit on accounts. Your cost is the server and its disk. Bichon also sells two commercial editions, priced in euros excluding VAT for 1 to 10 accounts:

- **Pro**: €172 for the first year, then €34 a year.
- **Enterprise**: €440 for the first year, then €170 a year.

Each includes 12 months of updates, and renewal is optional.

### Hosting: one container or a Windows server

MailStore Server runs on Windows 11 or Windows Server 2016 to 2025, and supports up to 2,000 users per installation. Bichon is a single program, shipped as a container, with its search index, mail storage and settings built in, so it needs no separate database or search engine. The Bichon project suggests 4 CPU cores and 2 GB of memory for 10 or more accounts or more than 200 GB of mail, with an SSD for the index. Both keep your mail on hardware you control.

### Mail sources and search

Both copy mailboxes into one archive and keep adding new mail, so mail stays findable after it is deleted from the mail server.

- **Bichon** archives IMAP accounts, signing in with a password or OAuth 2.0, and adds each account on its own. It can also receive mail at delivery time through a built-in SMTP receiver. It imports EML, MBOX (including a Gmail Takeout download) and Outlook PST files.
- **MailStore Server** also archives Microsoft Exchange, whole Google Workspace and Microsoft 365 organisations, POP3 servers, MDaemon, IceWarp and Kerio Connect, public folders and email clients such as Outlook.

Bichon searches subjects, message text, senders and recipients across every account at once, with filters for date, size, folder and tags, and groups emails into threads. Its free edition indexes details about attachments, not the text inside them; searching inside PDF and Word attachments is a Pro feature. MailStore offers full-text search in Web Access, which works on phones and tablets, and in an Outlook add-in.

### Compliance: what Bichon keeps for paid editions

MailStore Server includes retention policies, legal hold, journaling, event auditing and an Auditor user type for outside auditors, and protects the archive with AES-256 encryption and hash values.

In Bichon, these tools are paid. Pro adds a tamper-evident audit log and integrity checks. Enterprise adds SMTP journaling, legal hold, a minimum retention lock against deletion, GDPR erasure requests and a compliance officer role. The free Community edition archives, searches, de-duplicates and backs up mail, but it has none of these compliance tools.

### Users, backups and export

Bichon's Community edition lets several people use the archive, each with a role and only the accounts you give them, with two-step sign-in by authenticator app and scoped API tokens. Single sign-on through OIDC or LDAP is a Pro feature. It makes incremental backups to S3-compatible storage or a local folder, exports mail as MBOX files, and has a REST API. It has no phone app; use it in a phone's browser.

MailStore exports or restores emails, folders, mailboxes or the whole archive in standard formats, and can sign its exports.
