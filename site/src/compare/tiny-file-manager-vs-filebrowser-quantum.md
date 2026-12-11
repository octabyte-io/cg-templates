---
app: tiny-file-manager
vs: filebrowser-quantum
title: "Tiny File Manager vs FileBrowser Quantum"
description: "Tiny File Manager vs FileBrowser Quantum: both are free, self-hosted web file managers. Compare editing, share links, users, search and previews."
lede: "Tiny File Manager or FileBrowser Quantum comes down to sharing: both are free, open-source web file managers for your server, but FileBrowser Quantum has share links, upload links and a screen for users, while Tiny File Manager has no share links and sets its users in a settings file. Tiny File Manager suits one person or a small team editing a server's files. FileBrowser Quantum suits teams that share files with people outside."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; you pay only for the server"
  - label: Hosting
    app: "On your own server; one PHP page, no database"
    vs: "On your own server"
  - label: Source code
    app: "Open source, GPL-3.0"
    vs: "Open source, Apache-2.0"
  - label: Share links
    app: "None; a file's direct link opens only for someone signed in"
    vs: "Expiry, password, download limit, named users only, speed cap and upload-only links"
  - label: Users and sign-in
    app: "Accounts, home folders and read-only users set in config.php; password sign-in"
    vs: "Users and groups managed in Settings; password with 2FA, OIDC or LDAP"
  - label: Editing and archives
    app: "Code editor with syntax colours; zip, tar and unzip on the server"
    vs: "Text file editor; archive selected files"
  - label: Previews and search
    app: "Images, text, audio and video; filter the list or search by name"
    vs: "Thumbnails and previews including office files; search as you type with size filters"
  - label: Apps and network drive
    app: "Works in any browser, also on phones; no phone app, no WebDAV"
    vs: "Works in any browser, also on phones; no phone app; WebDAV network drive"
chooseApp:
  - "You mainly edit files on a server, such as a website's pages or a price list, and want a code editor with syntax colours."
  - "You want to unzip an uploaded archive on the server, or pack files into zip or tar, without downloading anything."
  - "You want the smallest setup: one PHP page with no database and no index to build."
  - "You want to fetch a file onto the server straight from a web address."
  - "You prefer the GPL-3.0 licence."
chooseVs:
  - "You share files with clients or suppliers: FileBrowser Quantum's links can expire, need a password or stop after a set number of downloads."
  - "You collect files from people outside your team through upload-only links."
  - "You want to add colleagues and groups from a screen, with two-step sign-in or your company login through OIDC or LDAP."
  - "You want previews of office files and search that answers as you type."
  - "You want to open your files on a computer as a network drive through WebDAV."
moving: "Both tools keep your files as plain files and folders, so moving is a copy, not an import. In FileBrowser Quantum, select a folder and archive it, then download the archive. In Tiny File Manager, sign in as admin, upload the archive and extract it on the server; uploads are sent in small pieces, so large archives work. What does not carry over: FileBrowser Quantum's users, groups, permissions and share links. Tiny File Manager has no share links, and extra accounts and their home folders are set in its config.php file."
faq:
  - q: Is Tiny File Manager better than FileBrowser Quantum?
    a: "Tiny File Manager is better than FileBrowser Quantum for editing files on a server, with its code editor and zip, tar and unzip on the server. FileBrowser Quantum is better for sharing, with share links, upload-only links, user groups, company sign-in and WebDAV."
  - q: Is Tiny File Manager free?
    a: "Yes. Tiny File Manager is free and open source under the GPL-3.0 licence, with no paid edition, and FileBrowser Quantum is free too under Apache 2.0. To run Tiny File Manager you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Can Tiny File Manager share files with people outside my team?
    a: "No. Tiny File Manager has no share links, and in the Cloudgate template a file's direct link opens only for someone signed in. FileBrowser Quantum has share links with an expiry, a password or a download limit, and upload-only links."
  - q: Can I move my files from FileBrowser Quantum to Tiny File Manager?
    a: "Yes. Archive the folder in FileBrowser Quantum and download it, then upload the archive to Tiny File Manager and extract it there. Files and folders move; FileBrowser Quantum's users, permissions and share links do not."
  - q: How do I add users in Tiny File Manager and FileBrowser Quantum?
    a: "Tiny File Manager has no user screen: extra accounts, read-only users and each person's home folder are set in its config.php file. FileBrowser Quantum manages users and groups in its Settings, with optional two-step sign-in, OIDC or LDAP."
  - q: Do Tiny File Manager or FileBrowser Quantum have phone apps?
    a: "No. Neither Tiny File Manager nor FileBrowser Quantum has a phone app, but both pages work in a phone's browser for uploading, viewing and downloading files."
sources:
  - title: FileBrowser Quantum on GitHub
    url: https://github.com/gtsteffaniak/filebrowser
  - title: FileBrowser Quantum documentation
    url: https://filebrowserquantum.com/en/docs/
  - title: FileBrowser Quantum share options
    url: https://filebrowserquantum.com/en/docs/shares/options/
  - title: Tiny File Manager on GitHub
    url: https://github.com/prasathmani/tinyfilemanager
  - title: Tiny File Manager website
    url: https://tinyfilemanager.github.io
---

### Tiny File Manager and FileBrowser Quantum pricing

As of December 2026, neither tool costs anything. Tiny File Manager is open source under the GPL-3.0 licence and FileBrowser Quantum under Apache 2.0. Neither sells a paid edition, a cloud plan or a fee per user. Your cost is the server and its disk; on Cloudgate both run on the smallest server size.

### Editing files or sharing them

Tiny File Manager is built for working on a server's files. Text and web files open in the Ace code editor, with syntax colours for over 150 languages, and a Back Up button saves a copy before you edit. You can pack files into a zip or tar archive and extract an archive you uploaded, all on the server. You can also fetch a file straight from a web address.

FileBrowser Quantum is built for reaching and sharing files. It has a text file editor and can archive selected files, but its strengths are previews, search and share links.

### Share links and upload links

FileBrowser Quantum shares can last minutes, hours or days, or never expire. A share can need a password, stop after a set number of downloads, open only for named users, cap download speed, and carry its own title, banner and colours. An upload-only share lets a client send files into a folder without seeing anything else.

Tiny File Manager has none of this. It is a private page for signed-in users, and the project itself warns against using it as a file manager in public spaces.

### Users and sign-in

In Tiny File Manager, extra accounts, read-only users and a home folder for each person are set in the config.php file; there is no screen for them. Sign-in is a username and password, and Cloudgate gives the admin account its own generated password.

FileBrowser Quantum manages users and groups in its Settings, with access set per folder. Sign-in can use a password with two-step codes, OIDC, LDAP or a proxy.

### Previews, search and network drive

Tiny File Manager previews images and text and plays audio and video in the browser; in the Cloudgate template, PDFs and office files download instead. It filters the list as you type and searches by file name.

FileBrowser Quantum shows thumbnails and previews for photos, videos and office files, and its search answers as you type, with filters such as file size. Computers can open its files as a network drive through WebDAV, which Tiny File Manager does not offer.
