---
apps:
  nextcloud:
    fit: "Works much like Dropbox: a desktop app keeps a folder in sync, phone apps upload photos, and you share files by link with a password or expiry date. It adds calendars, contacts and online office editing, and has no device limit."
    import: partly
  seafile:
    fit: "Does one job, file sync and sharing, and is known for fast, dependable sync of many files. It has desktop apps for Windows, macOS and Linux, phone apps with photo upload, share links with passwords and expiry dates, file history and encrypted libraries. It has no calendars or office suite, and its free edition searches file names only."
    import: no
  opencloud:
    fit: "Works like Dropbox for files: desktop apps for Windows, macOS and Linux keep folders in sync and can show files without downloading them, phone apps open your files, and share links can have a password, an expiry date or upload-only access. Team files live in Spaces, shared drives that stay when someone leaves. It runs as one container with no database, but this template has no office editor and its search finds file names, tags and types, not the words inside files."
    import: no
  owncloud-infinite-scale:
    fit: "Files only, like Dropbox: desktop sync apps for Windows, macOS and Linux, Android and iOS apps, share links with passwords, file versions and a trash bin, plus Spaces, shared team drives whose files stay put when people leave. It runs as one program with no database to look after. It has no calendars or office suite, and editing documents in the browser needs a separate Collabora or ONLYOFFICE server."
    import: no
  copyparty:
    fit: "A lighter choice for sharing rather than syncing: upload files of any size in the browser, send share links with a password and expiry time, collect files through upload-only folders, and open your files as a network drive over WebDAV. It has no two-way sync, no desktop sync app, no file version history and no trash bin, and users are added in a settings file."
    import: no
  owncloud-server:
    fit: "The classic ownCloud server: shared folders, public links with a password and expiry date, file versions, a trash bin, comments and an activity feed, with phone apps for Android and iOS and sync through the ownCloud desktop app 6.x, since the newer 7.x app works only with Infinite Scale. It can mount your Dropbox as external storage so you can copy files across. It needs a database, has no Spaces, and some business features, such as SAML sign-in and ransomware protection, are in ownCloud's paid Enterprise edition."
    import: partly
  sync-in:
    fit: "Syncs folders on Windows, macOS and Linux with its desktop app, and shares files through links you can protect with a password, an expiry date and an access limit, with shared team spaces, comments and file locking. It is files only, kept as ordinary files on your server's disk. It has no version history yet and no phone app of its own; phones connect through third-party WebDAV apps."
    import: no
  pydio-cells:
    fit: "Shares files through team workspaces and project Cells that can include people outside your company, with share links, upload-only links, file versions and phone apps for iPhone and Android. It is a weaker Dropbox replacement for syncing: Pydio calls its desktop sync app a test version and this template does not set it up, so you work in the browser, the phone apps or over WebDAV."
    import: no
  filegator:
    fit: "Suits teams that used Dropbox mainly as a shared folder: a web file manager where each person gets a home folder and set permissions, such as read, upload or delete, with resumable uploads for large files and no database. It has no desktop sync or phone app, no file versions or trash, and no share links for people outside, who need an account or the guest login."
    import: no
  bewcloud:
    fit: "A lightweight personal cloud for a person, family or small team: files in the browser with optional public share links, reachable from computers and phones over WebDAV, plus notes, photos, calendars and contacts. It has no Dropbox-style sync app of its own, so two-way sync goes through rclone or a WebDAV app, and it has no file version history or office editing."
    import: no
  quickshare:
    fit: "A small web drive rather than a sync service: each person signs in from any browser, uploads files, picks up stopped uploads, searches by name and shares whole folders by link or QR code with people who need no account. It has no desktop sync or phone app and no file versions, folder shares have no password or expiry, and each user starts with 100 MB of space until the admin raises it."
    import: no
  filerise:
    fit: "A shared web drive in the browser: drag-and-drop uploads that resume, folder-by-folder permissions for each person, share links with a password and an expiry, upload-only links for collecting files, previews, a recycle bin and WebDAV, so the files also open as a network drive in Finder or File Explorer, with no database to run. It has no desktop sync app or phone app, and user groups, client portals, audit logs and connecting a Dropbox account are in its paid Pro add-on, not the free app."
    import: no
moving: |
  Download your Dropbox files, or let the Dropbox desktop app finish syncing, then move them into the Nextcloud desktop app's folder so they upload to your server. Shared folders and links do not carry over, so share them again in Nextcloud. With Seafile, sync a library with its desktop app and move your files into that folder in the same way. OpenCloud works the same way: install its desktop app, sync your personal space or a team Space, and move the files in. With ownCloud Infinite Scale, create a Space for each shared Dropbox folder, sync it with the ownCloud desktop app and move the files in. With ownCloud Server, either sync with the ownCloud desktop app 6.x and move your files in, or add the free External Storage: Dropbox app, connect your Dropbox account and copy folders across in the browser. With Sync-in, sync your personal space or a shared space with its desktop app and move the files in, or copy them over WebDAV. Uninstall the Dropbox app once everything has synced. copyparty has no sync app, so upload your downloaded Dropbox folders in the browser, where a dropped upload resumes, or copy them over WebDAV. Pydio Cells works the same way: upload your Dropbox folders into a workspace in the browser or over WebDAV, then share them again. FileGator has no sync app or WebDAV: create a user and home folder for each colleague, then upload your downloaded Dropbox folders in the browser. With bewCloud, upload your downloaded Dropbox folders in the browser, or set up rclone or a WebDAV app on each computer and phone and copy them across. Quickshare has no sync app either: sign in as admin, raise each user's 100 MB space limit under Settings, Management, then upload your downloaded Dropbox folders in the browser and share folders again by link. With FileRise, create the admin account on the first screen, add your colleagues and choose which folders each may see and change, then upload your downloaded Dropbox folders in the browser or copy them over WebDAV, and share them again by link.
faq:
  - q: "Does Nextcloud sync like Dropbox?"
    a: "Yes. Its desktop apps for Windows, macOS and Linux keep a folder in sync, and its phone apps can upload photos automatically."
  - q: "Which Dropbox alternative should I choose?"
    a: "Choose Nextcloud if you also want calendars, contacts, office editing and other apps. Choose Seafile if you only need fast, dependable file sync and sharing. Choose OpenCloud or ownCloud Infinite Scale for files only, organised into shared team drives called Spaces, with no database to look after; OpenCloud runs on a small server, and editing documents in the browser with ownCloud Infinite Scale needs a separate Collabora or ONLYOFFICE server. Choose copyparty if you mainly send and collect files by link and don't need folders synced to every device. Choose ownCloud Server if your team already knows ownCloud 10 or wants plain shared folders and links. Choose Sync-in for a light shared drive with closely controlled share links, if you can do without version history and a phone app. Choose Pydio Cells if you mostly share files with clients and partners in project spaces and can do without desktop sync. Choose FileGator if you only need a shared folder in the browser, with each person limited to their own folders, and can do without sync, share links and file versions. Choose bewCloud for a small, simple private cloud that also holds notes, photos, calendars and contacts, if you are happy syncing through rclone or a WebDAV app. Choose Quickshare for a small private drive in the browser, to move files between your own devices and hand whole folders to others by link or QR code, if you need no sync app. Choose FileRise for a shared web drive with folder-by-folder permissions, password-protected share links and upload links for clients, if you can do without a sync app."
  - q: "Can I share files with people outside my company?"
    a: "Yes, with most of these apps: share a link, optionally with a password, an expiry date or upload-only access. FileGator is the exception: it has no share links, so people outside need an account or the guest login."
---

Dropbox is the original file-syncing service: a folder on every device that stays in sync, with links for sharing and tools for teams.

People look for an alternative because the free Basic plan has only 2 GB of space and works on up to three devices, and paid plans are charged per user for teams. Others prefer to keep files on their own server rather than a US cloud provider. A self-hosted app such as Nextcloud, Seafile, OpenCloud, ownCloud Infinite Scale or ownCloud Server does the same syncing and sharing, with no device limit, no price per user and storage as big as your server's disk. Pydio Cells is better suited to sharing files with clients and partners in project workspaces than to syncing, since this template does not set up its desktop sync app.
