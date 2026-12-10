---
app: swagger-ui
vs: swaggerhub
vsUrl: https://swagger.io/product/
title: "Swagger UI vs SwaggerHub: price, docs, hosting"
description: "Swagger UI vs SwaggerHub: Swagger UI is free, open-source API docs on your own server; SwaggerHub is SmartBear's paid platform to design APIs as a team."
lede: "Swagger UI or SwaggerHub comes down to scope: Swagger UI is a free, open-source page that turns your OpenAPI file into interactive docs on your own server, while SwaggerHub, now sold by SmartBear as Swagger, is a paid platform to design, review, govern and publish APIs as a team. Swagger UI suits teams that only need to publish API reference docs. SwaggerHub suits teams that edit API definitions together and need versions, access control and portals."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with every feature in the open-source project; you pay only for the server"
    vs: "Individual, Team, Enterprise and Enterprise Plus plans after a free trial; prices are not shown on the pricing page"
  - label: Hosting
    app: "On your own server, as a small web page with no database"
    vs: "SmartBear's cloud; Enterprise can also run self-managed on Kubernetes"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary; built on SmartBear's open-source Swagger tools"
  - label: What it does
    app: "Shows one or more OpenAPI files as interactive docs with Try it out"
    vs: "Design, governance, versioning, mocking, testing and hosted API portals"
  - label: Editing API definitions
    app: "None; edit the file in Swagger Editor or a code editor"
    vs: "Code editor and a visual Form Editor, with style guides, linting and AI help"
  - label: Team work
    app: "None: no accounts, comments or versions"
    vs: "Roles and permissions, inline comments and version comparison"
  - label: Who can read the docs
    app: "Anyone with the address; put a sign-in in front for private docs"
    vs: "Public or private portals, sign-in through your identity provider, access requests"
  - label: API formats
    app: "OpenAPI 2.0 (Swagger), 3.0 and 3.1, in JSON or YAML"
    vs: "OpenAPI, AsyncAPI, GraphQL, gRPC, MCP and A2A"
chooseApp:
  - "You only need to publish interactive reference docs for an API you already describe in an OpenAPI file."
  - "You want no per-user plan: Swagger UI is free and open source under the Apache 2.0 licence."
  - "You want the docs on your own server and address, with the API file kept where you choose."
  - "Your team already edits the OpenAPI file in a code editor or keeps it next to the code in Git."
chooseVs:
  - "Several people design APIs together and need roles, inline comments, versions and change history."
  - "You want style guides and governance rules checked automatically, plus mocking, linting and contract testing."
  - "Your docs must be private, with sign-in through your identity provider and access requests per API product."
  - "You want a managed, branded developer portal with your own domain and pages, not a single reference page."
  - "You document more than OpenAPI, such as AsyncAPI, GraphQL or gRPC APIs, or want SmartBear's support and a single contract."
moving: "Swagger UI reads the same OpenAPI files that SwaggerHub stores, so nothing needs converting. In SwaggerHub's editor, pick the version you want and choose Export, then Download API, as YAML or JSON. If the definition links to SwaggerHub domains, download the resolved version so the shared parts are included in the file. Put the file where your readers' browsers can load it, such as your API's own openapi.json address or a file in your repository, and give that address to Cloudgate when it sets up Swagger UI. Try it out sends requests from the reader's browser, so your API must allow requests from the docs address (CORS). Comments, version history, style guides, mock servers, portal pages and access rules stay in SwaggerHub and do not carry over."
faq:
  - q: Is Swagger UI better than SwaggerHub?
    a: "Swagger UI is better than SwaggerHub for teams that only need to publish interactive API docs from an OpenAPI file for free on their own server. SwaggerHub is better for teams that design APIs together and need an editor, versions, governance rules, mocking and private, access-controlled portals."
  - q: Is Swagger UI free?
    a: "Yes. Swagger UI is free and open source under the Apache 2.0 licence, and every feature is in the free project, while SwaggerHub is a paid SmartBear product after a free trial. To run Swagger UI you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: What is the difference between Swagger UI and SwaggerHub?
    a: "Swagger UI is SmartBear's open-source tool that shows an OpenAPI file as interactive docs, and you host it yourself. SwaggerHub, now sold as Swagger, is SmartBear's commercial platform that adds an editor, team workspaces, versions, governance, testing and hosted portals around the same OpenAPI files."
  - q: Can I move my APIs from SwaggerHub to Swagger UI?
    a: "Yes. Export each API from SwaggerHub as a YAML or JSON OpenAPI file and point Swagger UI at the file's address; the endpoints, parameters, schemas and examples show up the same way. SwaggerHub comments, version history, style rules and portal pages do not move to Swagger UI."
  - q: How much does SwaggerHub cost compared with Swagger UI?
    a: "As of December 2026, SmartBear's Swagger pricing page lists Individual, Team, Enterprise and Enterprise Plus plans and a free trial with no credit card, but shows no prices; it says pricing depends on the plan, the number of users and add-ons. Swagger UI has no licence fee; you pay only for the server."
  - q: Can I keep API docs private with Swagger UI like in SwaggerHub?
    a: "Not with Swagger UI alone. Swagger UI has no accounts or access control, so anyone with the address can read the docs; keep the address private or put a sign-in in front of it. SwaggerHub's portals can be private, with sign-in through your own identity provider."
sources:
  - title: Swagger pricing
    url: https://swagger.io/product/pricing/
  - title: Swagger Studio
    url: https://swagger.io/product/studio/
  - title: Swagger Portal
    url: https://swagger.io/product/portal/
  - title: Swagger for Enterprise
    url: https://swagger.io/product/enterprise/
  - title: Download API definitions from SwaggerHub
    url: https://support.smartbear.com/swaggerhub/docs/en/manage-apis/download-api-definitions.html
  - title: Swagger UI
    url: https://swagger.io/tools/swagger-ui/
  - title: Swagger UI repository and README
    url: https://github.com/swagger-api/swagger-ui
  - title: Swagger UI known limitations
    url: https://github.com/swagger-api/swagger-ui/blob/master/docs/usage/limitations.md
---

### Swagger UI and SwaggerHub pricing

As of December 2026, SmartBear's Swagger pricing page lists four plans: **Individual**, **Team**, **Enterprise** and **Enterprise Plus**. You start with a free trial that needs no credit card. The page shows no prices: it says the final price depends on the plan type, the number of users and any add-ons. AI features are in every plan, with monthly AI credits that grow with the plan (ten per user on Team and Enterprise, 30 per user on Enterprise Plus).

Swagger UI has no paid edition. Every feature is in the free, open-source project under the Apache 2.0 licence, so your only cost is the server. Because it is a small web page with no database, the smallest server is enough.

### One tool shows docs, the other runs the API lifecycle

The two come from the same company and read the same OpenAPI files, but they do different jobs.

Swagger UI takes one OpenAPI file and turns it into a docs page. Every endpoint is grouped by tag, with its parameters, request bodies, responses, examples and data models. Readers can press Try it out to send a real request from the browser, sign in with an API key, bearer token or OAuth 2.0, and switch between the servers the file lists. The page is rebuilt from the file each time it opens, so updating the file updates the docs.

SwaggerHub, now sold as Swagger, is a set of hosted products around your API definitions. Swagger Studio is where you write them, Swagger Portal is where you publish them, and Contract Testing, Functional Testing and Catalog cover the rest.

### What SwaggerHub has that Swagger UI lacks

- **An editor.** Swagger Studio has a code editor and a visual Form Editor, with AI help to write and fix definitions. Swagger UI cannot edit the file; you use Swagger Editor or a code editor.
- **Team work.** Studio has roles and permissions, inline comments and version comparison. Swagger UI has no accounts, comments or versions.
- **Governance.** Studio checks definitions against your style guides and rules, with reusable templates and domains, mocking, linting and validation.
- **Private portals.** Swagger Portal publishes branded portals on your own domain, public or private, with sign-in through your identity provider and access requests per API product. Swagger UI is open to anyone who has its address.
- **More API types.** Swagger covers OpenAPI, AsyncAPI, GraphQL, gRPC, MCP and A2A. Swagger UI shows OpenAPI (and Swagger 2.0) files.
- **Integrations and support.** Studio connects to Git, CI/CD pipelines, API gateways and AI coding assistants, and Enterprise comes with a dedicated account team.

### Hosting: your server or SmartBear's cloud

Swagger UI runs on a server you choose and stores nothing there: it loads your OpenAPI file from the address you give it. Try it out sends requests from the reader's browser, so your API must allow requests from the docs address (CORS), and browsers block some headers, such as cookies.

SwaggerHub runs in SmartBear's cloud. SmartBear also offers Swagger Enterprise as a self-managed install on Kubernetes for organisations that need it on their own infrastructure, arranged by talking to SmartBear's team.
