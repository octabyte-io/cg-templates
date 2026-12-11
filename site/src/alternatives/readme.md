---
apps:
  scalar:
    fit: "Turns the same OpenAPI file you give ReadMe into interactive reference docs: a page for every endpoint, search, request examples in curl, Node.js, Python and more, and a Test button that sends a real request. It has no written guides, changelog, API logs, editor or reader logins, and the page is public to anyone with its address."
    import: partly
moving: |
  Take the OpenAPI file you upload to ReadMe, or the one your API framework generates, and give its web address during setup; or put the file in the app's docs folder and restart the app. A linked file has to be public and allow cross-origin requests from your docs address. Your API reference then appears as it did on ReadMe. Guides, changelog posts and other ReadMe pages do not move, so keep them in a docs or wiki app and link to them from your API's description. Test requests are sent from the reader's browser, so your API must also allow cross-origin requests from the docs address.
faq:
  - q: "Can Scalar replace ReadMe's guides and changelog?"
    a: "No. Scalar shows only API reference docs built from OpenAPI, Swagger or AsyncAPI files. Keep guides and a changelog in a separate docs or wiki app."
  - q: "Can readers try my API from the Scalar docs?"
    a: "Yes. Each endpoint has a Test button that opens a request window where readers add their API key, fill in the fields and send a real request. Your API must allow cross-origin requests from the docs address for this to work."
  - q: "Can I keep my API docs private with Scalar?"
    a: "Not in this template. The docs page is public to anyone with its address, with no reader logins."
---

ReadMe is a hosted platform for developer hubs: API reference built from an OpenAPI file, written guides, a changelog, API logs and AI add-ons, sold on paid plans.

Teams look for an alternative when what they mainly need is the API reference and they don't want a subscription for it, or when they want the docs at their own address on their own server. Self-hosted Scalar API Reference publishes that reference from the same OpenAPI file, with no account or plan.
