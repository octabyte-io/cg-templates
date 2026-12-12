---
tagline: Self-hosted Thumbor resizes and crops your images by web address.
category: developer-tools
alternativeTo: [cloudinary, imgix, imagekit]
ease: some-setup
easeNote: There is no web screen; your developer copies the security key Cloudgate creates and uses it to sign the image addresses your website requests.
license: MIT
goodFor: Developers and site owners who want image resizing, smart cropping and WebP by web address, with no per-image bill
features:
  - title: Resize and crop by web address
    text: Ask for a photo at 300 by 200 pixels in the address and Thumbor makes that size from your original on the spot.
  - title: Keep faces in the frame
    text: Smart cropping finds faces and the important parts of a picture, so a square thumbnail doesn't cut off someone's head.
  - title: Apply filters
    text: Chain about 29 filters such as blur, brightness, grayscale, rounded corners, a watermark or a lower quality to make files smaller.
  - title: Serve smaller formats
    text: Browsers that accept WebP get WebP automatically, and you can ask for JPEG, PNG, GIF, AVIF or HEIC instead.
  - title: Stop strangers using your server
    text: Every image address carries a signature made with your secret key, so nobody else can use your Thumbor to process their pictures.
  - title: Work from your existing images
    text: Thumbor fetches originals from any website or storage you already serve them from, and keeps finished images for 30 days so repeat requests are quick.
  - title: Build addresses from your code
    text: Libraries for Python, Node.js, Ruby, PHP, Go and other languages create signed Thumbor addresses for you.
switching:
  gain:
    - No credits or per-transformation fee, only the cost of your server
    - Your originals stay where they are; Thumbor reads them from your own site or storage
    - Open-source code under the MIT licence, with no paid edition
    - Smart cropping with face detection included
  different:
    - No media library, upload widget or dashboard; you use it only through image addresses
    - No video processing, which Cloudinary offers
    - No global CDN built in; put one in front of it for heavy traffic
    - Your image addresses change, so your site's code needs updating
faq:
  - q: Is Thumbor free?
    a: Yes, Thumbor is free and open source under the MIT licence, with no paid edition and no limit on images. You pay only for your server, and for a CDN if you choose to put one in front of it.
  - q: Is Thumbor a good alternative to Cloudinary or imgix?
    a: Yes, if what you use is on-the-fly resizing, cropping and format conversion by web address. Thumbor does that on your own server with no per-transformation fee, including smart cropping. It has no media library, upload widget, video processing or global CDN, which Cloudinary and imgix include.
  - q: How do I use self-hosted Thumbor the first time?
    a: "Thumbor has no sign-in or admin account, because it is an image service without a web screen. Copy the security key Cloudgate created from the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file), then use a Thumbor library for your language to sign each image address. A request such as your address, a signature, 300x200, smart and the original image's link returns the resized picture."
  - q: Why do unsigned Thumbor addresses not work?
    a: Cloudgate's template turns off Thumbor's unsigned "unsafe" addresses, which are on by default, so your server can't be used as an open image proxy by anyone who finds it. Every address must be signed with your security key; the Thumbor libraries do this for you.
  - q: Can I move from Cloudinary to Thumbor?
    a: There is no import tool, and none is needed for your originals. Point Thumbor at the website or storage your images already live on, then change your site's image addresses to signed Thumbor addresses with the same sizes and crops. Cloudinary features Thumbor lacks, such as video and its media library, don't move across.
  - q: Does Thumbor include a CDN?
    a: No, Thumbor has no CDN built in. It keeps originals and finished images on disk for 30 days, so repeat requests are served without reprocessing, and for heavy traffic you can put any CDN in front of its web address.
  - q: How do I back up self-hosted Thumbor?
    a: "Thumbor's one volume (thumbor-data) holds only its cache of originals and finished images, which it can rebuild, so the thing to keep is a copy of the SECURITY_KEY variable: a new key breaks every signed address on your site. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots: []
---

Self-hosted Thumbor is an open-source image server that crops, resizes, filters and converts pictures on demand from their web address, a free alternative to image services such as Cloudinary and imgix. You ask for a photo at the size you need, and Thumbor makes it from your original and sends it back, with smart cropping that keeps faces and the important part of the picture in frame.

It suits websites and online shops that show the same photo in many sizes. A small furniture shop, for example, could upload one large photo of each product and let Thumbor serve a square thumbnail for the catalogue, a wide banner for the home page and a WebP version for phones, without making each size by hand or paying per image.

There is no web interface: your website asks for images by address, and libraries for Python, Node.js, Ruby, PHP and other languages build those addresses. Thumbor reads originals from any website or storage you already use. It has no media library, video processing or built-in CDN. [Flyimg](/templates/flyimg/) is a similar image server that resizes, crops and converts pictures from their address.

Cloudgate installs Thumbor on a server Cloudgate provides or one you connect, gives it a secure web address and creates the secret key that signs every image address, with unsigned addresses turned off so strangers can't use your server.
