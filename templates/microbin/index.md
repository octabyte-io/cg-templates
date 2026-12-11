---
tagline: A tiny self-hosted pastebin for text, code, files and short links.
category: security
alternativeTo: [pastebin, onetimesecret, wetransfer]
ease: easy
easeNote: There are no accounts to set up; open your web address, paste text or drop a file and share the link.
license: BSD-3-Clause
goodFor: Small teams sharing snippets, files and short links that expire
features:
  - title: Paste text and code
    text: Share notes, logs or code with line numbers and syntax highlighting, or as plain raw text.
  - title: Share files
    text: Attach one or more files to an upload and send them as a single link.
  - title: Shorten links
    text: Turn a long web address into a short link on your own domain that redirects to it.
  - title: Set an expiry
    text: Uploads expire after 24 hours unless you choose otherwise, for up to a week.
  - title: Burn after reading
    text: Make an upload delete itself after it has been opened once, or after a set number of reads.
  - title: Lock it with a password
    text: Add a password to an upload, and choose encryption in the browser so the server cannot read it.
  - title: Pass it to a phone
    text: Every upload has a QR code and an easy-to-read link made of animal names, like pig-dog-cat.
switching:
  gain:
    - Text, files and short links in one small app, on your own web address
    - No ads and no sign-up, on a server you control
    - Uploads can expire, burn after reading and be password-protected
    - Optional end-to-end encryption, so the server stores only data it cannot read
  different:
    - There are no user accounts; anyone who can open your address can upload
    - Encryption is a choice per upload, not always on as in PrivateBin
    - There is no public archive or search like Pastebin's, and nothing is imported from it
    - Files are shared by link only; there is no email sending as in WeTransfer
faq:
  - q: Is MicroBin free?
    a: Yes. MicroBin is free, open-source software under the BSD 3-Clause licence, and every feature is in the self-hosted version, so you pay only for the server it runs on.
  - q: Is MicroBin a good alternative to Pastebin or PrivateBin?
    a: Yes, if you want more than text. Self-hosted MicroBin shares text and code like Pastebin, and also files, short links and QR codes, on your own web address with no ads. PrivateBin always encrypts notes in the browser; in MicroBin that encryption is a choice you make for each upload.
  - q: How do I sign in to MicroBin the first time?
    a: "No sign-in is needed to share: MicroBin has no user accounts, so you open your web address and paste or upload. The admin screen, which lists and removes every upload, is at /admin on your address; the username is admin and the password is the MICROBIN_ADMIN_PASSWORD that Cloudgate generated, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)."
  - q: Who can upload to my MicroBin?
    a: Anyone who can open your MicroBin web address can create uploads, because MicroBin has no user accounts. MicroBin can also put a password on the whole site, or make it read-only for everyone except people with an uploader password, if you don't want it open to the public.
  - q: How large a file can I share with MicroBin?
    a: MicroBin accepts up to 2 GB per upload, or 256 MB when the upload is encrypted, with its standard limits. Uploads expire after 24 hours unless you choose a different time, up to a week.
  - q: Does MicroBin send data anywhere?
    a: No, not as Cloudgate sets it up. MicroBin sends usage telemetry unless it is switched off, and the Cloudgate template for MicroBin switches it off, so your uploads and links stay on your server.
  - q: How do I back up self-hosted MicroBin?
    a: "Back up MicroBin's one data volume (microbin-data), which holds its database and every uploaded file, and keep a copy of the MICROBIN_ADMIN_PASSWORD variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See [How backups work](/guides/backup-and-restore/) and the user guide's [back up a whole Compose stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/new-upload.webp
    alt: "MicroBin's New upload form with Expiration set to 24 hours, Burn After set to No Limit, Syntax, Privacy set to Public and Password fields, a Content text box, a Select or drop file attachment area and a Save button"
    caption: "Paste text or drop a file, choose when it expires and who can see it, then save."
    credit: { text: "MicroBin · BSD-3-Clause", url: "https://microbin.eu/screenshots/" }
  - src: screenshots/code-paste.webp
    alt: "A Rust file shared in MicroBin with line numbers and syntax highlighting under the animal-name ID mole-whale-turkey, with Copy Text, Raw Text Content, QR, Edit, Remove and Copy URL buttons"
    caption: "Code is shown with line numbers and highlighting, with buttons to copy it, get the raw text or show a QR code."
    credit: { text: "MicroBin · BSD-3-Clause", url: "https://microbin.eu/screenshots/" }
  - src: screenshots/upload-list.webp
    alt: "MicroBin's List page with an Uploads table showing each key, created time, expiration and content type, with Copy, Edit and Remove links, and a URL Redirects table below"
    caption: "The list shows your uploads and short links, when each one expires, and lets you edit or remove them."
    credit: { text: "MicroBin · BSD-3-Clause", url: "https://microbin.eu/screenshots/" }
  - src: screenshots/image-upload.webp
    alt: "A photo of pink flowers shared in MicroBin, with QR, Edit, Remove and Copy URL buttons"
    caption: "Share a picture or any other file by link, or open it on a phone with the QR code."
    credit: { text: "MicroBin · BSD-3-Clause", url: "https://microbin.eu/screenshots/" }
---

MicroBin is a free, open-source, self-hosted pastebin and file-sharing app that lets you share text, code, files and short links that expire on their own, an alternative to Pastebin, Onetime Secret and WeTransfer. It is one small program that needs only a few megabytes of memory.

You paste text or drop in a file, choose when it expires, and get a link and a QR code to send. An upload can delete itself after it is read once, carry a password, or be encrypted in your browser so the server cannot read it. A web design studio, for example, can send a client a 500 MB zip of logo files that disappears after a week, share a block of website code with a developer, and turn a long staging address into a short link, all from one page on its own domain.

There are no user accounts: anyone who opens your web address can share (an uploader password can limit that), and one admin login lets you see and remove every upload. It works in any web browser, including on phones, and scripts can fetch any upload as plain raw text. If every paste must be encrypted so the server can never read it, [PrivateBin](/templates/privatebin/) does that for every note.

Cloudgate installs MicroBin on a server Cloudgate provides or one you connect, gives it a secure web address, sets its admin password and turns off its usage telemetry.
