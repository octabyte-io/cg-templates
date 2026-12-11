---
apps:
  thumbor:
    fit: "Works the same way as imgix: it reads your originals from the website or storage you already use and resizes, crops, filters and converts them from parameters in the image address, with smart cropping that keeps faces in frame and signed addresses. It has no usage bill. imgix adds a global CDN and a larger set of image parameters, so with Thumbor you add your own CDN for heavy traffic."
    import: no
moving: |
  There is nothing to import, and your originals stay where imgix reads them: point Thumbor at the same website or storage. Copy the security key Cloudgate created from the stack's variables, add a Thumbor library for your site's language, such as Python, Node.js, Ruby or PHP, and use it to build signed addresses with the sizes, crops and formats your imgix addresses asked for. Thumbor's address format differs from imgix's parameters, so rewrite your site's image addresses page by page and keep imgix running until every page has moved. Put a CDN in front of Thumbor if you serve a lot of traffic.
faq:
  - q: "Can Thumbor use the same image storage as imgix?"
    a: "Yes. Thumbor fetches originals over the web from any website or storage address, so the place imgix reads from works for Thumbor too."
  - q: "Are Thumbor's image addresses compatible with imgix?"
    a: "No. Thumbor puts sizes, crops and filters in the address path rather than imgix's query parameters, so each image address must be rewritten, usually by a helper in your site's code."
developer: "Yes, for the setup. Cloudgate installs Thumbor and creates its security key, but someone has to change your website's code so its image addresses point at Thumbor and are signed with that key."
---

imgix is a hosted image service: it connects to the storage or website that holds your originals and resizes, crops, optimizes and converts them in real time from parameters in the image address, then delivers them through its global CDN. Its plans are billed in monthly credits for transformations, cached storage and delivery.

Developers look for an alternative when the bill grows with traffic, or when they would rather run image processing next to the rest of their stack. Self-hosted Thumbor follows the same model, reading your existing originals and transforming them by address, with no usage bill and smart cropping with face detection. It has no CDN of its own, so busy sites put one in front of it.
