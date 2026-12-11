---
tagline: Self-hosted image hosting for pictures, clips and text, like Imgur.
category: files-photos
alternativeTo: [imgur, pastebin, imgbb]
ease: easy
easeNote: Open your PictShare address, type the upload code Cloudgate made into the Upload Code box, and drop in your first files.
license: AGPL-3.0-or-later
goodFor: Sharing screenshots, images, short videos and text snippets by link, with no accounts to manage
features:
  - title: Share any file by a short link
    text: Drop in images, GIFs, MP4 videos, audio or text and get a short link and a QR code for each one.
  - title: Resize images by editing the link
    text: Add a size such as 800x600, a rotation or a filter like blur or sepia to the link, and the original stays as it was.
  - title: Smaller files for the web
    text: PictShare turns GIFs into MP4 videos and serves JPG and PNG images as WebP to browsers that support it.
  - title: Location data removed
    text: PictShare strips the EXIF data from photos, including GPS location and camera model, when you upload them.
  - title: Paste text and code
    text: Paste text into its own tab and share it as a page with syntax highlighting, a raw view and a download button.
  - title: Group uploads into albums
    text: Pick several uploads and make one album link, with an embed code for your website.
  - title: Only you can upload
    text: Uploads need your upload code, so the site never becomes an open file host, and the admin panel shows views and handles abuse reports.
  - title: Upload from your tools
    text: ShareX, Greenshot, command-line scripts and AI agents can upload through its API and built-in MCP server.
switching:
  gain:
    - Your images stay on your own server and your own web address, with no ads around them
    - Video, audio and text pastes live in the same place as your images
    - Resized and filtered versions come from the link, with no editing app needed
    - Location data is removed from every photo you upload
  different:
    - There is no community or public gallery like Imgur's
    - There are no accounts or private links, so anyone with a link can see the file
    - Links do not expire on their own; you delete files yourself
    - PictShare cannot import from Imgur or Pastebin, so you upload your files again
faq:
  - q: Is PictShare free?
    a: Yes. PictShare is free, open-source software under the AGPL-3.0-or-later licence, with no paid edition or locked features. Its maker also sells a commercial licence to companies that don't want the AGPL terms. You pay only for your server and its storage.
  - q: Is PictShare a good alternative to Imgur?
    a: Yes, if you want Imgur's upload-and-share links on your own web address with no ads. PictShare also takes videos, audio and text pastes, and resizes images through the link. It has no community, no accounts and no private links, so it does not replace Imgur as a place to be seen.
  - q: How do I upload files and sign in to PictShare?
    a: "There are no user accounts. To upload, type the upload code into the Upload Code box on the home page; Cloudgate generates it as UPLOAD_CODE on the stack's Variables tab ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file)). The admin panel is at /admin, and its password is ADMIN_PASSWORD on the same tab."
  - q: Can strangers upload files to my PictShare?
    a: No. Only people who know the upload code can upload, so give it only to people you trust. Anyone who has a file's link can view that file, and visitors can report a file from the Report abuse page.
  - q: Can I move my images from Imgur to PictShare?
    a: No, PictShare has no import tool. Download the images you want to keep from Imgur and drop them into PictShare, which accepts many files at once, then replace the old links.
  - q: Does PictShare remove location data from photos?
    a: Yes. PictShare removes the EXIF data from uploaded photos, including GPS location and camera model, so photos taken on a phone don't reveal where they were taken.
  - q: How do I back up self-hosted PictShare?
    a: "Back up PictShare's uploads volume (pictshare-data), which holds every file and album, and keep a copy of the UPLOAD_CODE and ADMIN_PASSWORD variables; the logs (pictshare-logs) and cache (pictshare-redis) volumes are optional. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back. See [Back up and restore](/guides/backup-and-restore/)."
screenshots:
  - src: screenshots/uploads.webp
    alt: "The PictShare home page after uploading four bakery images, with a green box for each upload showing its short link, a Copy URL button and a Show QR code button, a masked Upload Code field, the tabs File Upload, Paste Text/Markdown and My Uploads, and a My Uploads grid of four image cards, each with Copy URL, Show QR code and Delete buttons"
    caption: "Drop in files and copy each one's short link; My Uploads keeps the list in your browser."
  - src: screenshots/album.webp
    alt: "A PictShare album page created on 2026-12-11 with four images, Sourdough loaf, Raspberry tart, Shop window and Catering trays, and an Embed this album box with an iframe code and a Copy button"
    caption: "An album groups several uploads under one link, with an embed code for your website."
  - src: screenshots/text-paste.webp
    alt: "A shared PictShare text paste listing a bakery's weekend opening hours and pre-order cut-off, shown with syntax highlighting under Raw and Download buttons"
    caption: "Text pastes get their own link, with raw and download views."
  - src: screenshots/admin-stats.webp
    alt: "The PictShare admin Stats page with a search box and a table of uploads listing each file's link, views, original file name, file type, upload time, size and uploader IP, with a red Delete button on every row"
    caption: "The admin panel lists every upload with its views, and deletes any file."
---

PictShare is a free, open-source app for self-hosted image hosting, and an alternative to Imgur and Pastebin. You upload images, GIFs, videos, audio and text, and share each one by a short link on your own web address. It has no accounts: an upload code decides who can add files, and anyone with a link can view.

Its handiest trick is the link itself. Add a size, a rotation or a filter to an image's address and PictShare serves that version, while the original stays unchanged. It removes location data from photos, turns GIFs into MP4 videos and stores a file uploaded twice only once. A bakery, for example, could upload photos of the week's cakes, put the links in its newsletter, show a smaller version of each on its website by adding a size to the link, and collect them all in one album for a catering client.

You upload in the browser, on a computer or a phone, or from ShareX, Greenshot and scripts through PictShare's API. AI agents can upload through its built-in MCP server. An admin panel shows each file's views and handles abuse reports.

Cloudgate installs PictShare on a server Cloudgate provides or one you connect, and gives it a secure web address. It needs no database, so a small server is enough. Your files stay on that server.
