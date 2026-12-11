---
tagline: Self-hosted Foxel puts all your drives in one private web drive.
category: files-photos
alternativeTo: [google-drive, multcloud]
ease: easy
easeNote: Open your web address and finish the setup wizard, which creates the admin account and a first storage folder; then add the viewer apps for photos, PDFs and videos from the App Center in one click each.
license: MIT
goodFor: Small teams and households whose files are spread over several drives and servers and who want one private web drive with share links and permissions
features:
  - title: All your storage in one place
    text: Connect the server's own disk, S3-compatible buckets, WebDAV, SFTP, FTP, SMB shares, Google Drive, OneDrive, Dropbox and more, and browse them as one set of folders.
  - title: Manage files in the browser
    text: Upload, rename, move, copy and delete files, and zip or unzip folders, even from one storage place into another.
  - title: Share with a link
    text: Send a public or password-protected link that expires after the number of days you choose; the person opening it needs no account.
  - title: Preview without downloading
    text: Add free viewer apps from the App Center to open photos, videos, music, PDFs, Office files and text in the browser.
  - title: Open it as a network drive
    text: Turn on WebDAV or an S3-compatible address so Finder, Windows, rclone and other apps can reach the same files.
  - title: Decide who sees what
    text: Give people Admin, User or Viewer roles or your own, set read, write, delete and share rules per folder, and check the audit log of every action.
  - title: Search by description
    text: Connect an AI provider and find photos and documents by describing what is in them, or ask the built-in AI assistant to sort files, with changes held for your approval.
switching:
  gain:
    - No price per person; storage is your own disk plus the drives you already have
    - Files you keep on the server stay on it, and your drive logins stay on your server too
    - Every drive, bucket and server shows up in one set of folders, with no monthly transfer cap
    - Per-folder permissions and an audit log at no extra cost
  different:
    - There is no desktop sync app and no phone app; you use the browser, or a WebDAV app on a computer or phone
    - Documents open to view, not to edit together as in Google Docs
    - Photo, PDF and video previews are viewer apps you add from the App Center after setup
    - AI search needs an AI provider you connect yourself, and parts of the screens are still in Chinese
faq:
  - q: Is Foxel free?
    a: Yes, Foxel is free and open source under the MIT licence, with no paid edition. You pay only for your server and any storage you connect.
  - q: Is Foxel a good alternative to Google Drive?
    a: Yes, if you want a private web drive for keeping, previewing and sharing files, especially files spread over several drives and servers. It has no desktop sync app, no phone app and no document co-editing, so Nextcloud is the closer replacement if your team relies on those.
  - q: How do I sign in to Foxel the first time?
    a: Open your Foxel web address and a setup wizard starts. It asks for a name for your first storage folder, then for the admin's username, name, email and password; the first person to finish it becomes the admin. There is no default password.
  - q: Can Foxel connect to my existing Google Drive, OneDrive or Dropbox?
    a: Yes, the admin adds each one as a storage place, along with S3 buckets, WebDAV, SFTP, FTP and SMB servers, Telegram and others, and they appear side by side as folders. Files stay where they are, and you can copy or move them from one place to another in the browser.
  - q: Does Foxel have phone or desktop apps?
    a: No, Foxel works in the web browser on any computer or phone. Once the admin turns on WebDAV, you can also open your files as a network drive in Finder or Windows, or in any phone app that speaks WebDAV.
  - q: Does Foxel's AI search send my files to an AI company?
    a: Only if you turn it on. AI search and the AI assistant are off until the admin connects an AI provider (the assistant works with OpenAI, Anthropic or a self-run Ollama), and the content it reads goes to the provider you choose; without one, Foxel searches by file name.
  - q: How do I back up self-hosted Foxel?
    a: "Back up Foxel's one data volume (foxel-data), which holds its database, users, share links, storage connections and any files kept on the server's own disk, and keep a copy of the SECRET_KEY and TEMP_LINK_SECRET_KEY variables. Files in connected cloud drives stay with those providers. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/file-manager.webp
    alt: "Foxel's file manager in grid view inside a bakery's Photos folder, showing thumbnails of six photos (cinnamon buns, croissant, lemon tart, rye loaf, shopfront and sourdough) with their sizes, the Refresh, New Folder and Upload buttons, and a sidebar with All Files, Task Queue, My Shares, Offline Downloads, Adapters, App Center, User Management, Backup & Restore and Audit Logs"
    caption: "A shop's photo folder in Foxel's web file manager."
  - src: screenshots/file-actions.webp
    alt: "The right-click menu on a photo in Foxel, listing Share, Get Direct Link, Download, Rename, Compress to ZIP, Move, Copy, Delete and Details"
    caption: "Share, zip, move or copy any file from its right-click menu."
  - src: screenshots/image-preview.webp
    alt: "A sourdough photo open in Foxel's image viewer, beside a panel with a colour histogram, the image's dimensions, file size, type and folder path, and Copy path, Show in folder and Download buttons"
    caption: "Open photos in the browser with the free Image viewer app."
  - src: screenshots/share-link.webp
    alt: "Foxel's Create Share dialog for a photo, with the share name, access set to Public or By Password, and an expiry of 7 days"
    caption: "Share a file with a public or password-protected link that expires."
---

Foxel is a free, open-source, self-hosted private cloud drive: one web file manager for the server's own disk and the cloud drives and file servers you already use, as an alternative to Google Drive or a paid service like MultCloud. You browse Google Drive, OneDrive, Dropbox, S3 buckets, WebDAV, SFTP and SMB shares, even a [Seafile](/templates/seafile/) or [Cloudreve](/templates/cloudreve/) server, as one set of folders, and copy, move, zip and share files between them.

Share links can be public or need a password, and they stop working after the number of days you set. Each person gets a role, and the admin can decide per folder who may read, change, delete or share files; an audit log records every action. A bakery, for example, could keep recipes and invoices on its own server, connect the owner's Google Drive full of shop photos, and send a wedding client a password-protected link to the cake photos that expires after a week.

There are no phone or desktop apps, but the same files open as a network drive over WebDAV. Free viewer apps from the App Center add previews for photos, PDFs, Office files and videos, and AI search by description works once you connect an AI provider.

Cloudgate installs Foxel on a server Cloudgate provides or one you connect, and gives it a secure web address.
