---
tagline: Turn a folder of files into a public, searchable download page.
category: files-photos
ease: easy
easeNote: There is nothing to sign in to; the page is live at once, and you add the files you want to share to its files folder on the server.
license: MIT
goodFor: Publishing a public download page of manuals, releases or press files, with no sign-in
features:
  - title: Share a folder as a web page
    text: Every folder and file you put on the server appears as a clean list with sizes and dates, ready to open or download.
  - title: Search all your files
    text: Type a word in the search bar to find matching files and folders anywhere in the listing.
  - title: Let people check their downloads
    text: Each file shows its hashes, so visitors can confirm a download arrived complete and unchanged.
  - title: Add notes to any folder
    text: A README file in a folder is shown on the page, so you can explain what is there and which file to pick.
  - title: Download a whole folder
    text: Visitors can download everything in a folder as one zip file in a single click.
  - title: Light or dark, in their language
    text: Visitors can switch between light and dark themes, and the page can be shown in the language you choose.
faq:
  - q: Is Directory Lister free?
    a: Yes, Directory Lister is free and open source under the MIT licence, with no paid edition. You pay only for the server it runs on.
  - q: Can I password-protect Directory Lister?
    a: "No, Directory Lister has no login of its own, by design, and its makers warn never to use it for private or sensitive files. Every file in its folder, hidden ones included, can be opened by anyone who has the address. If you need a password, its documentation suggests putting basic sign-in or a sign-in service such as Authelia in front of it; for private files, choose a file-sharing app with accounts instead."
  - q: How do I add files to Directory Lister?
    a: "Directory Lister has no upload button: it only lists and serves the files already in its files folder (the directory-lister-files volume), and new files show up without a restart. In Cloudgate, open the stack's Shell tab on the directory-lister service and download files into the /data folder, for example with curl ([open a shell](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell))."
  - q: Is Directory Lister a good alternative to a Google Drive or Dropbox shared folder?
    a: Yes, for public downloads such as manuals, price lists, press kits or software releases. It gives you a clean download page at your own address with no account needed to open it, but it does not sync, edit or keep files private, so it does not replace Google Drive or Dropbox for your team's own files.
  - q: How do I sign in to Directory Lister the first time?
    a: You don't, because Directory Lister has no accounts, admin screen or default password. The page works as soon as Cloudgate starts it and stays empty until you add files.
  - q: How do I back up self-hosted Directory Lister?
    a: "Back up the files volume (directory-lister-files), which holds every file you share; the cache volume (directory-lister-cache) only speeds the page up and rebuilds itself. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together ([how backups work](/guides/backup-and-restore/), [Cloudgate user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack))."
  - q: What server size do I need for Directory Lister?
    a: The smallest server is enough, because Directory Lister is one light app with a small cache. Plan the disk around the files you want to share, since they all live on the server.
screenshots:
  - src: screenshots/download-page.webp
    alt: "Directory Lister in the light theme showing a bike shop's Downloads page: folders named Firmware, Manuals, Press kit and Price lists and a README.md file with sizes and dates, and below them the README shown as 'Riverbend Bikes downloads' with notes for owners, dealers and firmware; a search bar, theme switch and zip download button sit in the blue header"
    caption: "A public download page with the folder's README shown under the file list."
  - src: screenshots/folder-with-readme.webp
    alt: "The Downloads / Firmware / E-Trail 500 folder in Directory Lister, listing two firmware files of 3.86 MB and 3.91 MB with a README below telling owners to install version 3.2.1 and compare the file's hash"
    caption: "Folder notes tell visitors which file to download."
  - src: screenshots/dark-theme.webp
    alt: "Directory Lister in the dark theme with a purple header, showing the Downloads / Manuals folder with four PDF files: Battery care guide, City Glide owner manual, E-Trail 500 owner manual and Warranty terms 2026, with their sizes and dates"
    caption: "The dark theme, which visitors can switch on from the header."
  - src: screenshots/search.webp
    alt: "A Directory Lister search for 'manual' listing the Manuals folder and the City Glide and E-Trail 500 owner manual PDFs found inside it"
    caption: "Search finds files in every folder of the listing."
---

Self-hosted Directory Lister is a free, open-source app that turns a folder of files on your server into a clean public web page, where anyone can browse, search and download them. It does the job of a public Google Drive or Dropbox shared folder, at your own web address and with no account needed to open it.

Visitors see each folder as a list with sizes and dates. They can search every folder, check a file's hashes to confirm a download is intact, read the README notes shown with a folder, and download a whole folder as one zip file. A bike shop, for example, could publish its owner manuals, firmware updates and dealer price lists on one download page and send customers a single link.

Directory Lister is read-only and public by design. There is no login and no upload button, and its makers warn never to use it for private or sensitive files: everything in the folder, hidden files included, can be opened by anyone with the address. You add files on the server, and they appear on the page straight away.

Cloudgate installs Directory Lister on a server Cloudgate provides or one you connect, and gives it a secure web address. Add your files and share the link.
