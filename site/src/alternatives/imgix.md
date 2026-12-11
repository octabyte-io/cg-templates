---
apps:
  flyimg:
    fit: "Works the way imgix does: you request an image with options in its address, and Flyimg resizes, crops and compresses it, serves AVIF or WebP to browsers that support them, and caches the result. Originals stay where they are, on your site or in an S3 bucket. The option names differ, for example w_300 instead of imgix's w=300, and it has no global CDN or usage dashboard of its own."
    import: no
developer: "Usually, yes. Cloudgate installs Flyimg and gives it a secure web address, but someone has to change your website or app so its image addresses use Flyimg's address and options instead of imgix's."
moving: |
  There is nothing to import: like imgix, Flyimg fetches originals from where they already are, by their web address or from an S3 bucket, so your images stay put.

  Rewrite your image addresses to Flyimg's form, the Flyimg address followed by /upload/, the options and the original's address, for example w_300,q_80 instead of ?w=300&q=80. Flyimg's demo page builds these addresses for you while you try options on a picture. Before you use the address on a public site, limit Flyimg to your own image domains or turn on signed addresses, because by default it transforms images from any address. For visitors far from your server, put your own CDN in front of Flyimg.
faq:
  - q: "Can Flyimg read images from my S3 bucket like imgix?"
    a: "Yes. Flyimg can read originals from an AWS S3 or S3-compatible bucket, and can store the images it makes there too, or on the server's disk."
  - q: "Do imgix URLs work with Flyimg?"
    a: "No, not as they are. Flyimg puts its options in the address path, such as w_300,q_80, while imgix uses query parameters such as ?w=300&q=80, so your image addresses need rewriting."
  - q: "Is Flyimg a CDN?"
    a: "No. Unlike imgix, Flyimg has no network of servers around the world: it serves images from your own server and keeps each size it makes in its cache. Put a CDN of your choice in front of it if your visitors are far from that server."
---

imgix is a hosted image service: you connect it to where your images are stored, then request each image with options in its address, and imgix resizes, compresses and delivers it over its CDN. It has no free plan, only a 30-day trial, and paid plans are metered in monthly credits, from Starter at $25 a month.

People look for an alternative when the credits grow with their traffic, or when they want images served from infrastructure they control. Flyimg works the same way, by address and options, on your own server, turning originals into resized, compressed AVIF, WebP or JPEG images and keeping each result in its cache. There are no credits; you run the server and, if you need one, the CDN in front of it.
