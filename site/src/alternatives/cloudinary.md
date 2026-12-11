---
apps:
  flyimg:
    fit: "Covers Cloudinary's image transformations: resize, crop, smart and face-aware crops, compression and automatic AVIF or WebP, driven by options in the image's address and cached after the first request. It fetches originals from their current address or an S3 bucket, so there is nothing to upload. It has no media library, upload widget, video transcoding or global CDN of its own, and its address options are similar to Cloudinary's but not the same."
    import: no
  thumbor:
    fit: "Does Cloudinary's on-the-fly image work by web address: resizing, cropping, smart cropping that keeps faces in frame, about 29 filters and conversion to WebP, AVIF and other formats, with signed addresses so nobody else can use your server. It reads originals from the website or storage you already use and has no per-transformation fee. It has no media library, upload widget, video processing or global CDN, which Cloudinary includes."
    import: no
developer: "Usually, yes. Cloudgate installs Flyimg or Thumbor and gives it a secure web address, but someone has to change your website or app so its image addresses point at the new server, written in its own address format. With Thumbor, each address is also signed with the key Cloudgate creates."
moving: |
  There is nothing to import: Flyimg does not keep a library of originals. It fetches each image from the address you give it, or from an S3 bucket, then resizes and caches it. If your originals are only in Cloudinary's media library, download them first and put them on your site or in S3-compatible storage.

  Then rewrite your image addresses to Flyimg's form, the Flyimg address followed by /upload/, the options and the original's address, for example w_300,q_80 for a 300-pixel-wide image at quality 80. Flyimg's demo page builds these addresses for you while you try options on a picture. Before you use the address on a public site, limit Flyimg to your own image domains or turn on signed addresses, because by default it transforms images from any address. For visitors far from your server, put your own CDN in front of Flyimg.

  Moving to Thumbor also needs no import: your originals don't need to move: Thumbor fetches them from the website or storage they already live on. Copy the security key Cloudgate created from the stack's variables, add a Thumbor library for your site's language, such as Python, Node.js, Ruby or PHP, and use it to build signed image addresses with the sizes and crops your Cloudinary addresses asked for. Change your site's image addresses page by page, and keep Cloudinary running until every page uses Thumbor. If you serve a lot of traffic, put a CDN in front of Thumbor's web address. Images you uploaded to Cloudinary rather than to your own storage need downloading first, and Cloudinary features Thumbor lacks, such as video and the media library, don't move across.
faq:
  - q: "Can Flyimg replace Cloudinary for my website's images?"
    a: "Yes, for transforming and delivering images: resizing, cropping, compressing and serving AVIF or WebP. It does not replace Cloudinary's media library, upload widget or video processing, so keep another tool for those if you use them."
  - q: "Do Cloudinary image URLs work with Flyimg?"
    a: "No, not as they are. Flyimg's options look like Cloudinary's, for example w_300 for the width, but the address format differs, so your image addresses need rewriting."
  - q: "Is Flyimg a CDN?"
    a: "No. Flyimg serves images from your own server and caches each size it makes. For fast delivery around the world, put a CDN of your choice in front of it."
  - q: "Can Thumbor replace Cloudinary's URL transformations?"
    a: "Yes, for images. Thumbor resizes, crops, smart-crops, filters and converts images from parameters in the address, though its address format differs from Cloudinary's, so your site's image addresses must be rewritten."
  - q: "Does Thumbor handle video like Cloudinary?"
    a: "No. Thumbor works on images only, with no video transcoding or streaming."
  - q: "Does Thumbor include a CDN like Cloudinary?"
    a: "No. Thumbor keeps finished images on disk for 30 days so repeat requests are quick, and for heavy traffic you put any CDN in front of it."
  - q: "Should I choose Flyimg or Thumbor to replace Cloudinary?"
    a: "Both resize, crop and convert images from options in the address on your own server. Flyimg's options look closer to Cloudinary's and it can read originals from an S3 bucket. Thumbor has about 29 filters, and this template only serves addresses signed with your key, while Flyimg transforms images from any address until you limit it."
---

Cloudinary is a hosted media platform: it stores your images and videos in a media library, transforms them on request through their address, and delivers them over its CDN. Its free plan includes 25 monthly credits, and paid plans start with Plus at $99 a month.

People look for an alternative when credits run out as a site grows, or when they only use Cloudinary to resize and compress images and pay for a whole media platform. Flyimg does that one job on your own server: it turns an image address with options into a resized, compressed AVIF, WebP or JPEG, and keeps the result in its cache, with no credits to count. You run the server and, if you need one, the CDN in front of it.

Thumbor is the other option here: an open-source image server that also turns an image address into a resized, cropped or filtered image, with smart cropping that keeps faces in frame. Its addresses are signed with your own key, so only your site can use the server.
