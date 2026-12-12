---
apps:
  privatebin:
    fit: "Shares text, code with syntax highlighting, or Markdown by link, with an expiry from five minutes to never, an optional password and burn after reading. Everything is encrypted in your browser, so your server cannot read the pastes. By design it has no accounts, no list of your pastes, no public archive or search, and no API for browsing pastes."
    import: no
  microbin:
    fit: "Shares text and code with syntax highlighting, and also files, short links and a QR code for each upload, from your own address with no adverts. Uploads expire after 24 hours by default, can delete themselves after a set number of reads and can carry a password; encryption in the browser is a choice for each upload, not always on as in PrivateBin. It has no user accounts and no public archive or search like Pastebin's."
    import: no
  paaster:
    fit: "Shares text, code with highlighting for its language, Markdown and files up to 10 MB by default, with every paste encrypted in your browser and no way to turn that off. Pastes can delete themselves once viewed or after a time you choose, and can carry a passphrase. Unlike PrivateBin it keeps a searchable list of your pastes in your browser, offers optional accounts with two-factor sign-in, and moves a paste to another device with a short code. It has no public archive or search like Pastebin's."
    import: no
  opengist:
    fit: "Shares text and code with syntax highlighting and Markdown as public, unlisted or private snippets, with accounts, search, revision history and links that can expire, and no adverts. Each snippet is a Git repository you can clone and push over HTTPS. Unlike PrivateBin it does not encrypt snippets, so your server can read them, and it has no burn after reading; it suits a searchable snippet library more than one-off secret sharing."
    import: no
  pictshare:
    fit: "Shares text pastes by short link from your own address, with syntax highlighting and Raw and Download buttons, as one part of a media host that also takes images, video and audio. Unlike PrivateBin, pastes are not encrypted and have no password, expiry or burn after reading, and there is no public archive or search like Pastebin's."
    import: no
  wastebin:
    fit: "A minimal pastebin in one small program: text and code with highlighting for more than 170 languages, Markdown shown as a formatted page, expiry from 10 minutes to never, burn after reading, a QR code and a JSON API for scripts. A paste can be encrypted with a password, but on the server rather than in your browser as in PrivateBin. It has no accounts, no admin page, no file uploads and no public archive or search."
    import: no
  bytestash:
    fit: "Keeps snippets rather than quick pastes: each person has an account with a searchable library of code snippets with tags and syntax highlighting, and any snippet can be shared by a link that expires or requires sign-in, or made public. Snippets are stored readable on your server rather than encrypted in the browser as in PrivateBin, and it has no public archive of pastes."
    import: no
  rustypaste:
    fit: "Shares text and files from the terminal: send a file or a block of text with one curl command and get a short link back, with an expiry, a one-time link that works once, or a password the server generates. It also shortens long links. It has no web page to paste into, no syntax highlighting and no public archive, uploads need a token so strangers cannot post, the default limit is 10 MB per file, and files are not encrypted, so your server can read them."
    import: no
moving: |
  There is nothing to import. Pastes are short-lived and PrivateBin cannot read Pastebin's, so copy any paste you still need into a new PrivateBin paste and share the new link. Choose a default expiry that suits your team, such as one week, and turn on burn after reading for anything sensitive. Keep the delete link that PrivateBin shows after you create a paste, since there is no account to find it again. MicroBin works the same way: paste the text, choose its syntax, expiry and whether it burns after reading, choose encryption for anything private, and share the link or its QR code. Its admin page, behind the admin password Cloudgate generated, lists and removes every upload. In wastebin, paste the text, pick the language or Markdown, an expiry and burn after reading, add a password for anything private and share the link; only the browser that created a paste can delete it. In Paaster, paste or drop the text in, set when it expires from the owner panel, add a passphrase for anything sensitive and share the link; the paste stays in your browser's list of pastes, or in your account if you create one, so you can find and delete it later.

  ByteStash has no Pastebin import either. Create the first account at /register, save the pastes you want to keep as snippets with tags, and share them with a link that can expire.

  Opengist has accounts instead: the first account you register becomes the admin, and you can then turn off sign-ups in its admin panel. Paste each snippet you want to keep into a new snippet, choose public, unlisted or private, and add topics so you can find it again by search.

  With PictShare, open the Paste Text/Markdown tab, type the upload code Cloudgate made, paste your text and share the short link. Pastes stay until you delete them, so keep the delete code, or remove them from the admin panel.
  rustypaste has no web page, so share the upload token Cloudgate generated with your team and paste from the terminal: pipe a log or file to your address with curl, or use the rpaste command-line tool, and add an expiry header to anything short-lived. To remove an upload early, send a delete request with the separate delete token Cloudgate generated.
faq:
  - q: "Can the person who runs the server read my pastes?"
    a: "Not in PrivateBin. The text is encrypted in your browser and the key stays in the part of the link after the # sign, which browsers never send to the server. You do trust whoever runs it not to change the app's code. Anyone with the full link can read it, so add a password and send it another way for anything sensitive. Paaster works the same way and always encrypts, with no option to turn it off. In MicroBin the server can read a paste unless you choose encryption in the browser for that upload. In wastebin the server can read a paste unless you set a password, and even then the encryption happens on the server. In Opengist the server can always read snippets, including private ones."
  - q: "Does PrivateBin have syntax highlighting?"
    a: "Yes. Choose source code for highlighting and line numbers, Markdown for a formatted preview, or plain text."
  - q: "Can I see a list of my pastes?"
    a: "Not in PrivateBin: it has no accounts, so it keeps no list. Save each link, and the delete link if you might want to remove a paste early. MicroBin has no accounts either, but its admin page lists every upload on your server. wastebin keeps no list and has no admin page. rustypaste keeps no list you can browse, so save each link. Opengist has accounts, so each person sees and searches their own snippets. Yes in Paaster too: your browser keeps a searchable list of the pastes you made, and an optional account keeps that list when you sign in on another device."
  - q: "When is Opengist the better choice?"
    a: "When you want to keep snippets rather than share them once: Opengist has accounts, search, topics and revision history, and every snippet is a Git repository you can clone and push. Choose PrivateBin instead when a paste must be encrypted so your server cannot read it."
  - q: "Should I choose PrivateBin, MicroBin, Paaster, wastebin, PictShare or rustypaste?"
    a: "Choose PrivateBin if every paste must be encrypted so your server can never read it, with no accounts at all. Choose Paaster for the same always-on encryption plus a list of your pastes, optional accounts and sending a paste to another device. Choose MicroBin if you also want to share files, up to 2 GB per upload, turn long addresses into short links and show a QR code for each upload, with encryption as a choice for each upload. Choose wastebin for the smallest, simplest pastebin for code and Markdown, with highlighting for more than 170 languages and a password when you need one. Choose PictShare if pastes are a small part of what you share and you mostly host images and videos by link; its pastes are not encrypted and do not expire. Choose rustypaste if you share logs, snippets and files from the terminal or from scripts, need no web page, and want one-time links and short links without encryption."
  - q: "Should I choose ByteStash instead?"
    a: "Choose ByteStash if you want to keep your snippets in a searchable library with accounts, rather than share short-lived pastes. Its snippets are not encrypted in the browser, so PrivateBin stays the choice for sensitive text."
---

Pastebin.com is the best-known site for sharing text and code by link. Developers use it for logs, snippets and configuration files, and it has a public archive of pastes anyone can browse.

People look for an alternative because the free service shows adverts and limits free accounts to 10 private and 10 unlisted pastes, 500 KB per paste and 20 pastes a day, and pastes sit readable on Pastebin's servers. A self-hosted PrivateBin shares text by link from your own address, with no adverts or accounts, and encrypts every paste in the browser so even your server cannot read it. MicroBin does the same job and adds files, short links and QR codes, with encryption as a choice for each upload. Paaster encrypts every paste like PrivateBin and adds a list of your pastes and optional accounts, and wastebin keeps it minimal, with Markdown pages and highlighting for more than 170 languages. PictShare adds text pastes to a self-hosted image and video host, without encryption or expiry. rustypaste is for the terminal: one curl command uploads a file or text and returns a link that can expire or work only once. Opengist is for keeping a searchable library of snippets with accounts and Git access, without encryption.
