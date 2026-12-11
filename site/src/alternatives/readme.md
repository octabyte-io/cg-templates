---
apps:
  swagger-ui:
    fit: "Covers the API reference part of a ReadMe hub: it turns the same OpenAPI file into interactive docs with every endpoint, parameter, response and data model, a Try it out button and sign-in for protected APIs, on your own address. It is one reference page, not a developer portal: there are no written guides, changelog, search or usage analytics like ReadMe's."
    import: partly
  scalar:
    fit: "Turns the same OpenAPI file you give ReadMe into interactive reference docs: a page for every endpoint, search, request examples in curl, Node.js, Python and more, and a Test button that opens a request window and sends a real request. Like Swagger UI, it is one reference, with no written guides, changelog, API logs, editor or reader logins, and the page is public to anyone with its address."
    import: partly
moving: |
  The OpenAPI file you uploaded to ReadMe works in Swagger UI as it is. Put the file where your readers' browsers can load it, such as your API's own /openapi.json address, and give that address to Cloudgate when it sets up Swagger UI; you can change it later on the stack's Variables tab. Allow requests from your docs address (CORS) on your API so Try it out works. Your Markdown guides, changelog and custom pages do not move to Swagger UI, so publish them with a separate docs or website tool and link to the API reference from there.

  Scalar takes the same file: give its web address during setup, or put the file in the app's docs folder and restart the app. A linked file has to be public and allow cross-origin requests from your docs address, and so does your API, because Scalar's test requests are sent from the reader's browser. Guides and changelog posts stay in a separate docs or wiki app, as with Swagger UI.
faq:
  - q: "Can Swagger UI host guides and a changelog like ReadMe?"
    a: "No. Swagger UI shows only the interactive API reference from your OpenAPI file. Written guides, a changelog and search need a separate docs tool."
  - q: "Will my ReadMe API reference look the same in Swagger UI?"
    a: "It shows the same endpoints, parameters and examples from your OpenAPI file, in Swagger UI's own layout. Content you added in ReadMe's editor rather than in the file does not carry over."
  - q: "Does Swagger UI show who uses my API, like ReadMe's metrics?"
    a: "No. Swagger UI has no accounts or analytics; it is a static page that reads your OpenAPI file."
  - q: "Should I choose Swagger UI or Scalar to replace ReadMe's API reference?"
    a: "Both read the same OpenAPI file and let readers send real requests. Swagger UI is the long-standing reference page from the Swagger project, under the Apache 2.0 licence. Scalar, under the MIT licence, adds search, request examples in several languages and a separate request window, and can show several APIs on one page."
---

ReadMe is a hosted developer hub for API companies: an interactive API reference built from your OpenAPI file, surrounded by written guides, a changelog, usage metrics and AI search, all on ReadMe's servers.

Teams look for a ReadMe alternative when they only need a good API reference and don't want a paid plan for a full portal, or when they want the docs on their own server. Self-hosted Swagger UI covers that reference: the same OpenAPI file becomes interactive docs where readers can try each call, free and open source under the Apache 2.0 licence. Scalar API Reference, under the MIT licence, does the same job with search, code samples and a test-request window. Both cover one part of ReadMe; guides, a changelog, search and analytics need other tools.
