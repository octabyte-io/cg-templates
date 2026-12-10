---
tagline: A self-hosted email archive to search, export and keep for years.
category: documents
alternativeTo: [mailstore]
ease: some-setup
easeNote: You sign in with the username you chose and the password Cloudgate created, set a new password, then add each mail account you want to archive with its sign-in details.
license: GPL-3.0-only
goodFor: Small businesses and households keeping years of IMAP or Microsoft 365 email searchable, with retention rules in the free app
features:
  - title: Archive several mail accounts
    text: Copy mail on a schedule from any IMAP mailbox, Microsoft 365, Outlook.com and Gmail, every 15 minutes by default.
  - title: Find any email fast
    text: Search all archived mail by word or phrase, filter by date, account and incoming or outgoing, or search only the subject, sender or body.
  - title: Read mail with its attachments
    text: Open any archived email with its text and attachments, and download the attachments again.
  - title: Bring in old mail
    text: Import mbox files and zipped EML files, keeping their folders, so mail from old accounts sits in the same archive.
  - title: Export and restore
    text: Export whole accounts or chosen emails as mbox or EML files, or copy them back into a mailbox, which also helps when moving to a new mail provider.
  - title: Free up your mail server
    text: Set a retention rule that deletes mail from the server after a number of days while the archive keeps its own copy for as long as you choose.
  - title: Keep a record of who did what
    text: An access log lists sign-ins, opened emails, searches and exports, and an option can stop anyone deleting archived mail.
  - title: Share it safely
    text: Add users who see only the accounts you give them, with two-step sign-in or single sign-on through your identity provider.
switching:
  gain:
    - No licence fee per user or mailbox; the whole app is free and open source
    - Runs on your own Linux server instead of a Windows machine
    - Retention rules, a deletion lock and an access log are included at no cost
    - Archived mail stays on your server and can leave again as standard mbox or EML files
  different:
    - No direct import of a MailStore archive; export it to EML or mbox first
    - Gmail and Google Workspace are archived through IMAP, one mailbox at a time
    - A smaller project, run mostly by one maintainer
    - Not certified for any legal compliance standard
faq:
  - q: Is Mail Archiver free?
    a: Yes, Mail Archiver is free and open source under the GPL-3.0 licence, with no paid edition or locked features. You pay only for your server.
  - q: Is Mail Archiver a good alternative to MailStore?
    a: Yes, if you want a searchable copy of your IMAP or Microsoft 365 email with retention rules on your own server and no per-user licence. Mail Archiver cannot open a MailStore archive directly, so export your old mail from MailStore as EML or mbox files and import those.
  - q: Which email accounts can Mail Archiver archive?
    a: Mail Archiver archives any IMAP mailbox, Microsoft 365 business mailboxes, personal Outlook.com and Hotmail accounts, and Gmail through IMAP. It can also hold mail imported from mbox and EML files in an import-only account.
  - q: Is Mail Archiver an email client or a mail server?
    a: No, Mail Archiver is neither. It copies mail from the accounts you already use into a searchable archive; you keep sending and reading mail with your usual provider and app.
  - q: How do I sign in to Mail Archiver the first time?
    a: Sign in with the admin username you chose during setup (admin unless you changed it) and the password Cloudgate created, shown on the app's variables page. Mail Archiver then asks for a new password of at least 10 characters with an upper-case letter, a lower-case letter, a number and a symbol.
  - q: Where does Mail Archiver keep my email?
    a: Mail Archiver stores every archived email and attachment in its own database on your server, so nothing goes to an outside service. Plan disk space for the size of the mailboxes you archive, since the database grows with them.
  - q: How do I back up self-hosted Mail Archiver?
    a: "Back up Mail Archiver's database volume (mail-archiver-db-data), which holds every archived email, attachment, user and setting, and its keys volume (mail-archiver-keys), and keep a copy of the POSTGRES_PASSWORD variable. The logs volume (mail-archiver-logs) holds only log files. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Mail Archiver dashboard for a bakery's archive, with tiles for 420 emails (294 incoming, 126 outgoing), 1 account, 99 attachments and a 9.6 MB database, a bar chart of incoming and outgoing emails per month for 2026, and a donut chart of the top senders"
    caption: "The dashboard: how much mail is archived, month by month, and who sends the most."
  - src: screenshots/search.webp
    alt: "The Mail Archiver email archive searched for the word invoice, with date range, account and direction filters, help for subject, from, to and body searches, an INBOX folder tree and 32 results listing subject, sender, recipient, date and attachment icons"
    caption: "Searching the archive with filters and field searches."
  - src: screenshots/email-details.webp
    alt: "One archived incoming email titled Invoice 2026-514 for butter and cream, showing its account, folder, sender, recipient and date, an attached PDF with a Download All Attachments button, the message text, and buttons to export it as EML, copy it to a mailbox or delete it"
    caption: "An archived email with its attachment, ready to export or copy back to a mailbox."
---

Mail Archiver is free, open-source software for a self-hosted email archive, an alternative to MailStore that copies the mail from your IMAP, Microsoft 365, Outlook.com and Gmail accounts into one searchable archive on your own server. It is not a mail server or an email app: you keep using your usual mailbox, and Mail Archiver keeps a copy, checking for new mail every 15 minutes by default.

From one web page you can search years of mail by word, sender, date or account, open any email with its attachments, and export mail as mbox or EML files or copy it back into a mailbox. Retention rules can clear old mail off your mail server while the archive keeps it, and an access log records who opened, searched or exported what. A bakery, for example, could keep every supplier invoice and catering order for as long as its accountant asks, then find one in seconds.

It works in any web browser, in 14 languages and with a dark mode, and lets you add users who see only the accounts you give them. There is no phone app.

Cloudgate installs Mail Archiver with its database on a server Cloudgate provides or one you connect, and gives it a secure web address. Sign in with the admin account and set a new password.
