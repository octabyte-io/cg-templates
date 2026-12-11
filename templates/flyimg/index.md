---
tagline: Resize and compress your website's images by URL, self-hosted.
category: developer-tools
alternativeTo: [cloudinary, imgix]
ease: some-setup
easeNote: Nothing to sign in to; you point your site's image addresses at Flyimg, and lock it down to your own domains if the address is public.
license: AGPL-3.0-only
goodFor: Website owners who want small AVIF and WebP images from their own server, with no per-credit fee
features:
  - title: Resize and crop from the address
    text: Add options such as width, height, crop and quality to an image's address and get the new size back.
  - title: Smaller files, automatically
    text: Browsers that support AVIF or WebP get those smaller formats, and JPEGs are compressed with MozJPEG.
  - title: Made once, served from cache
    text: Each size is created the first time someone asks for it and served from the saved copy after that.
  - title: Smart and face-aware crops
    text: Crop to the interesting part of a photo or around faces, or blur faces, sharpen and add text.
  - title: Thumbnails from PDFs and videos
    text: Turn a page of a PDF or a frame of a video into an image for previews.
  - title: A playground to build image addresses
    text: The built-in demo page lets you try options on any picture and copy the address it makes.
  - title: Keep images in S3 if you want
    text: Store the finished images on the server's disk or in an S3-compatible bucket, and read originals from S3.
switching:
  gain:
    - No credits or bandwidth plans; you pay only for your server
    - Your original images stay where they are, on your site or in S3
    - The same AVIF and WebP savings for visitors on any browser that supports them
    - Free and open source under the AGPL-3.0 licence
  different:
    - It resizes and caches images only; there is no media library, upload widget or video processing
    - There is no worldwide network of servers; put your own CDN in front of it for global speed
    - The image-address options differ from Cloudinary's and imgix's, so existing image links need rewriting
    - Out of the box it will resize images from any website, so you need to restrict it in its settings file
faq:
  - q: Is Flyimg free?
    a: Yes, Flyimg is free and open source under the AGPL-3.0 licence, with no per-image or bandwidth fees when you host it yourself. Its makers also sell a hosted version at flyimg.io, but the self-hosted app is the same open-source software.
  - q: Is Flyimg a good alternative to Cloudinary?
    a: Yes, if what you use Cloudinary for is resizing, cropping and compressing images for your website. Flyimg does that from the image's address and caches the result on your server, but it has no media library, upload widget, video processing or global CDN of its own.
  - q: How do I sign in to Flyimg?
    a: You don't, because Flyimg has no accounts, admin area or dashboard. Its address shows a demo page with a playground, and your website requests images from addresses such as /upload/w_300,q_90/ followed by the original image's address.
  - q: Can anyone use my Flyimg server to resize images?
    a: Yes, by default anyone who knows the address can ask it to fetch and resize images from any website. Flyimg can limit sources to your own domains, require signed image addresses and rate-limit visitors, but those options live in its settings file and are not settings of this template, so changing them means editing that file on the server.
  - q: Can I keep my Cloudinary or imgix image links?
    a: No, Flyimg's image-address options look similar to Cloudinary's but are not the same, so your image links need rewriting. Your original pictures don't have to move, because Flyimg fetches them from their current address or from an S3 bucket.
  - q: What server size do I need for Flyimg?
    a: A small server is enough to start, because Flyimg is a single app with no database and uses little memory when idle. Resizing many large images at once needs more CPU and memory, and the saved images take disk space as the cache grows.
  - q: How do I back up self-hosted Flyimg?
    a: "Flyimg keeps only one volume (flyimg-uploads), the cache of images it has already made, which it can make again from your originals. If you want to keep it anyway, a whole-stack backup on the stack's Volume backups tab in Cloudgate ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/demo-before-after.webp
    alt: "The Flyimg Try it now playground with a photo of a harbour with boats and an old town shown twice: the 57.28 KiB JPEG original on the left and the 25.33 KiB WebP that Flyimg made on the right"
    caption: "The same photo before and after: Flyimg turned a 57 KiB JPEG into a 25 KiB WebP."
  - src: screenshots/url-options-builder.webp
    alt: "The Flyimg URL builder showing a generated image address, the source image field, and rows for quality 80, width 900, height 560, crop and WebP output, each with an explanation, above a Generate image button"
    caption: "The URL builder: pick options and Flyimg writes the image address for you."
  - src: screenshots/welcome-page.webp
    alt: "The Flyimg welcome page with its logo, an example image address and notes on caching, AVIF, JPEG XL, WebP and MozJPEG output and the transformations available"
    caption: "The page your Flyimg address opens on, with an example and a summary of what it can do."
---

Flyimg is a free, self-hosted image server that resizes, crops and compresses your website's pictures on the fly, a do-it-yourself replacement for paid image services like Cloudinary, imgix and ImageKit. You add options such as a width and a quality to an image's address, and Flyimg fetches the original, makes the new version, saves it and serves it. Browsers that support AVIF or WebP get those smaller formats automatically.

An online shop, for example, can keep one large photo of each product and ask Flyimg for a 300-pixel thumbnail on the category page and a 1,200-pixel version on the product page, without exporting each size by hand. Each size is made once and served from the saved copy after that, so there are no credits or bandwidth plans to watch.

Flyimg is not a media library: there are no accounts, uploads screen or video tools, and its address shows a demo page with a playground for building image links. It works with images already on your website or in an S3 bucket.

Cloudgate installs Flyimg on a server Cloudgate provides or one you connect and gives it a secure web address. Out of the box it will resize images from any website, so if the address is public, limit it to your own domains in its settings file.
