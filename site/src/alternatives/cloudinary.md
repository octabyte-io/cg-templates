---
apps:
  flyimg:
    fit: "Covers Cloudinary's image transformations: resize, crop, smart and face-aware crops, compression and automatic AVIF or WebP, driven by options in the image's address and cached after the first request. It fetches originals from their current address or an S3 bucket, so there is nothing to upload. It has no media library, upload widget, video transcoding or global CDN of its own, and its address options are similar to Cloudinary's but not the same."
    import: no
developer: "Usually, yes. Cloudgate installs Flyimg and gives it a secure web address, but someone has to change your website or app so its image addresses point at Flyimg, with Flyimg's options in place of Cloudinary's."
moving: |
  There is nothing to import: Flyimg does not keep a library of originals. It fetches each image from the address you give it, or from an S3 bucket, then resizes and caches it. If your originals are only in Cloudinary's media library, download them first and put them on your site or in S3-compatible storage.

  Then rewrite your image addresses to Flyimg's form, the Flyimg address followed by /upload/, the options and the original's address, for example w_300,q_80 for a 300-pixel-wide image at quality 80. Flyimg's demo page builds these addresses for you while you try options on a picture. Before you use the address on a public site, limit Flyimg to your own image domains or turn on signed addresses, because by default it transforms images from any address. For visitors far from your server, put your own CDN in front of Flyimg.
faq:
  - q: "Can Flyimg replace Cloudinary for my website's images?"
    a: "Yes, for transforming and delivering images: resizing, cropping, compressing and serving AVIF or WebP. It does not replace Cloudinary's media library, upload widget or video processing, so keep another tool for those if you use them."
  - q: "Do Cloudinary image URLs work with Flyimg?"
    a: "No, not as they are. Flyimg's options look like Cloudinary's, for example w_300 for the width, but the address format differs, so your image addresses need rewriting."
  - q: "Is Flyimg a CDN?"
    a: "No. Flyimg serves images from your own server and caches each size it makes. For fast delivery around the world, put a CDN of your choice in front of it."
---

Cloudinary is a hosted media platform: it stores your images and videos in a media library, transforms them on request through their address, and delivers them over its CDN. Its free plan includes 25 monthly credits, and paid plans start with Plus at $99 a month.

People look for an alternative when credits run out as a site grows, or when they only use Cloudinary to resize and compress images and pay for a whole media platform. Flyimg does that one job on your own server: it turns an image address with options into a resized, compressed AVIF, WebP or JPEG, and keeps the result in its cache, with no credits to count. You run the server and, if you need one, the CDN in front of it.
