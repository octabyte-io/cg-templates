---
tagline: Self-hosted AList puts every cloud drive in one web file list.
category: files-photos
alternativeTo: [multcloud]
ease: some-setup
easeNote: Sign in as admin, then connect each cloud drive, bucket or folder you want to see under Manage, Storages.
license: AGPL-3.0-only
goodFor: People with files spread over several cloud drives who want the original AList
features:
  - title: All your drives in one list
    text: Connect Google Drive, OneDrive, Dropbox, Mega, Proton Drive, S3 buckets, WebDAV, FTP, SMB and dozens more, and each appears as a folder.
  - title: Preview without downloading
    text: Open PDFs, Office documents, Markdown, photos in a gallery, and videos and music with subtitles or lyrics right in the browser.
  - title: Move files between clouds
    text: Upload, rename, move and copy files, including copying from one cloud drive straight to another.
  - title: Share what you choose
    text: Make share links, put a password on a folder, or give named users only the access their role allows.
  - title: Use it as a network drive
    text: Built-in WebDAV lets computer and phone file managers open every connected drive with your AList login.
  - title: Download whole folders
    text: Download files and folders as one zip package, or copy a permanent direct link to a single file.
  - title: Find files fast
    text: Build a search index across your storages so you can search every drive from one box.
switching:
  gain:
    - No monthly data traffic cap on moving files between your clouds
    - Your cloud drive logins are kept on your own server, not with a third-party service
    - One web address for the whole team, with your own users and folder permissions
    - Free, open-source software under the AGPL-3.0 licence
  different:
    - No scheduled sync or backup between clouds; copies are started by hand
    - You connect each drive yourself, and some drives need a token from their developer settings
    - Speed and limits still depend on each cloud provider, whose terms still apply
    - AList has been run by a company since 2025; OpenList is the community-run fork if you prefer that
faq:
  - q: Is AList free?
    a: Yes. AList is free, open-source software under the AGPL-3.0 licence, and the self-hosted app has no locked features. You pay only for the server it runs on, plus whatever your cloud drives already cost.
  - q: What is the difference between AList and OpenList?
    a: AList is the original project and OpenList is a community-run fork of it. In June 2025 AList's original author handed the project to a company to run, and some of its contributors then started OpenList. Both work the same way and both are released under the AGPL-3.0 licence; the difference is who runs the project. Cloudgate offers both.
  - q: Is AList a good alternative to MultCloud?
    a: Yes, for browsing and moving files across several cloud accounts. AList puts every drive in one list and copies between them on your own server, with no monthly transfer cap like the 5 GB on MultCloud's free plan, and your drive logins stay with you. It has no scheduled sync or backup between clouds; OpenList, its community fork, does the same job.
  - q: Which cloud drives can AList connect to?
    a: AList connects to more than 40 kinds of storage, including Google Drive, OneDrive and SharePoint, Dropbox, Mega, Proton Drive, Yandex Disk, Terabox, Azure Blob Storage, S3-compatible buckets, WebDAV, FTP, SFTP and SMB shares, plus many Chinese cloud drives such as Baidu Netdisk, Aliyun Drive, 115 and Quark.
  - q: How do I sign in to AList the first time?
    a: Sign in with the username admin and the password Cloudgate generates for you, which the Cloudgate console shows for the app. Then change the password in your AList profile and add your first storage under Manage, Storages; the list stays empty until you do.
  - q: Can I open AList from a phone or my computer's file manager?
    a: Yes. The AList web app works in any phone or computer browser, and its built-in WebDAV lets file managers and media players that speak WebDAV open all your connected drives with your AList username and password.
  - q: How do I back up self-hosted AList?
    a: "Back up AList's one data volume (alist-data), which holds its settings, users, storage connections and any files kept on the server's own local storage. Files in your cloud drives stay with those providers. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/file-list.webp
    alt: "AList's file list for a folder named Studio files, showing the folders Brand, Clients, Invoices and Photos with their modified dates, and below them the folder's README note: Lantern Bay Studio, shared files for the studio team: brand assets, client work, invoices and photos"
    caption: "A folder in AList, with its own note shown under the file list."
  - src: screenshots/image-preview.webp
    alt: "AList previewing a picture, harbour-cafe.jpg, in the browser, with the breadcrumb Home / Studio files / Photos / harbour-cafe.jpg above it"
    caption: "Pictures, documents and videos open right in the browser, with no download."
  - src: screenshots/storages.webp
    alt: "The AList Manage screen on the Storages page, with two local storages, /Studio files and /Archive, both working, and a side menu with Settings, Tasks, Role, Users, Shares, Storages, Metas, Indexes and Backup & Restore"
    caption: "The admin area, where you connect drives and storage and manage users, roles and shares."
---

Self-hosted AList is a free, open-source web file list that shows all your cloud drives, S3 buckets and server folders in one place, an alternative to cloud-drive managers such as MultCloud. Connect Google Drive, OneDrive, Dropbox, an S3 bucket or an FTP server, and each one appears as a folder you can browse, search, preview and share from one web address.

You can open PDFs, Office files, photos and videos in the browser, move and rename files, and copy files from one cloud to another. Folders can have a password or be limited to named users, and share links let you send files to people outside your team. A small design studio, for example, could keep client work in Google Drive, old projects in an S3 bucket and invoices in OneDrive, and give the whole team one address to find all of it.

AList's original author handed the project to a company to run in June 2025, and some contributors then started OpenList, a community-run fork that works the same way. AList itself is still released under the AGPL-3.0 licence.

Cloudgate installs AList on a server Cloudgate provides or one you connect, and gives it a secure web address. You sign in as admin with a generated password, then connect the drives you want to see.
