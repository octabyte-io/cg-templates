---
tagline: A self-hosted web file manager for your server's files, in one page.
category: files-photos
ease: easy
easeNote: Sign in as admin with the password Cloudgate shows you; the project's public demo passwords never work here.
license: GPL-3.0-only
goodFor: One person or a small team that wants a private web page for a server's files, with nothing to install
features:
  - title: Upload by dragging files in
    text: Drop several files at once, send big files in small pieces, or fetch a file straight from a web address.
  - title: Manage files and folders
    text: Create, rename, copy, move and delete files and folders, or tick several and act on them together.
  - title: Zip and unzip on the server
    text: Pack files into a zip or tar archive, or extract an archive you uploaded, without downloading anything.
  - title: Edit text and web files in place
    text: Open a price list, a note or a web page in the built-in editor with line numbers and syntax colours, then save.
  - title: Preview without downloading
    text: Look at images and text files, and play audio and video, right in the browser.
  - title: Find files fast
    text: Filter the list as you type, or search for a file by name across your folders.
  - title: Use it from any device
    text: The page works on a computer, a tablet or a phone's browser, with no app to install.
switching:
  gain:
    - No control panel licence to pay each month just to manage your files
    - A private sign-in page with a password Cloudgate generates, never a public default
    - Your files stay on your own server
  different:
    - It manages files only; there is no email, database, domain or backup tool as in cPanel
    - No screen for adding people; extra accounts and their folders are set in a settings file
    - No share links for outsiders; a file's direct link opens only for someone signed in
    - PDFs and office files download rather than preview, and a deleted file has no trash bin
faq:
  - q: What is Tiny File Manager?
    a: Tiny File Manager is a free, open-source web file manager. It gives the files on your server a private web page where you sign in to upload, download, edit, copy, move, zip and delete them, with no database behind it.
  - q: Is Tiny File Manager free?
    a: Yes, Tiny File Manager is free and open source under the GPL-3.0 licence, with no paid edition and no fee per user. You pay only for the server and its disk.
  - q: Is Tiny File Manager a good alternative to cPanel's File Manager?
    a: Yes, if what you use cPanel for is its File Manager. Tiny File Manager does the same day-to-day file work in a browser, uploading, editing, zipping and moving files, with no control panel licence. It does not replace cPanel's email, database, domain or backup tools.
  - q: What is the default username and password for Tiny File Manager?
    a: "The project's demo logins, admin with admin@123 and user with 12345, are public, so never leave them on a real server. Cloudgate removes both: you sign in as admin with a password Cloudgate generates, shown on the app's Variables page, and the demo passwords do not work."
  - q: How do I change the password or add more people?
    a: "Change the ADMIN_PASSWORD variable on the stack's Variables tab ([how](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)) and redeploy; Tiny File Manager has no password or user screen. To add people, read-only accounts or a home folder for each person, edit the config.php file that came with the template ([editing a template's config files](https://cloudgate.octabyte.io/docs/guide/compose-stacks#edit-the-config-files-a-template-shipped))."
  - q: Is there a Tiny File Manager phone app?
    a: No, Tiny File Manager has no phone or desktop app, but its page works in a phone's browser, so you can upload, view and download files from your phone.
  - q: How do I back up self-hosted Tiny File Manager?
    a: "Back up Tiny File Manager's one volume (tinyfilemanager-data), which holds all your files and folders, and keep a copy of the ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/files.webp
    alt: "The Tiny File Manager file list for a fictional bakery, with folders Invoices 2026, Menus, Photos, Staff, Suppliers and Website and the files opening-hours.txt and website-backup.zip, columns for size and date modified, delete, rename, copy, link and download buttons on each row, Select all, Delete, Zip, Tar and Copy buttons below, and Search, Upload and New Item at the top"
    caption: "Your server's folders in one page, with upload, search and zip at hand."
  - src: screenshots/editor.webp
    alt: "A bakery's winter menu file open in Tiny File Manager's built-in editor, with line numbers and coloured Markdown listing breads, pastries and cakes with prices, a language and theme picker, and Back, Back Up, Normal Editor and Save buttons"
    caption: "Edit a menu, a price list or a web page right in the browser."
  - src: screenshots/dark-theme.webp
    alt: "Tiny File Manager in its dark theme showing the Invoices 2026 folder with eleven monthly invoice PDFs, three of them ticked, and the Delete, Zip, Tar and Copy buttons below the list"
    caption: "Tick several files to delete, zip or copy them in one go."
---

Tiny File Manager is a free, open-source, self-hosted web file manager: a private page for the files on your server, used in place of the File Manager in a paid hosting panel such as cPanel. You sign in from any browser and upload, download, edit, copy, move, rename, zip, unzip and delete files and folders.

Drag files onto the page to upload them, or fetch one straight from a web address. Text and web files open in a built-in editor with line numbers and syntax colours, and images, audio and video open without a download. A bakery, for example, could keep its menus, price lists, staff rota and website files in one place, update the winter menu from the shop's laptop, and zip last year's invoices for the accountant.

It is built for one person or a small team, not for sharing files with the public: there are no share links, no sync app and no phone app, though the page works in a phone's browser. Cloudgate removes the project's public demo passwords and gives your admin account its own.

Cloudgate installs Tiny File Manager on a server Cloudgate provides or one you connect and gives it a secure web address. Files you upload are kept as plain files and never run as programs.
