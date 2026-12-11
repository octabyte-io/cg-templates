---
tagline: A self-hosted web drive with folder permissions and share links.
category: files-photos
alternativeTo: [dropbox, google-drive, dropbox-file-requests]
ease: easy
easeNote: Open your web address and create the admin account on the first screen, then add your colleagues and choose which folders each one can see and change.
license: MIT
goodFor: Small teams and agencies that want a shared web drive with folder-by-folder permissions, password-protected share links and upload links for clients
features:
  - title: Upload by dragging files in
    text: Drop files or whole folders onto the page; big uploads go in pieces, can be paused, and carry on by themselves if the connection drops.
  - title: Decide who can do what, folder by folder
    text: For each person and folder, switch on viewing, uploading, renaming, deleting or sharing, so a helper can add site photos to one client's folder and nothing else.
  - title: Share with a password and an end date
    text: Send a link to a file or a whole folder, add a password, and choose when it stops working; the person opening it needs no account.
  - title: Collect files from clients
    text: A Request Files link lets anyone upload into a folder without seeing what is already in it.
  - title: Open it as a network drive
    text: Turn on WebDAV and the same files open in Finder, Windows File Explorer or a WebDAV app, with the same permissions.
  - title: Preview, tag and find files
    text: View photos, videos and PDFs in the browser, edit text files, colour-tag files and folders, and search by name, tag or who uploaded it.
  - title: Undo mistakes and sign in safely
    text: Deleted files go to a recycle bin first, and people can sign in with two-step codes or your company's single sign-on.
switching:
  gain:
    - No price per person and no storage plan; your limit is your server's disk
    - Share links with passwords and end dates, and upload-only links for clients, at no extra cost
    - You set exactly which folders each person sees and what they may do there
    - Files stay as ordinary files on your own server, with no database to look after
  different:
    - There is no desktop sync app and no phone app; you use the browser, or a WebDAV app
    - Documents open to view, not to edit together; Office editing needs a separate ONLYOFFICE server
    - User groups, branded client portals, search across all storage, audit logs and connecting Dropbox or Google Drive are in the paid FileRise Pro
    - The free edition's admin panel still shows the Pro sections, marked PRO
faq:
  - q: Is FileRise free?
    a: Yes, FileRise Core is free and open source under the MIT licence, and it includes uploads, per-folder permissions, share links, file request links, WebDAV and two-step sign-in. FileRise Pro is a separate paid add-on that adds user groups, client portals, search across all storage, audit logs, automation and cloud storage connections. You pay only for your server unless you buy Pro.
  - q: Is FileRise a good alternative to Dropbox or Google Drive?
    a: Yes, if you mainly need a shared drive in the browser with share links and folder permissions. FileRise has no desktop sync app, no phone app and no editing documents together, so Nextcloud or Seafile fit better if your team relies on those.
  - q: How do I sign in to FileRise the first time?
    a: Open your FileRise web address and the first screen asks you to create a user with a username and password; that first account is the admin. There is no default password, so do it straight away, because until then anyone who opens the address can claim it.
  - q: Can clients send me files without an account?
    a: Yes, with a FileRise Request Files link. You share a folder in upload-only mode, optionally with a password and an end date, and the client uploads into it without seeing the files already there.
  - q: Does FileRise have a phone or desktop app?
    a: No, FileRise works in the web browser, and its pages fit a phone's screen. Once the admin turns on WebDAV, you can also open your files as a network drive in Finder or Windows File Explorer, or in a phone app that supports WebDAV.
  - q: Can I move my files from Dropbox or Google Drive to FileRise?
    a: Yes, by downloading them and uploading them to FileRise, where whole folders can be dropped in at once. The free edition has no importer; connecting Dropbox, Google Drive or OneDrive as storage is a FileRise Pro feature.
  - q: How do I back up self-hosted FileRise?
    a: "Back up FileRise's three volumes: filerise-uploads holds your files, filerise-users the accounts, permissions and admin settings, and filerise-metadata the tags, indexes and the key file, and keep a copy of the PERSISTENT_TOKENS_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/file-manager.webp
    alt: "FileRise's file manager open on the Clients › Hartley Bakery folder of a small interior design studio, listing Window seating sketch.jpg, Shopfront before.jpg, Counter moodboard.jpg, Signed contract.pdf and Floor plan v3.pdf with dates, sizes and owner, beside an upload drop zone and a folder tree with Clients, Invoices 2026, Photos, Quotes, Team, Templates and Recycle Bin"
    caption: "A client's folder in FileRise, with drag-and-drop upload and the folder tree beside it."
  - src: screenshots/share-link.webp
    alt: "FileRise's Share Folder / File Request dialog for the Clients/Hartley Bakery folder, with the link mode set to Folder Share rather than Request Files, an expiry of 1 day, a password filled in, Allow Uploads and Include Subfolders boxes, and a Generate Share Link button"
    caption: "Share a folder with a password and an end date, or turn it into an upload-only link."
  - src: screenshots/folder-access.webp
    alt: "FileRise's Folder Access screen for a user named sam, with switches for the Root, Clients and Clients/Hartley Bakery folders; on Hartley Bakery, View (All), Upload, Write, Rename and Share File are on while Delete, Manage and Share Folder are off"
    caption: "Choose, folder by folder, what each person may view, upload, change or share."
---

FileRise is a free, open-source, self-hosted web file manager: a shared drive your team opens in the browser, used in place of Dropbox or Google Drive when you don't need sync apps. Each person signs in and sees only the folders you allow, with only the actions you switch on.

Drag in files or whole folders, preview photos, videos and PDFs, tag files with colours and find them by name or tag; deleted files wait in a recycle bin. Share links can need a password and stop working on a date you choose, and a Request Files link lets a client upload into a folder without seeing what is already there. An interior design studio, for example, could give each client a folder, let a junior designer upload site photos to one client but not delete anything, and send a bakery client a password-protected link to the floor plans.

There is no sync app or phone app, but the pages work on a phone and the same files open as a network drive over WebDAV. A paid FileRise Pro adds user groups, branded client portals, audit logs and connections to cloud drives.

Cloudgate installs FileRise on a server Cloudgate provides or one you connect and gives it a secure web address; you create the admin account on the first visit.
