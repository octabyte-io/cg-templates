---
tagline: An encrypted pastebin for text, code and files, with a paste history.
category: security
alternativeTo: [pastebin]
ease: easy
easeNote: There is nothing to set up; open your web address, paste text or drop a file and share the link.
license: AGPL-3.0-only
goodFor: Teams who want every paste encrypted and a list of the pastes they shared
features:
  - title: Always encrypted
    text: Every paste is encrypted in your browser before it is sent, and this can't be turned off, so your server stores only data it cannot read.
  - title: Choose when it disappears
    text: Delete a paste once it has been viewed, or after a number of minutes, hours, days, weeks or months, or keep it.
  - title: Find your pastes again
    text: Your browser keeps a searchable list of the pastes you made, so you can rename them, change when they expire or delete them later.
  - title: Add a passphrase
    text: Ask for a passphrase as well as the link before a paste opens, and send the passphrase another way.
  - title: Share code and files
    text: Paste code with line numbers and highlighting picked for its language, show Markdown formatted, or drop in a file.
  - title: Send to another device
    text: Move a paste from your phone to your computer by typing a short code that works for five minutes, or scan its QR code.
  - title: Optional accounts
    text: Create an account with two-factor sign-in to keep your list of pastes when you sign in on another device.
switching:
  gain:
    - Every paste is encrypted in the browser, so your server never sees what was shared
    - No ads, and pastes live on your own web address
    - A list of your own pastes without needing an account
    - Pastes can delete themselves once read, or after a time you choose
  different:
    - Uploads are limited to 10 MB per paste by default
    - There is no public archive or search of other people's pastes
    - Anyone who can reach your web address can create pastes and accounts
    - The paste list lives in your browser, so clearing it loses the list unless you use an account
faq:
  - q: Is Paaster free?
    a: Yes. Paaster is free, open-source software under the AGPL-3.0 licence, with no paid edition, so you pay only for the server it runs on.
  - q: Can the Paaster server read my pastes?
    a: No. Paaster encrypts each paste in your browser, and the key stays in the part of the link after the "#", which browsers never send to the server. Anyone with the whole link can read the paste, so add a passphrase for anything sensitive. You do trust whoever runs the server not to change the app's code, which is a reason to run it yourself.
  - q: Is Paaster a good alternative to Pastebin?
    a: Yes, for private sharing. Paaster shares text, code and files by link like Pastebin, but on your own web address, with no ads, and with every paste encrypted so the server cannot read it. It has no public archive or search, because it is built for private links.
  - q: Do I need an account to use Paaster?
    a: No. Paaster has no admin login and needs no account; open your web address and paste or drop a file to get a link. Anyone can create an optional account from the login page, with two-factor sign-in, to keep their list of pastes across devices.
  - q: How long do Paaster pastes last?
    a: Paaster pastes last as long as you choose. Set a paste to delete itself once it has been viewed, after a number of minutes, hours, days, weeks or months, or never. You can change this later from the paste's owner panel.
  - q: Can I share files with Paaster?
    a: Yes. Drag a file onto Paaster's page to upload it, encrypted like any other paste. Uploads are limited to 10 MB in total by default.
  - q: Can I use Paaster on my phone?
    a: Yes, Paaster works in the phone's web browser; there is no separate app. Open a paste on your phone and choose Send to device to move it to your computer with a short code, or scan a paste's QR code.
screenshots:
  - src: screenshots/paste-view.webp
    alt: "A Paaster paste of Svelte and TypeScript code with line numbers and highlighting, split diagonally into a dark and a light theme, with Copy code to clipboard, Download and Raw mode buttons, and an Owner Panel on the right with Rename, Expire after set to Never, Language set to auto-detect, Wrap words, and Generate QR code, Share link, Shortcuts and Delete buttons"
    caption: "Open a paste to copy or download it, and use the owner panel to set when it expires, share it or delete it."
    credit: { text: "Paaster · AGPL-3.0", url: "https://github.com/WardPearce/paaster/blob/v3.6.3/previews/image.png" }
---

Paaster is a free, open-source, self-hosted end-to-end encrypted pastebin for sharing text, code and files as links, an alternative to Pastebin. Every paste is encrypted in your browser before it leaves your computer, and that can't be switched off, so the server only ever stores data it cannot read.

Instead of pasting a log file or a password into a chat, where it stays for years, you share a link. An IT contractor, for example, can paste a client's router settings, add a passphrase, set the paste to delete once it has been viewed and send the link, then find it later in the list of pastes Paaster keeps in the browser if it needs to be removed early.

Pastes can delete themselves after being viewed or after minutes, hours, days, weeks or months, or stay until you delete them. Code gets line numbers and highlighting for its language, Markdown can be shown formatted, and you can drop in a file. Send to device moves a paste to another device with a short code, and an optional account with two-factor sign-in keeps your list of pastes across devices. It works in any web browser, in 20 languages and 28 themes.

Cloudgate installs Paaster on a server Cloudgate provides or one you connect, and gives it a secure web address.
