---
app: mail-archiver
vs: mailstore
vsUrl: https://www.mailstore.com/en/products/mailstore-server/
title: "Mail Archiver vs MailStore: price and features"
description: "Mail Archiver vs MailStore: Mail Archiver is free, open-source email archiving on Linux; MailStore Server is paid Windows software. Compare cost and features."
lede: "Mail Archiver or MailStore comes down to cost and scale: Mail Archiver is free, open source and runs on a Linux server with no per-user fee, while MailStore Server is paid Windows software licensed per user. Mail Archiver suits small businesses and households archiving IMAP or Microsoft 365 mail. MailStore Server suits businesses that need Exchange and Google Workspace archiving, journaling, legal hold, an Outlook add-in and vendor support."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition or per-user fee; you pay only for the server"
    vs: "Starter kit from US$259 plus VAT for up to 5 users, with 12 months of update and support"
  - label: Hosting
    app: "On your own Linux server, used in a web browser"
    vs: "On your own Windows 11 or Windows Server 2016 to 2025 machine"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Proprietary"
  - label: Mail sources
    app: "IMAP, Microsoft 365 and Outlook.com; Gmail through IMAP; mbox and EML import"
    vs: "Microsoft 365, Exchange, Google Workspace, IMAP and POP3; PST and EML files"
  - label: Compliance
    app: "Retention rules, a lock against deleting archived mail and an access log"
    vs: "Retention policies, legal hold, journaling, auditing and an Auditor user type"
  - label: Search and access
    app: "Full-text search in the browser, users limited to their accounts, two-step sign-in and single sign-on"
    vs: "Full-text search, an Outlook add-in and Web Access for browsers, phones and tablets"
  - label: Export and restore
    app: "Export as mbox or zipped EML, restore to a mailbox or copy between mailboxes"
    vs: "Export or restore emails, folders or the whole archive in standard formats"
  - label: Import from MailStore
    app: "No direct importer; bring MailStore exports in as mbox or EML files"
    vs: "Not needed"
chooseApp:
  - "You want email archiving with no licence fee: Mail Archiver has no paid edition and no per-user limit."
  - "You would rather run a Linux server than keep a Windows machine for the archive."
  - "You archive IMAP, Microsoft 365 or Outlook.com mailboxes and want retention rules, a deletion lock and an access log at no cost."
  - "You want mail that can always leave as standard mbox or EML files, with open-source code (GPL-3.0) you can read."
chooseVs:
  - "You need legal hold and journaling, which archive mail before it reaches a mailbox; Mail Archiver has neither."
  - "You run Microsoft Exchange on your own servers, or archive many Google Workspace mailboxes, which MailStore connects to directly."
  - "Your staff work in Outlook and want the archive there through MailStore's Outlook add-in."
  - "You want a mature product with vendor support, including phone support on the Premium plan, rather than a project run mostly by one maintainer."
moving: "Mail Archiver cannot read a MailStore archive, so start by adding each live mailbox as an account: an IMAP server, a Microsoft 365 mailbox, or a personal Outlook.com account. For Microsoft 365 you can also import every mailbox in a tenant at once. Mail Archiver copies the existing mail and then checks for new mail every 15 minutes by default. Mail that now exists only in MailStore can come across as files: export it from MailStore as EML, then import the files, zipped, or an mbox file into an import-only account in Mail Archiver. MailStore's retention policies, legal holds and audit history do not carry over. Keep MailStore running until you have checked that the mail you must keep is searchable in Mail Archiver."
faq:
  - q: Is Mail Archiver better than MailStore?
    a: "Mail Archiver is better than MailStore for small businesses and households that want a free, open-source archive of IMAP or Microsoft 365 mail on a Linux server, with retention rules included. MailStore Server is better for businesses that need legal hold, journaling, Exchange archiving, an Outlook add-in and vendor support."
  - q: Is Mail Archiver free?
    a: "Yes. Mail Archiver is free and open source under the GPL-3.0 licence, with no paid edition or locked features, while MailStore Server is paid per user. To run Mail Archiver you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does MailStore cost compared with Mail Archiver?
    a: "As of December 2026, MailStore Server starts at US$259 plus VAT for a starter kit of up to five users, with 12 months of Standard Update and Support; larger licences are quoted on request. Mail Archiver has no licence fee at any size; you pay only for the server it runs on."
  - q: Can I import my MailStore archive into Mail Archiver?
    a: "Not directly. Mail Archiver has no MailStore importer, but it imports mbox files and zipped EML files, so mail exported from MailStore in one of those formats can be brought into Mail Archiver."
  - q: Does Mail Archiver need Windows like MailStore?
    a: "No. Mail Archiver runs on a Linux server with a PostgreSQL database and is used in a web browser. MailStore Server needs Windows 11 or Windows Server 2016 to 2025."
  - q: Is MailStore Home a free alternative to Mail Archiver?
    a: "MailStore Home is free only for private use at home, and it runs on a Windows 10 or Windows 11 computer. Mail Archiver is free for any use, including businesses, and runs on a server, so several people can search the same archive in a browser."
sources:
  - title: MailStore Server
    url: https://www.mailstore.com/en/products/mailstore-server/
  - title: MailStore Server licensing and scope of service
    url: https://www.mailstore.com/en/products/mailstore-server/how-to-buy/
  - title: MailStore Home
    url: https://www.mailstore.com/en/products/mailstore-home/
  - title: Mail Archiver
    url: https://mail-archiver.org
  - title: Mail Archiver documentation
    url: https://s1t5.github.io/mail-archiver/
  - title: Mail Archiver source code
    url: https://github.com/s1t5/mail-archiver
---

### Mail Archiver and MailStore pricing

As of December 2026, MailStore Server's starter kit costs from US$259 plus VAT for up to five users, and includes 12 months of Standard Update and Support. Update and support contracts run for one, two or three years, at two levels:

- **Standard**: updates and new major versions, and email support during business hours.
- **Premium**: adds hotfix versions, phone support and answers within 24 hours on working days.

MailStore shows no prices for more users or for support renewals; larger licences are quoted on request.

Mail Archiver has no licence fee, no paid edition and no limit on users or mailboxes. Your cost is the server and its disk: every email and attachment is stored in the app's PostgreSQL database, so storage grows with the mail you archive.

### Hosting: a Linux server or a Windows machine

MailStore Server runs on Windows 11 or Windows Server 2016 to 2025, and supports up to 2,000 users per installation. Mail Archiver runs on a Linux server next to its database and is used in a web browser, in 14 languages and with a dark mode. Both keep your mail on hardware you control; neither sends it to an outside service.

### Mail sources and search

Both copy mailboxes into one archive and keep adding new mail, so mail stays findable after it is deleted from the mail server.

- **Mail Archiver** archives IMAP mailboxes, Microsoft 365 through Microsoft Graph, and personal Outlook.com and Hotmail accounts, and can import every mailbox in a Microsoft 365 tenant at once. Gmail and Google Workspace are archived through IMAP, one mailbox at a time. It imports mbox and zipped EML files.
- **MailStore Server** also archives Microsoft Exchange, Google Workspace, POP3 servers, MDaemon, IceWarp and Kerio Connect, public folders, PST files and email clients such as Outlook.

Mail Archiver searches by word or phrase, filters by date, account and incoming or outgoing, and can search only the subject, sender, recipient or body. MailStore offers full-text search in its Web Access, which works on phones and tablets, and in an Outlook add-in.

### Compliance: retention, legal hold and journaling

MailStore Server includes retention policies, legal hold, journaling, event auditing and an Auditor user type for outside auditors, and protects the archive with AES-256 encryption and hash values.

Mail Archiver covers part of this for free. Retention rules delete mail from the mail server after a set number of days while the archive keeps its own copy for as long as you choose. An option stops anyone deleting archived mail, and an access log records sign-ins, opened emails, searches and exports. It has no legal hold or journaling, and it is not certified for any compliance standard.

### Export, restore and users

Mail Archiver exports whole accounts or chosen emails as mbox or zipped EML files, restores emails or whole mailboxes, and copies mail between mailboxes, which helps when you change mail provider. MailStore exports or restores emails, folders, mailboxes or the whole archive in standard formats, and can sign its exports.

Mail Archiver lets you add users who see only the accounts you give them, with two-step sign-in or single sign-on through OpenID Connect. It also has a read-only REST API. It has no phone app; use it in a phone's browser.
