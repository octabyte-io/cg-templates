---
tagline: Self-hosted file sharing that sends large files by link.
category: files-photos
alternativeTo: [wetransfer, dropbox-transfer, smash, dropbox-file-requests]
ease: some-setup
easeNote: Create your admin account right after setup, then enter the app's web address as the App URL in its admin settings so share links point to it.
license: BSD-2-Clause
goodFor: Teams that send big files to clients and collect files back, signing in with their existing Google, Microsoft or company login
features:
  - title: Send files and folders by link
    text: Drag in files or whole folders, or paste them, and get one link; recipients download without an account.
  - title: Choose how long a link lasts
    text: Set an expiry from minutes to years, or keep a share until you delete it.
  - title: Protect a share
    text: Add a password and a limit on how many times the share can be opened.
  - title: Pick a link people can read
    text: Name the link yourself, such as /s/unit-7-handover, or let the app make one up.
  - title: Collect files from clients
    text: A reverse share is an upload link with its own expiry, size limit and number of uses, so a client can send files to you.
  - title: Email the link and hear about downloads
    text: Send the link to recipients and get told when they download, once you connect your email account.
  - title: Sign in the way your team already does
    text: Use a password with two-step sign-in, or Google, Microsoft, GitHub, Discord, LDAP or your own single sign-on.
  - title: Make it yours
    text: Set the app's name, logo and colours, and use it in any of 34 languages.
switching:
  gain:
    - No plan per sender; you pay only for your server and its disk
    - Files go from your server to your client, not through another company
    - Clients can send files back to you with an upload link
    - Your team signs in with the accounts it already has
  different:
    - Each share is capped at 1 GB until the admin raises the limit
    - Emailing links and download alerts need your own email account set up first
    - No phone or desktop apps, and no branded backgrounds on the download page
    - Old transfers don't move across, which rarely matters because they expire anyway
faq:
  - q: Is Pingvin Share X free?
    a: Yes, Pingvin Share X is free and open source under the BSD-2-Clause licence, with no paid edition and no fee per user. You pay only for your server and its disk.
  - q: What is the difference between Pingvin Share and Pingvin Share X?
    a: Pingvin Share X is the community fork that carries on Pingvin Share, which its author archived on 29 June 2025. The original's own page now recommends Pingvin Share X, which keeps the same way of working and still gets new features and fixes.
  - q: Is Pingvin Share X a good alternative to WeTransfer?
    a: Yes, for sending big files by link from your own business. Like WeTransfer it gives each transfer one link with an expiry, and it adds passwords, view limits, upload links for clients and sign-in for your team. It has no phone apps and no branded backgrounds.
  - q: Do the people I send files to need an account?
    a: No, recipients open the link, type the password if you set one, and download the files one by one or all at once as a ZIP. Only the people who send files need an account.
  - q: How do I sign in to Pingvin Share X the first time?
    a: The first account you create becomes the admin, and there is no default password. Open the app's address, choose Sign up and create your account, then open the admin settings and set App URL to the app's web address, and turn off open sign-up if only your team should have accounts.
  - q: How big can files be in Pingvin Share X?
    a: Up to 1 GB per share by default, and the admin can raise that in the settings. Beyond that, the only limit is your server's disk.
  - q: Can I move my transfers from WeTransfer to Pingvin Share X?
    a: No, and there is rarely a need, because WeTransfer transfers expire. Upload the files you still need to send in Pingvin Share X and send a new link.
  - q: How do I back up self-hosted Pingvin Share X?
    a: "Back up its two volumes: pingvin-share-x-data, which holds the database of accounts, shares and settings and the uploaded files, and pingvin-share-x-images, which holds the logo you set. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies both from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/upload.webp
    alt: "The Pingvin Share X upload page with a drop area for files, a note that you can drag files in, upload a folder or paste from the clipboard up to 1 GB, an Append folder button, a Share button, and four files ready to send: a quarterly report PDF, a floor plan image, a site walkthrough video and an invoice PDF"
    caption: "Drop in files or a folder, then press Share."
  - src: screenshots/create-share.webp
    alt: "The Pingvin Share X Create Share dialog with the link unit-7-handover and its full web address, an expiry of 14 days with a Permanent share option, and open security options with a password filled in and maximum views set to 10"
    caption: "Choose the link, how long it lasts, a password and a view limit."
  - src: screenshots/download.webp
    alt: "A Pingvin Share X share as a recipient sees it, named Oak & Ivy shoot with the note Product photos, full resolution, 4 files totalling 32.1 MB, a Download all button and preview, copy link and download buttons for each photo"
    caption: "Recipients download each file or everything at once, with no account."
  - src: screenshots/reverse-share.webp
    alt: "The Pingvin Share X Create reverse share dialog with an upload link, an expiry of 7 days, a maximum share size of 1 GB, a maximum of 1 use, and switches for Simple mode and Public access"
    caption: "A reverse share gives a client a link to upload files to you."
---

Pingvin Share X is free, open-source, self-hosted file sharing: a WeTransfer alternative that sends large files by link from your own server. You drop in files or whole folders, choose when the link expires, add a password or a limit on views if you want, and send it. The people you send it to need no account.

It is the community fork of Pingvin Share, which its author archived in 2025, so it suits anyone who ran the original and wants something that is still kept up to date. A small architecture practice, for example, could send a client the drawings for a house extension behind a password and a two-week link, and send the builder a reverse share, an upload link, to collect site photos back.

Pingvin Share X works in any web browser, including on a phone, in 34 languages. Your team can sign in with a password and two-step sign-in, or with Google, Microsoft or your company's single sign-on. To email links to recipients and get download alerts, connect your email account in the admin settings.

Cloudgate installs Pingvin Share X on your server with a secure web address. Create your admin account first, then set that address as the App URL so every link points to it.
