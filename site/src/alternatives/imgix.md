---
apps:
  flyimg:
    fit: "Works the way imgix does: you request an image with options in its address, and Flyimg resizes, crops and compresses it, serves AVIF or WebP to browsers that support them, and caches the result. Originals stay where they are, on your site or in an S3 bucket. The option names differ, for example w_300 instead of imgix's w=300, and it has no global CDN or usage dashboard of its own."
    import: no
  thumbor:
    fit: "Works the same way as imgix: it reads your originals from the website or storage you already use and resizes, crops, filters and converts them from parameters in the image address, with smart cropping that keeps faces in frame and signed addresses. It has no usage bill. imgix adds a global CDN and a larger set of image parameters, so with Thumbor you add your own CDN for heavy traffic."
    import: no
developer: "Usually, yes. Cloudgate installs Flyimg or Thumbor and gives it a secure web address, but someone has to change your website or app so its image addresses point at the new server, written in its own address format. With Thumbor, each address is also signed with the key Cloudgate creates."
moving: |
  There is nothing to import: like imgix, Flyimg fetches originals from where they already are, by their web address or from an S3 bucket, so your images stay put.

  Rewrite your image addresses to Flyimg's form, the Flyimg address followed by /upload/, the options and the original's address, for example w_300,q_80 instead of ?w=300&q=80. Flyimg's demo page builds these addresses for you while you try options on a picture. Before you use the address on a public site, limit Flyimg to your own image domains or turn on signed addresses, because by default it transforms images from any address. For visitors far from your server, put your own CDN in front of Flyimg.

  Moving to Thumbor also needs no import: your originals stay where imgix reads them: point Thumbor at the same website or storage. Copy the security key Cloudgate created from the stack's variables, add a Thumbor library for your site's language, such as Python, Node.js, Ruby or PHP, and use it to build signed addresses with the sizes, crops and formats your imgix addresses asked for. Thumbor's address format differs from imgix's parameters, so rewrite your site's image addresses page by page and keep imgix running until every page has moved. Put a CDN in front of Thumbor if you serve a lot of traffic.
faq:
  - q: "Can Flyimg read images from my S3 bucket like imgix?"
    a: "Yes. Flyimg can read originals from an AWS S3 or S3-compatible bucket, and can store the images it makes there too, or on the server's disk."
  - q: "Do imgix URLs work with Flyimg?"
    a: "No, not as they are. Flyimg puts its options in the address path, such as w_300,q_80, while imgix uses query parameters such as ?w=300&q=80, so your image addresses need rewriting."
  - q: "Is Flyimg a CDN?"
    a: "No. Unlike imgix, Flyimg has no network of servers around the world: it serves images from your own server and keeps each size it makes in its cache. Put a CDN of your choice in front of it if your visitors are far from that server."
  - q: "Can Thumbor use the same image storage as imgix?"
    a: "Yes. Thumbor fetches originals over the web from any website or storage address, so the place imgix reads from works for Thumbor too."
  - q: "Are Thumbor's image addresses compatible with imgix?"
    a: "No. Thumbor puts sizes, crops and filters in the address path rather than imgix's query parameters, so each image address must be rewritten, usually by a helper in your site's code."
  - q: "Should I choose Flyimg or Thumbor to replace imgix?"
    a: "Both resize, crop and convert images from options in the address on your own server. Flyimg's options look closer to imgix's and it can read originals from an S3 bucket. Thumbor has about 29 filters, and this template only serves addresses signed with your key, while Flyimg transforms images from any address until you limit it."
---

imgix is a hosted image service: you connect it to where your images are stored, then request each image with options in its address, and imgix resizes, compresses and delivers it over its CDN. It has no free plan, only a 30-day trial, and paid plans are metered in monthly credits, from Starter at $25 a month.

People look for an alternative when the credits grow with their traffic, or when they want images served from infrastructure they control. Flyimg works the same way, by address and options, on your own server, turning originals into resized, compressed AVIF, WebP or JPEG images and keeping each result in its cache. There are no credits; you run the server and, if you need one, the CDN in front of it.

Thumbor is the other option here: an open-source image server that also turns an image address into a resized, cropped or filtered image, with smart cropping that keeps faces in frame. Its addresses are signed with your own key, so only your site can use the server.
