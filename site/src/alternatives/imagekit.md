---
apps:
  thumbor:
    fit: "Covers ImageKit's on-the-fly image transformations: resizing, cropping, smart cropping that keeps faces in frame, about 29 filters and conversion to WebP, AVIF and other formats, by web address, from originals on the website or storage you already use. It has no usage fees. It has no media library, video processing, AI editing or built-in CDN, which ImageKit includes."
    import: no
moving: |
  There is nothing to import. If ImageKit reads your images from your own website or storage, point Thumbor at the same place; images uploaded to ImageKit's media library need downloading to your own storage first. Copy the security key Cloudgate created from the stack's variables, add a Thumbor library for your site's language, such as Python, Node.js, Ruby or PHP, and build signed addresses with the sizes and crops your ImageKit addresses asked for. Change your site's image addresses page by page, keep ImageKit running until every page has moved, and put a CDN in front of Thumbor for heavy traffic.
faq:
  - q: "Does Thumbor have a media library like ImageKit?"
    a: "No. Thumbor stores no originals of its own; it reads them from your website or storage and keeps only a 30-day cache of originals and finished images."
  - q: "Can Thumbor process video like ImageKit?"
    a: "No. Thumbor works on images only."
developer: "Yes, for the setup. Cloudgate installs Thumbor and creates its security key, but someone has to change your website's code so its image addresses point at Thumbor and are signed with that key."
---

ImageKit is a hosted media CDN: it optimizes and transforms images and video by URL, stores files in a media library and adds AI features such as background removal. It has a free plan, and paid plans charge for bandwidth, storage and video processing beyond what each plan includes.

Developers look for an alternative when usage charges grow with traffic, or when they only need images resized and converted on the fly. Self-hosted Thumbor does that on your own server with no usage fees, from originals you already store, and adds smart cropping with face detection. It has no media library, video or CDN, so it replaces the transformation part of ImageKit rather than all of it.
