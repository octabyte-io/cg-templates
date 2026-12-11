---
apps:
  scalar:
    fit: "Reads the same OpenAPI file Redocly does and publishes it with search, code samples, light and dark themes and a window for sending test requests, which the Redoc renderer itself lacks. It has no Markdown portal pages, linting, workflows or reader logins."
    import: yes
  swagger-ui:
    fit: "Shows the same OpenAPI file as interactive docs, with every endpoint, parameter, response and data model and a Try it out button that sends real requests, which Redoc does not have. It reads OpenAPI 2.0 (Swagger), 3.0, 3.1 and 3.2 files. Like Scalar, it has no Markdown portal pages, linting, workflows or reader logins."
    import: yes
moving: |
  Point Scalar at the OpenAPI file you already publish with Redocly, by its web address during setup or by putting it in the app's docs folder and restarting the app. Your API reference carries over as it is. Markdown pages from a Redocly portal do not, so keep them in a docs or wiki app. Keep checking the file with whatever linter you use today before you publish it, and allow cross-origin requests from the docs address in your API so readers' test requests work.

  Swagger UI takes the same file: give Cloudgate its web address when it sets up Swagger UI, and change it later on the stack's Variables tab. Its Try it out requests also come from the reader's browser, so the same cross-origin setting applies, and portal pages stay in a separate docs app.
faq:
  - q: "What is the difference between Scalar and Redoc?"
    a: "Both are free, open-source tools that turn an OpenAPI file into reference docs. Scalar adds a built-in window for sending test requests from the docs page; Redoc renders the reference without one."
  - q: "Can Scalar host Markdown guides like a Redocly portal?"
    a: "No. This template publishes API reference from OpenAPI, Swagger or AsyncAPI files only, so guides need a separate docs or wiki app."
  - q: "Should I choose Scalar or Swagger UI to replace Redocly?"
    a: "Both read your OpenAPI file and let readers send real requests from the docs. Scalar, under the MIT licence, adds search and code samples in several languages. Swagger UI, under the Apache 2.0 licence, is the long-standing Swagger project's reference page."
---

Redocly sells hosted API documentation built on Redoc, its open-source OpenAPI renderer: a developer portal with API reference, Markdown pages, linting and workflows, on paid plans.

Teams look for an alternative when they need a clean, interactive API reference rather than a full portal, or want readers to try requests straight from the docs. Scalar API Reference and Swagger UI both do that on your own server, from the same OpenAPI file.
