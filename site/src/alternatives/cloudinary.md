---
apps:
  thumbor:
    fit: "Does Cloudinary's on-the-fly image work by web address: resizing, cropping, smart cropping that keeps faces in frame, about 29 filters and conversion to WebP, AVIF and other formats, with signed addresses so nobody else can use your server. It reads originals from the website or storage you already use and has no per-transformation fee. It has no media library, upload widget, video processing or global CDN, which Cloudinary includes."
    import: no
moving: |
  There is nothing to import, and your originals don't need to move: Thumbor fetches them from the website or storage they already live on. Copy the security key Cloudgate created from the stack's variables, add a Thumbor library for your site's language, such as Python, Node.js, Ruby or PHP, and use it to build signed image addresses with the sizes and crops your Cloudinary addresses asked for. Change your site's image addresses page by page, and keep Cloudinary running until every page uses Thumbor. If you serve a lot of traffic, put a CDN in front of Thumbor's web address. Images you uploaded to Cloudinary rather than to your own storage need downloading first, and Cloudinary features Thumbor lacks, such as video and the media library, don't move across.
faq:
  - q: "Can Thumbor replace Cloudinary's URL transformations?"
    a: "Yes, for images. Thumbor resizes, crops, smart-crops, filters and converts images from parameters in the address, though its address format differs from Cloudinary's, so your site's image addresses must be rewritten."
  - q: "Does Thumbor handle video like Cloudinary?"
    a: "No. Thumbor works on images only, with no video transcoding or streaming."
  - q: "Does Thumbor include a CDN like Cloudinary?"
    a: "No. Thumbor keeps finished images on disk for 30 days so repeat requests are quick, and for heavy traffic you put any CDN in front of it."
developer: "Yes, for the setup. Cloudgate installs Thumbor and creates its security key, but someone has to change your website's code so its image addresses point at Thumbor and are signed with that key."
---

Cloudinary is a managed media platform: you upload images and video, or let it fetch them from your site, and it transforms, optimizes and delivers them through its CDN by URL, with a media library, an upload widget and AI features on top. Its plans are billed in monthly credits that cover transformations, storage and bandwidth, with a free plan to start.

Developers look for an alternative when credit use grows with traffic and image sizes, or when all they need is resizing and format conversion by URL. Self-hosted Thumbor does that part on your own server with no per-transformation fee, and adds smart cropping with face detection. It handles images only, with no media library, video or CDN, so it suits sites that keep their originals in their own storage.
