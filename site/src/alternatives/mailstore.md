---
apps:
  open-archiver:
    fit: "Archives every mailbox in Google Workspace or Microsoft 365, or any IMAP account, keeps syncing new mail, and searches the full text of messages and attachments, including PDFs and Word files. It also imports PST, EML and Mbox files and checks each stored email for changes. MailStore Server is the more mature product, with compliance features included; in Open Archiver, retention policies, legal holds, audit logs, journaling and single sign-on are in the paid Enterprise edition."
    import: no
  mail-archiver:
    fit: "Closer to MailStore for a small business or household: it archives IMAP mailboxes, Microsoft 365 and personal Outlook.com accounts on a schedule, with full-text search, export to mbox or EML, restore to a mailbox, retention policies, a lock against deleting archived mail, an access log, several users and single sign-on, all free under the GPL. It is a younger, smaller project than MailStore, and it reaches Gmail and Google Workspace only through IMAP, one mailbox at a time."
    import: no
  bichon:
    fit: "The lightest to run: one container with its search index and mail storage built in, so no separate database or search engine. It archives IMAP accounts, including Gmail and Outlook through OAuth, keeps syncing them, searches every account at once, and imports PST, EML, MBOX and Thunderbird profiles, all in its free, open-source Community edition. It archives one account at a time rather than a whole Microsoft 365 or Google Workspace tenant, and searching inside PDF and Word attachments, single sign-on, legal hold, retention locks and journaling are in its paid Pro and Enterprise editions."
    import: no
moving: |
  Open Archiver cannot read a MailStore archive, so start by connecting the live mailboxes. For Google Workspace, a super admin creates a service account with domain-wide delegation in Google Cloud; for Microsoft 365, an admin registers an app in Microsoft Entra with mail read permissions. Add the source in Open Archiver and it finds every user and copies their mail, then keeps syncing. Older mail that only exists in MailStore can come across as files if you export it from MailStore as EML or PST and import those into Open Archiver. Mail Archiver works the same way: add each IMAP or Microsoft 365 mailbox as an account, or import every mailbox in a Microsoft 365 tenant at once, and it copies the mail and keeps syncing. Mail exported from MailStore as mbox or EML can be imported into an account of its own. Sign in with the admin password Cloudgate shows, and choose a new one when it asks. Bichon has no MailStore importer either: sign in as admin with the password admin@bichon and set a new one straight away, as it asks, then add each mailbox as an IMAP account, with OAuth for Gmail and Outlook, and it copies the mail and keeps syncing. Mail exported from MailStore as EML, MBOX or PST can be uploaded into a local account. Keep MailStore running until you have checked that the mail you must keep is searchable in the new archive.
faq:
  - q: "Can Open Archiver import a MailStore archive?"
    a: "Not directly. Open Archiver has no MailStore importer. It imports PST, EML and Mbox files, so mail exported from MailStore in one of those formats can be brought in."
  - q: "Does Open Archiver include retention policies and legal holds?"
    a: "Not in the free edition. Retention policies, legal holds, audit logs, encryption at rest, SMTP journaling and single sign-on are in Open Archiver's paid Enterprise edition. The free edition archives, searches and checks the integrity of each email."
  - q: "Which MailStore alternative has retention policies for free?"
    a: "Mail Archiver. Its free, open-source app includes retention policies, an option that stops anyone deleting archived mail, and a log of who opened, searched or exported what. In Open Archiver those features are in the paid Enterprise edition."
  - q: "Can Mail Archiver import a MailStore archive?"
    a: "Not directly. Mail Archiver imports mbox and EML files, so mail exported from MailStore in one of those formats can be brought in."
  - q: "Does Open Archiver need Windows?"
    a: "No. Open Archiver runs on a Linux server and you use it in your browser. It needs at least 4 GB of memory, and storage grows with the size of your archive. Mail Archiver and Bichon run on Linux too."
  - q: "Can Bichon import a MailStore archive?"
    a: "Not directly. Bichon has no MailStore importer, but it imports EML, MBOX and Outlook PST files, so mail exported from MailStore in one of those formats can be brought in."
  - q: "Which MailStore alternative is lightest to run?"
    a: "Bichon. It is a single container with its search index and mail storage built in, with no separate database or search engine. Open Archiver runs PostgreSQL, Meilisearch and Redis alongside it, and Mail Archiver needs PostgreSQL."
---

MailStore Server is email archiving software for small and mid-size businesses. It runs on a Windows server, keeps a copy of every email from Microsoft 365, Exchange, Google Workspace or IMAP mail servers in one central archive, and lets staff search it. It is licensed per user.

People look for an alternative when they would rather not run a Windows server for the archive, or pay for a licence for each mailbox. A self-hosted Open Archiver does the core job on a Linux server: it copies every mailbox into one archive, keeps it searchable after mail is deleted or staff leave, and stores each email as a standard file. Mail Archiver does the same for IMAP and Microsoft 365 mailboxes and includes retention policies, a deletion lock and an access log in its free app. Bichon is the lightest of the three to run, a single container that archives IMAP accounts and imports PST files, with its compliance features in paid editions. Organisations that must prove retention for legal reasons should check whether they need the compliance features of Open Archiver's paid edition.
