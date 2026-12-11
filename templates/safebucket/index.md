---
tagline: Self-hosted team file sharing with share links and an audit log.
category: files-photos
alternativeTo: [wetransfer, sharefile, box]
ease: easy
easeNote: Sign in with the admin email you entered and the password from the app's variables page, then create your first bucket and invite your team.
license: Apache-2.0
goodFor: Teams that share files with staff and clients and want roles, share links and a record of every download
features:
  - title: Shared buckets with roles
    text: Keep files in buckets with folders, and make each member an owner, contributor or viewer, with guest accounts for clients.
  - title: Share links with a password and expiry
    text: Share a file, a folder or a whole bucket by link, with an optional password, expiry date and view limit; recipients need no account.
  - title: Collect files from others
    text: Turn on uploads for a folder or bucket link so clients send files back, with a limit on how many and how big.
  - title: See every download
    text: An activity log records sign-ins, uploads, downloads, deletions and member changes, searchable by person, action and date.
  - title: Older versions and a trash
    text: Uploading a file again keeps the old versions to download or restore, and deleted files wait in the trash for 7 days.
  - title: Preview without downloading
    text: Open images, videos, audio, PDFs and text files in the browser, comment on them, or download a selection as one ZIP.
  - title: Two-step sign-in
    text: Each person can add an authenticator app to their account, and files can be set to expire on a date.
switching:
  gain:
    - No fee per user, transfer or gigabyte; the limit is your server's disk
    - Your files stay on your own server, not with another company
    - A record of who uploaded, downloaded or deleted each file
    - Uploads and downloads go straight to file storage, so large files don't slow the app
  different:
    - No desktop sync client and no phone apps; everything happens in the web browser
    - Invitations, share alerts and password resets are only emailed once you add your email server's details
    - Old transfers, folders and links don't move across automatically
    - No e-signatures or office document editing
faq:
  - q: Is Safebucket free?
    a: Yes. Safebucket is free, open-source software under the Apache-2.0 licence, with no paid edition or locked features. You pay only for your server and its disk.
  - q: Is Safebucket a good alternative to WeTransfer?
    a: Yes, if you share files as a team. Like WeTransfer, Safebucket sends a link with an optional password and expiry, and recipients need no account; it adds shared buckets with roles, an activity log of every download, and links clients can upload through. It has no phone apps and can't import old transfers.
  - q: Can clients send files to me through Safebucket?
    a: Yes. In Safebucket you share a folder or a whole bucket by link and turn on uploads, so clients send files back without an account; you can limit how many files they upload and how big each one is. You can also invite a client as a guest who sees only the buckets you add them to.
  - q: How do I sign in to Safebucket the first time?
    a: Sign in to Safebucket with the admin email you entered when installing and the password Cloudgate created, shown on the app's variables page. Safebucket sets the admin password back to that value every time it starts, so change it on the variables page rather than in the app. Then create a bucket and invite your team.
  - q: Does Safebucket send emails?
    a: Yes, once you add your email server's details, which you can do when installing or later on the app's variables page. Safebucket then emails invitations, upload and download alerts, and password resets; until then, those emails are only saved on the server.
  - q: Can my team sign in with single sign-on?
    a: Yes, Safebucket can use any OpenID Connect provider or an LDAP or Active Directory server, but this setup starts with email and password accounts only, and turning single sign-on on takes extra settings. Two-step sign-in with an authenticator app works straight away.
  - q: How do I back up self-hosted Safebucket?
    a: "Back up Safebucket's database volume (safebucket-db-data), which holds users, buckets and share links, its file storage volume (safebucket-s3-data), which holds the files themselves, and its data volume (safebucket-data) with the activity log, and keep a copy of the TOKEN_SECRET, MFA_ENCRYPTION_KEY, POSTGRES_PASSWORD, S3_ACCESS_KEY and S3_SECRET_KEY variables; without MFA_ENCRYPTION_KEY, two-step sign-in stops working. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/bucket-files.webp
    alt: "A Safebucket bucket named Engineering: a purple sidebar with Home, Activity, an Administration section (Dashboard, Activity, Users, Buckets, Settings) and the bucket list; tabs for Files, Activity, Trash, Members, Share links and Settings; a file list with one uploaded file, its size, upload date and an Uploaded status; an Email Notifications panel with upload and download switches; and an upload panel saying 1 of 1 uploaded"
    caption: "A bucket's files, with tabs for its activity, trash, members and share links."
    credit:
      text: "Safebucket · Apache-2.0"
      url: https://github.com/safebucket/safebucket/blob/v0.9.3/assets/list_view.png
---

Safebucket is self-hosted, open-source file sharing for teams, an alternative to WeTransfer, ShareFile and Box that keeps your files on your own server. You put files in shared buckets, choose who can view or change them, and share any file, folder or whole bucket by link with an optional password, expiry date and view limit.

People you share with don't need an account, and a link can also accept uploads, so clients send files back the same way. Every sign-in, upload, download and deletion goes into an activity log, uploading a file again keeps its earlier versions, and deleted files wait in a trash before they go for good. An architecture firm, for example, could keep a bucket per project, give each client a guest account or an upload link for their plans, and see exactly when each drawing was downloaded.

Uploads and downloads go straight between the browser and file storage, so very large files don't slow the app down. Safebucket works in any web browser in English, French or German, with two-step sign-in. Add your email server's details to send invitations and alerts.

Cloudgate installs Safebucket on a server Cloudgate provides or one you connect, gives it and its file storage secure web addresses, and creates the admin account with the email you enter.
