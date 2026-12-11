---
apps:
  slink:
    fit: "The same upload-and-share workflow on your own domain: drop in images, get a link, and resize or convert the image through that link. It adds what ImgBB does not: links private by default, passwords, expiry dates, revoking and collections. Images are served from your one server, so very busy embeds depend on the server's size."
    import: no
  pictshare:
    fit: "Upload images, GIFs and MP4 videos and get a short link and a QR code for each, on your own domain, and resize, rotate, filter or convert an image to WebP by changing its link. It strips EXIF data such as GPS location from photos. There are no accounts or per-user albums, only an upload code, and links do not expire."
    import: no
moving: |
  There is no import from ImgBB, so upload the images you still need again; Slink accepts many at once, by dragging or pasting, and spots duplicates. Copy each new link, choosing a size and format if you want, and replace the old ImgBB links where they are embedded. Uploads are limited to 15 MB per image by default.

  With PictShare, type the upload code Cloudgate made and drop in the images you want to keep; uploading the same file twice gives back the first link. Copy each short link and replace the old ImgBB links where they are embedded.
faq:
  - q: "Can I embed Slink images on other websites?"
    a: "Yes. Copy an image's link, with a width, height or format if you want one, and use it wherever you would have used an ImgBB link. A password-protected or expired link will not show the image."
  - q: "Is there a size limit?"
    a: "Yes. Slink accepts up to 15 MB per image by default. Total storage is limited only by your server's disk, or by the S3-compatible storage you connect."
  - q: "Can I move my ImgBB images to Slink?"
    a: "Not automatically. Slink has no ImgBB importer, so upload the images you still need again; Slink takes many at once and spots duplicates. Then replace the old ImgBB links where they are embedded with the new Slink links."
  - q: "Should I choose Slink or PictShare?"
    a: "Choose Slink if you want accounts and control over who sees each image, with private links, passwords, expiry dates and collections. Choose PictShare for the simplest ImgBB-style host: no accounts, an upload code and a short public link, and it takes GIFs, MP4 videos, audio and text too. Neither can import from ImgBB."
---

ImgBB is a free hosted image upload site: you upload a picture and get a direct link and embed codes to use on forums, websites and chats.

People look for an alternative when they want their images on their own domain, under their own rules, rather than on a free host that could change its terms or remove files. A self-hosted Slink keeps the same simple upload-and-link workflow, adds private links, passwords and expiry dates, and stores everything on your own server or S3 storage. PictShare keeps the workflow even simpler, with no accounts and short public links, and takes video and audio as well as images.
