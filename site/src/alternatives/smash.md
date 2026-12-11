---
apps:
  psitransfer:
    fit: "Does the same job, sending large files by link, with an expiry time, one-time downloads and an optional password, and recipients need no account. It is plainer than Smash: no branded transfer pages, previews only for small files, and no transfer statistics beyond an admin page listing every upload."
    import: no
  gokapi:
    fit: "Sends large files by link that expire after a set number of downloads or days, with an optional password, accounts for your team and an activity log of downloads. Each file gets its own link rather than one transfer page, there are no branded pages or previews, and it sends no email notifications."
    import: no
  plik:
    fit: "Does the same job with logins for each person on your team: upload files, choose how long they stay, up to 30 days, and share a link that recipients open without an account, with one-time downloads, passwords, file previews and optional end-to-end encryption. It has no branded transfer pages or download statistics, and sends no emails."
    import: no
  sharry:
    fit: "Sends large files by link with an expiry, a password and a view limit, shows image and PDF previews and a Markdown description on the download page, and adds upload pages for receiving files. It has no branded transfer pages or transfer statistics, senders need an account, and each share is capped at 1.5 GB by default."
    import: no
  erugo:
    fit: "Closer to Smash's paid features: branded share pages with your logo, colours and background images, download alerts by email and statistics on shares and downloads, plus links emailed to recipients and one-time upload links for clients. Senders need an account, emails need your own mail account set up, and shares are capped at 2 GB and 10 days until an admin raises the limits."
    import: no
  send:
    fit: "Sends files by a link that expires after a set number of downloads or a set time, with an optional password, and encrypts them end to end in your browser, so your server cannot read them. Recipients need no account. Each upload holds up to 1 GB, there are no download statistics beyond the downloads left shown in the sender's own browser, and anyone who can open its address can upload."
    import: no
  pingvin-share-x:
    fit: "Sends large files or whole folders by link with an expiry, a password, a view limit and your own link name, and recipients preview files or download them as a ZIP without an account. You can set your logo, app name and colours for every page, and once an email server is set up it emails links to recipients and tells you when files are downloaded. There are no per-transfer pages like Smash's, and each share is capped at 1 GB until an admin raises it."
    import: no
moving: |
  There is nothing to import, since transfers are temporary. With PsiTransfer, give the upload password to everyone on your team who sends files, and have them pick an expiry time for each transfer, from one hour to four weeks or a single download. Send links by copying them, showing a QR code or using the email button, which opens your own mail program. To see what was downloaded, open the admin page with the admin password Cloudgate created, shown on the app's variables page. With Plik, the admin creates an account for each sender on the Admin page; the same page lists uploads and server statistics. With Gokapi, add an account for each sender, set each file's download and day limits, and check downloads in its activity log. With Sharry, invite your team, then create a share for each transfer with its expiry, password and description, publish it and send the link. With Erugo, create the admin account right after setup, add your logo and background, enter your email account so it can send links and download alerts, and invite your team. With Pingvin Share X, create your account right after setup, since the first one becomes the admin, enter the app's real web address as the App URL in its admin settings, add your logo, colours and email server there, and invite your team. With Send there is no password or admin page: share its address only with your team, and each sender sees their own uploads, with downloads and time left, in their browser.
faq:
  - q: "Can PsiTransfer, Sharry, Erugo, Send or Pingvin Share X show my logo on the download page like Smash?"
    a: "PsiTransfer has no branding options in the app; its pages can only be changed by editing its templates, which needs a technician. Sharry lets you change only the app's name and logo. Erugo has branding built in: logo, colours, background images and app name. Send can show your own logo, colours and footer through its server settings, the same on every page rather than per transfer. Pingvin Share X lets the admin set the logo, app name, colours and custom CSS for every page, not per transfer."
  - q: "Can I see whether my files were downloaded?"
    a: "With PsiTransfer, yes, on the admin page, which lists every upload with its created, downloaded and expiry dates. Gokapi shows downloads in its activity log and counts them for each file. Send shows each sender, in their own browser, how many downloads and how much time each link has left. None of these three emails you when a download happens, and Plik does not tell you when files are downloaded. Sharry has no transfer statistics. Erugo does email you when files are downloaded, once its email is set up, and keeps statistics on shares and downloads. Pingvin Share X can email you when files are downloaded, once its email is set up."
  - q: "Are my files encrypted?"
    a: "Send encrypts every file end to end in your browser, and the key is only in the link. Plik can encrypt files end to end if you turn it on. PsiTransfer and Gokapi, as Cloudgate installs it, store files unencrypted on your server until they expire."
---

Smash is a file transfer service for sending large files by link, with customisable transfer pages, previews and statistics on paid plans.

People look for an alternative when they send large files often and would rather keep them on their own server than on Smash's, with no account needed by anyone. A self-hosted PsiTransfer does the sending part on your server, limited only by its disk. Gokapi adds team accounts and links that stop after a set number of downloads, Plik adds a login for each person on your team and optional end-to-end encryption, Sharry adds sign-in for senders and upload pages for receiving files, and Erugo adds branded pages, emailed links and download alerts. Pingvin Share X adds your logo and colours, emailed links, download alerts and sign-in with your existing Google, Microsoft or company login. Send needs no accounts and encrypts every file end to end, so the files on your server can only be opened with the link.
