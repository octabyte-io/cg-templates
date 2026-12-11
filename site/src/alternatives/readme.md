---
apps:
  swagger-ui:
    fit: "Covers the API reference part of a ReadMe hub: it turns the same OpenAPI file into interactive docs with every endpoint, parameter, response and data model, a Try it out button and sign-in for protected APIs, on your own address. It is one reference page, not a developer portal: there are no written guides, changelog, search or usage analytics like ReadMe's."
    import: partly
moving: |
  The OpenAPI file you uploaded to ReadMe works in Swagger UI as it is. Put the file where your readers' browsers can load it, such as your API's own /openapi.json address, and give that address to Cloudgate when it sets up Swagger UI; you can change it later on the stack's Variables tab. Allow requests from your docs address (CORS) on your API so Try it out works. Your Markdown guides, changelog and custom pages do not move to Swagger UI, so publish them with a separate docs or website tool and link to the API reference from there.
faq:
  - q: "Can Swagger UI host guides and a changelog like ReadMe?"
    a: "No. Swagger UI shows only the interactive API reference from your OpenAPI file. Written guides, a changelog and search need a separate docs tool."
  - q: "Will my ReadMe API reference look the same in Swagger UI?"
    a: "It shows the same endpoints, parameters and examples from your OpenAPI file, in Swagger UI's own layout. Content you added in ReadMe's editor rather than in the file does not carry over."
  - q: "Does Swagger UI show who uses my API, like ReadMe's metrics?"
    a: "No. Swagger UI has no accounts or analytics; it is a static page that reads your OpenAPI file."
---

ReadMe is a hosted developer hub for API companies: an interactive API reference built from your OpenAPI file, surrounded by written guides, a changelog, usage metrics and AI search, all on ReadMe's servers.

Teams look for a ReadMe alternative when they only need a good API reference and don't want a paid plan for a full portal, or when they want the docs on their own server. Self-hosted Swagger UI covers that reference: the same OpenAPI file becomes interactive docs where readers can try each call, free and open source under the Apache 2.0 licence. It is honest to say it covers one part of ReadMe; guides, a changelog, search and analytics need other tools.
