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
  pictshare:
    fit: "Shares text pastes by short link from your own address, with syntax highlighting and Raw and Download buttons, as one part of a media host that also takes images, video and audio. Unlike PrivateBin, pastes are not encrypted and have no password, expiry or burn after reading, and there is no public archive or search like Pastebin's."
    import: no
  wastebin:
    fit: "A minimal pastebin in one small program: text and code with highlighting for more than 170 languages, Markdown shown as a formatted page, expiry from 10 minutes to never, burn after reading, a QR code and a JSON API for scripts. A paste can be encrypted with a password, but on the server rather than in your browser as in PrivateBin. It has no accounts, no admin page, no file uploads and no public archive or search."
    import: no
moving: |
  There is nothing to import. Pastes are short-lived and PrivateBin cannot read Pastebin's, so copy any paste you still need into a new PrivateBin paste and share the new link. Choose a default expiry that suits your team, such as one week, and turn on burn after reading for anything sensitive. Keep the delete link that PrivateBin shows after you create a paste, since there is no account to find it again. MicroBin works the same way: paste the text, choose its syntax, expiry and whether it burns after reading, choose encryption for anything private, and share the link or its QR code. Its admin page, behind the admin password Cloudgate generated, lists and removes every upload. In Paaster, paste or drop the text in, set when it expires from the owner panel, add a passphrase for anything sensitive and share the link; the paste stays in your browser's list of pastes, or in your account if you create one, so you can find and delete it later. In wastebin, paste the text, pick the language or Markdown, an expiry and burn after reading, add a password for anything private and share the link; only the browser that created a paste can delete it.

  With PictShare, open the Paste Text/Markdown tab, type the upload code Cloudgate made, paste your text and share the short link. Pastes stay until you delete them, so keep the delete code, or remove them from the admin panel.
faq:
  - q: "Can the person who runs the server read my pastes?"
    a: "Not in PrivateBin. The text is encrypted in your browser and the key stays in the part of the link after the # sign, which browsers never send to the server. You do trust whoever runs it not to change the app's code. Anyone with the full link can read it, so add a password and send it another way for anything sensitive. Paaster works the same way and always encrypts, with no option to turn it off. In MicroBin the server can read a paste unless you choose encryption in the browser for that upload. In wastebin the server can read a paste unless you set a password, and even then the encryption happens on the server."
  - q: "Does PrivateBin have syntax highlighting?"
    a: "Yes. Choose source code for highlighting and line numbers, Markdown for a formatted preview, or plain text."
  - q: "Can I see a list of my pastes?"
    a: "Not in PrivateBin: it has no accounts, so it keeps no list. Save each link, and the delete link if you might want to remove a paste early. MicroBin has no accounts either, but its admin page lists every upload on your server. wastebin keeps no list and has no admin page. Yes in Paaster: your browser keeps a searchable list of the pastes you made, and an optional account keeps that list when you sign in on another device."
  - q: "Should I choose PrivateBin, MicroBin, Paaster, wastebin or PictShare?"
    a: "Choose PrivateBin if every paste must be encrypted so your server can never read it, with no accounts at all. Choose Paaster for the same always-on encryption plus a list of your pastes, optional accounts and sending a paste to another device. Choose MicroBin if you also want to share files, up to 2 GB per upload, turn long addresses into short links and show a QR code for each upload, with encryption as a choice for each upload. Choose wastebin for the smallest, simplest pastebin for code and Markdown, with highlighting for more than 170 languages and a password when you need one. Choose PictShare if pastes are a small part of what you share and you mostly host images and videos by link; its pastes are not encrypted and do not expire."
---

Pastebin.com is the best-known site for sharing text and code by link. Developers use it for logs, snippets and configuration files, and it has a public archive of pastes anyone can browse.

People look for an alternative because the free service shows adverts and limits free accounts to 10 private and 10 unlisted pastes, 500 KB per paste and 20 pastes a day, and pastes sit readable on Pastebin's servers. A self-hosted PrivateBin shares text by link from your own address, with no adverts or accounts, and encrypts every paste in the browser so even your server cannot read it. MicroBin does the same job and adds files, short links and QR codes, with encryption as a choice for each upload. Paaster encrypts every paste like PrivateBin and adds a list of your pastes and optional accounts, and wastebin keeps it minimal, with Markdown pages and highlighting for more than 170 languages. PictShare adds text pastes to a self-hosted image and video host, without encryption or expiry.
