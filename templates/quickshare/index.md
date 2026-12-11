---
tagline: Self-hosted file sharing with folder links and QR codes.
category: files-photos
alternativeTo: [wetransfer, dropbox, google-drive]
ease: easy
easeNote: Sign in as admin with the password Cloudgate shows you, raise the 100 MB space limit if you need more, then add your users.
license: LGPL-3.0-only
goodFor: People and small teams who want a simple private place to move files between devices and hand whole folders to others by link
features:
  - title: Manage files in your browser
    text: Upload, download, create, move and delete files and folders from any computer or phone, with no app to install.
  - title: Upload hundreds of files at once
    text: Drop in a whole batch, and if an upload stops, upload the same file again to carry on where it left off.
  - title: Share a folder by link or QR code
    text: Share any folder so people without an account can open it and download its files, or scan its QR code from a phone.
  - title: See and stop your shares
    text: The Sharings tab lists every folder you have shared, and one click stops a share.
  - title: Find files fast
    text: Search by keyword across your folders, with fuzzy matching for names you only half remember.
  - title: Give each person their own space
    text: Add users with their own home folder and a user or admin role, and set how much space and speed each one gets.
switching:
  gain:
    - No price per user and no storage plan; your limit is your server's disk
    - Shared folders stay open until you stop them, with no expiry and no download cap from a service
    - Your files stay on your own server
  different:
    - You share whole folders, not single files, and a share has no password or expiry date
    - People download files one at a time; there is no download of a whole folder as a zip
    - No sync app for computers and no phone app; everyone works in the browser
    - No file history, trash bin or document editing
faq:
  - q: What is Quickshare?
    a: Quickshare is a free, open-source, self-hosted file sharing web app made by the developer ihexxa. You sign in from any browser to upload, organise and download files, and share folders with others by link or QR code. It is not the Quick Share feature built into Android and Samsung phones.
  - q: Is Quickshare free?
    a: Yes, Quickshare is free and open source under the GNU LGPL version 3, with no paid edition and no fee per user. You pay only for your server and its disk.
  - q: Is Quickshare a good alternative to WeTransfer or Dropbox?
    a: Yes, if you want a simple private place to move files between your devices and hand whole folders to others by link or QR code. Unlike WeTransfer, a share has no expiry, password or email sending; unlike Dropbox, there is no sync app, phone app or file history.
  - q: How do I sign in to Quickshare the first time?
    a: Sign in with the username admin and the password Cloudgate created, which is shown on the app's variables page, and type the characters from the captcha. You can change the password later in Settings; after that, the password on the variables page no longer applies.
  - q: Can people without an account open what I share?
    a: Yes, anyone with the link or QR code of a shared folder can open it and download its files without signing in. Only folders can be shared, and a share stays open until you stop it on the Sharings tab, so share only what is meant to be passed on.
  - q: How much space does each Quickshare user get?
    a: Each user starts with 100 MB of space and a speed limit for uploads and downloads. The admin can raise both for each user in Settings, up to what your server's disk holds.
  - q: Can I move my files from WeTransfer or Dropbox to Quickshare?
    a: There is nothing to move from WeTransfer, because its transfers expire. From Dropbox, download your files and upload them to Quickshare in the browser; hundreds of files go in one upload, and if one stops, uploading the same file again carries on where it left off. Raise the 100 MB space limit first, and share the folders again, because Dropbox links do not carry over.
  - q: How do I back up self-hosted Quickshare?
    a: "Back up Quickshare's one volume (quickshare-data), which holds every user's files, the database with users and shares, and the log. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/files.webp
    alt: "The Quickshare Files tab shown half in the dark theme and half in the light theme, with Files, Uploadings and Sharings tabs, Settings and Logout links, a keyword search box, an Add Folder field, used space of 169 MB out of 1 GB with an Upload button, a Stop Sharing button above the admin / files path, and a list of a Documents and a Pictures folder followed by camera photo files of 12 to 16 MB with their dates"
    caption: "Your files and folders in one page, with upload, search and sharing at hand."
    credit: { text: "Quickshare · LGPL-3.0", url: "https://github.com/ihexxa/quickshare" }
---

Quickshare is a free, open-source, self-hosted file sharing app: a private web page where you upload, organise and download files from any device, and share whole folders with anyone by a link or a QR code, in place of WeTransfer or a shared Dropbox or Google Drive folder. People you share with need no account.

Everyone you add gets their own home folder, a role and a space limit you set. Uploads of hundreds of files go in one go and can be resumed, search finds files by keyword, and the Sharings tab shows what you have shared so you can stop it in one click. A photographer could upload a client's wedding photos into a folder, share it, and hand the couple a QR code to scan on their phones to download the pictures.

Quickshare is deliberately simple. A share has no password or expiry date, files download one at a time, and there is no sync or phone app, though the page adapts to phone screens. Each user starts with 100 MB of space until you raise it. The project is still under active development, so later versions may change.

Cloudgate installs Quickshare on a server Cloudgate provides or one you connect and gives it a secure web address. Sign in as admin, then add your users.
