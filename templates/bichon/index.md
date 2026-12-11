---
tagline: A light email archive for IMAP mailboxes and old PST and MBOX files.
category: documents
alternativeTo: [mailstore]
ease: some-setup
easeNote: You sign in with the default admin password, set a new one, then add each mailbox you want to archive or upload old mail files.
license: AGPL-3.0-only
goodFor: Small businesses and households that want a private, searchable archive of several mailboxes
features:
  - title: Archive every mailbox
    text: Connect any number of IMAP email accounts, including Gmail and Outlook, and Bichon keeps copying new mail on a schedule.
  - title: Search all your mail at once
    text: Find any word in subjects, message text, senders and recipients across every account, with filters for date, size, folder and tags.
  - title: Bring in old mail
    text: Upload EML, MBOX and Outlook PST files, a Gmail Takeout download or a Thunderbird profile into the same archive.
  - title: Read whole conversations
    text: Open an archived email with its attachments and see the rest of its thread and a list of your contacts.
  - title: Save disk space
    text: Mail is compressed and each duplicate stored once, and the dashboard shows how much space that saves.
  - title: Get your mail back out
    text: Export mail as MBOX files or put it back into the original mailbox.
  - title: Share it safely
    text: Give each person a role, choose which mailboxes they can see, and protect sign-in with two-step verification.
switching:
  gain:
    - No fee per mailbox in the free Community edition
    - Your email archive stays on your own server, not with a vendor
    - Mail from several providers and old PST or MBOX files in one search
    - A light app that runs on a small server with no separate database
  different:
    - Searching inside PDF and Word attachments, single sign-on and compliance tools such as legal hold are only in the paid Pro and Enterprise editions
    - Each mailbox is added on its own; there is no company-wide Google Workspace or Microsoft 365 connection
    - No direct import from a MailStore archive; export the mail as EML, MBOX or PST first
    - A young project that changes quickly, so read the release notes before you upgrade
faq:
  - q: Is Bichon free?
    a: Yes, Bichon's Community edition is free and open source under the AGPL-3.0 licence, with no limit on mailboxes, and you pay only for your server. Paid Pro and Enterprise editions add searching inside attachments, single sign-on and compliance tools; this page describes only the free edition.
  - q: Is Bichon a good alternative to MailStore?
    a: Yes, if you want one searchable copy of several mailboxes without a per-user licence. Bichon archives IMAP accounts, imports PST, EML and MBOX files, and searches across all of them. It has no MailStore importer, and retention locks, legal hold and journaling are paid features.
  - q: Is Bichon an email client?
    a: No, Bichon only archives and searches mail. It does not send, reply to or forward email, so you keep using your normal email app alongside it.
  - q: Can I import PST or MBOX files into Bichon?
    a: Yes. Bichon imports Outlook PST, MBOX (including a Gmail Takeout download), EML files and Thunderbird profiles through its web page, up to 2 GB for one PST file and 1 GB for one MBOX file.
  - q: How do I sign in to Bichon the first time?
    a: Sign in with the username admin and the default password admin@bichon, and Bichon then makes you choose a new admin password before it opens. Do this right after setup, because until then anyone who knows the default can sign in.
  - q: What server size do I need for Bichon?
    a: A small server with 1 GB of memory is enough to start, because Bichon is one light app with no separate database. The Bichon project suggests 4 CPU cores and 2 GB of memory for 10 or more accounts or more than 200 GB of mail, and the disk must grow with your archive.
  - q: How do I back up self-hosted Bichon?
    a: "Back up Bichon's one data volume (bichon-data), which holds the archived mail, the search index and the settings, and keep a copy of the BICHON_ENCRYPT_PASSWORD variable, which unlocks the saved mailbox passwords. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Bichon dashboard for a bakery's archive, showing 2 mail accounts, 120 archived emails, 42 attachments and 66.3% storage saved, a bar chart of new emails by day, and top-10 lists of senders, largest emails and largest attachments"
    caption: "The dashboard: how much mail is archived, the space saved and who sends the most."
  - src: screenshots/full-text-search.webp
    alt: "A Bichon search for the word croissant across all accounts, with 12 results from two mailboxes and filters for accounts, mailboxes, contacts, tags and time"
    caption: "One search across every archived mailbox."
  - src: screenshots/mailbox-message.webp
    alt: "The Bichon mailbox view with the INBOX folder, a list of archived emails with senders and previews, and an email about a wedding cake tasting open with its CSV attachment"
    caption: "Reading an archived email and its attachment."
---

Bichon is a free, open-source self-hosted email archive: it keeps a copy of the mail from all your IMAP mailboxes on your own server and lets you search every account at once, much like MailStore. It is an archiver, not an email app, so it does not send or reply to mail.

You connect each mailbox with its password or by signing in to Gmail or Outlook, and Bichon keeps copying new mail on a schedule. Old mail can come in from Outlook PST files, MBOX files, a Gmail Takeout download or a Thunderbird profile. Everything is compressed and duplicates are stored once. A bakery, for example, could archive the shop's order inbox and the owner's personal mailbox and find every wedding cake enquiry from the past five years in one search, even after the provider has deleted old mail.

Bichon works in any web browser. Several people can use it, each with a role and their own mailboxes. The free Community edition is open source; searching inside attachments, single sign-on and compliance tools come only with its paid editions. Other self-hosted archivers are compared on the [MailStore alternatives page](/alternatives/mailstore/).

Cloudgate installs Bichon on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in with the default admin password and set a new one straight away.
