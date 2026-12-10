---
apps:
  swagger-ui:
    fit: "Turns your OpenAPI file into interactive API docs on your own address: every endpoint grouped by tag, with parameters, request bodies, responses and data models, a Try it out button that sends real requests, and sign-in for protected APIs. It reads OpenAPI 2.0 (Swagger), 3.0, 3.1 and 3.2 files. It only shows docs: there is no editor, versioning, comments, team workspace, mocking or access control like SwaggerHub's."
    import: yes
moving: |
  SwaggerHub and Swagger UI use the same OpenAPI files, so nothing needs converting. Export your API definition from SwaggerHub as YAML or JSON, put it somewhere your readers' browsers can load it, such as your API's own /openapi.json address or a file in your repository, and give that address to Cloudgate when it sets up Swagger UI; you can change it later on the stack's Variables tab. Because Try it out sends requests from the reader's browser, allow requests from your docs address (CORS) on your API. Keep editing the file in Swagger Editor or your code editor, since Swagger UI has no editor, and put a sign-in in front of the docs address if your API is private.
faq:
  - q: "Can I edit my API definition in Swagger UI?"
    a: "No. Swagger UI shows an OpenAPI file as interactive docs; to write and check the file, use the separate Swagger Editor project or your own code editor."
  - q: "Can I keep my SwaggerHub API docs private with Swagger UI?"
    a: "Not with Swagger UI alone. It has no logins or access control, so anyone with the address can read the docs; keep the address private or put a sign-in in front of it."
  - q: "Does Swagger UI come from the makers of SwaggerHub?"
    a: "Yes. Both come from SmartBear, and Swagger UI is its open-source tool that shows OpenAPI files as interactive docs. Self-hosting it gives you that docs page without SwaggerHub's design and team features."
---

SwaggerHub, from SmartBear and now sold under the Swagger name, is a commercial platform for designing and documenting APIs as a team: an OpenAPI editor with style checks, versions, comments and mock servers, and hosted interactive docs for your API.

Teams look for a SwaggerHub alternative when all they really need is to publish their API docs, and a per-user plan for a design platform is more than that job needs, or when they want the docs on their own address. Self-hosted Swagger UI turns the same OpenAPI file into interactive docs with Try it out, free and open source under the Apache 2.0 licence. It has no editor, versions, comments or access control, so teams that design APIs together in SwaggerHub keep editing the file in another tool.
