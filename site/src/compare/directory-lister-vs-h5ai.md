---
app: directory-lister
vs: h5ai
vsName: h5ai
vsUrl: https://github.com/lrsjng/h5ai
title: "Directory Lister vs h5ai: features and upkeep"
description: "Directory Lister vs h5ai: both are free MIT file index pages with no login. Directory Lister is still updated; h5ai has more previews but no release since 2021."
lede: "Directory Lister and h5ai both turn a folder on your server into a free, public file listing with no login, and the deciding difference is upkeep: Directory Lister is still released in 2026, while h5ai's last release, 0.30.0, came out in January 2021. Directory Lister suits a clean download page with search, hashes and folder notes. h5ai suits people who want file previews, thumbnails and a folder tree, and who can live with an unmaintained app."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free, with no paid edition; you pay only for the server"
  - label: Hosting
    app: "Self-hosted; a ready template on Cloudgate"
    vs: "Self-hosted; you add it to Apache httpd, lighttpd or nginx with PHP yourself"
  - label: Source code
    app: "Open source, MIT"
    vs: "Open source, MIT"
  - label: Latest release
    app: "5.8.3, current as of December 2026"
    vs: "0.30.0, January 2021; no commits since"
  - label: Login and privacy
    app: "No login by design; every file in the folder is public"
    vs: "No login for files; only its server info page has a password"
  - label: Search
    app: "Search across every folder from the header"
    vs: "Search and a quick filter, both off until you turn them on"
  - label: Previews
    app: "A folder's README shown on the page"
    vs: "Image, audio, video and text previews, thumbnails, QR codes and a folder tree"
  - label: Bulk downloads
    app: "A whole folder as one zip file"
    vs: "Selected files and folders as a tar or zip package"
chooseApp:
  - "You want an app that is still maintained: Directory Lister had a release in 2026, while h5ai has had none since January 2021."
  - "You want a plain download page with search across every folder, file hashes visitors can check, and README notes per folder."
  - "You want light and dark themes that visitors can switch themselves."
  - "You want it running without setting up a web server: Directory Lister is a template that Cloudgate deploys for you."
chooseVs:
  - "You want visitors to preview files in the browser: h5ai plays audio and video, shows images and text with syntax highlighting, and makes thumbnails."
  - "You want a folder tree in a sidebar, grid and icon views, and QR codes for each file."
  - "You want visitors to pick several files and folders and download them as one package."
  - "You already run Apache httpd, lighttpd or nginx with PHP and want an index that drops into it for every folder."
moving: "There is no importer, and none is needed: both apps list plain files on disk. Copy the folders that h5ai served into Directory Lister's files folder (the directory-lister-files volume) and they appear on the page straight away. h5ai header and footer notes (_h5ai.header.md and similar) become README.md files, which Directory Lister shows in each folder. h5ai's hidden patterns become .hidden files, but they only hide entries from the list: in both apps, anyone with a file's address can still open it. h5ai's previews, thumbnails, tree and QR codes have no match in Directory Lister."
faq:
  - q: Is Directory Lister better than h5ai?
    a: "Directory Lister is the better choice for a public download page today, because it is still maintained and has search, file hashes and folder notes. h5ai is better if you need file previews, thumbnails and a folder tree, but h5ai has had no release since January 2021."
  - q: Is Directory Lister free?
    a: "Yes. Directory Lister is free and open source under the MIT licence, with no paid edition, and so is h5ai. To run Directory Lister you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is h5ai still maintained?
    a: "No new version of h5ai has come out since 0.30.0 in January 2021, and its repository has had no commits since then. Directory Lister, a similar MIT-licensed file listing app, is still updated, with version 5.8.3 current in December 2026."
  - q: Can I password-protect Directory Lister or h5ai?
    a: "Neither Directory Lister nor h5ai has a login for your files. h5ai's only password protects its server info page. Directory Lister's documentation suggests putting basic sign-in at the web server, or a sign-in service such as Authelia, in front of it; for private files, use a file-sharing app with accounts instead."
  - q: How do I move from h5ai to Directory Lister?
    a: "Copy the folders h5ai served into Directory Lister's files folder, and Directory Lister lists them at once with no import step. Turn h5ai header notes into README.md files so Directory Lister shows them in each folder."
sources:
  - title: h5ai repository and README
    url: https://github.com/lrsjng/h5ai
  - title: h5ai default options (features)
    url: https://github.com/lrsjng/h5ai/blob/master/src/_h5ai/private/conf/options.json
  - title: h5ai changelog
    url: https://github.com/lrsjng/h5ai/blob/master/CHANGELOG.md
  - title: h5ai tags (releases)
    url: https://github.com/lrsjng/h5ai/tags
  - title: Directory Lister
    url: https://www.directorylister.com
  - title: Directory Lister README
    url: https://github.com/DirectoryLister/DirectoryLister/blob/5.8.3/README.md
  - title: Directory Lister configuration
    url: https://docs.directorylister.com/configuration/
  - title: Directory Lister authentication
    url: https://docs.directorylister.com/configuration/authentication.html
---

### Directory Lister and h5ai pricing: both free

As of December 2026, neither app costs anything. Directory Lister and h5ai are both open source under the MIT licence, with no paid edition, no user limit and no pricing page. Your only cost is the server and the disk space for the files you share.

The difference is the work around them. Directory Lister is a ready template on Cloudgate, so you get a running page with a secure web address. h5ai is a folder you add to an existing Apache httpd, lighttpd or nginx server with PHP and then set as that server's index.

### Upkeep: is h5ai still maintained?

This decides most choices. Directory Lister is under active work: version 5.8.3 is current in December 2026 and needs PHP 8.2 or later. h5ai's last release, 0.30.0, came out in January 2021 and asks for PHP 7.0 or later, and its repository has had no commits since. An app with no updates gets no fixes for bugs or security problems found later, which matters for a page anyone on the internet can reach.

### File previews and browsing

h5ai does more inside the browser. It offers details, grid and icon views, a folder tree in a sidebar, thumbnails for images, and for videos and PDFs when the server has the right tools. Visitors can play audio and video, view images and read text files with syntax highlighting without downloading them, and each file has a QR code.

Directory Lister keeps the page simpler. Each folder is a list with sizes and dates, a README in a folder is shown on the page to explain what is there, and visitors can switch between light and dark themes. The interface can be shown in several languages; h5ai ships 35 translations.

### Search and downloads

Directory Lister searches across every folder from the header, and each file shows its hashes, so visitors can check a download arrived complete. A whole folder downloads as one zip file.

h5ai has a search of the current folder and everything below it, plus a quick filter, but both are off until you turn them on in its options file. Visitors can select several files and folders and download them as one tar or zip package.

### Privacy: no login in either app

Neither app has accounts. Everything in the folder can be opened by anyone with the address, and hiding entries (a .hidden file in Directory Lister, name patterns in h5ai) only removes them from the list. Directory Lister's makers warn never to use it for private or sensitive files. To restrict access to either app, put sign-in at the web server or a sign-in service in front of it.
