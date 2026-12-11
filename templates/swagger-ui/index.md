---
tagline: Self-hosted Swagger UI turns your OpenAPI file into live API docs.
category: developer-tools
alternativeTo: [swaggerhub, readme, redocly]
ease: easy
easeNote: At setup you give the address of your OpenAPI file, or keep the Petstore demo, and the docs are ready with no login to create.
license: Apache-2.0
goodFor: Teams publishing interactive reference docs for their own HTTP API
features:
  - title: Turn your API file into readable docs
    text: Every endpoint from your OpenAPI or Swagger file, grouped by topic, with its parameters, request bodies, responses and examples.
  - title: Try each call in the browser
    text: Fill in the fields, press Execute and see the real response, its status code and a ready-made curl command.
  - title: Sign in to protected APIs
    text: The Authorize button accepts an API key, a bearer token, a username and password or an OAuth 2.0 sign-in, as your API file describes.
  - title: Browse your data models
    text: A Schemas section shows every data model with its fields, types and examples, opened and closed with one click.
  - title: Find and share the right call
    text: Filter the page by topic and copy a link that opens straight to one endpoint.
  - title: Pick the server to test against
    text: Switch between the servers your API file lists, such as production and staging.
  - title: Docs that stay current
    text: The page is built from your API file each time it opens, so updating the file updates the docs.
switching:
  gain:
    - Interactive API docs on your own web address, with no per-user plan
    - Free and open source under the Apache 2.0 licence
    - Your API file stays where you choose and nothing is stored on the docs server
    - Uses the same OpenAPI file you already export from SwaggerHub or ReadMe
  different:
    - It shows API docs but has no editor, versions, comments or team workspaces like SwaggerHub
    - One API reference page, not a developer portal with guides, a changelog, search and analytics like ReadMe
    - No logins or access control, so private docs need a protected address
    - Try it out runs from the visitor's browser, so your API must allow requests from the docs address (CORS)
faq:
  - q: Is Swagger UI free?
    a: "Yes, Swagger UI is free and open source under the Apache 2.0 licence, for personal and commercial use, and every feature is in the free project. Self-hosted, you pay only for your server."
  - q: Is Swagger UI a good alternative to SwaggerHub?
    a: "Yes, for publishing interactive API docs. Self-hosted Swagger UI shows the same OpenAPI file as SwaggerHub's docs, with Try it out and sign-in, on your own address and with no per-user plan. It does not replace SwaggerHub's editor, versioning, team workspaces, mocking or access control; export your API file from SwaggerHub and point Swagger UI at it."
  - q: Is Swagger UI a good alternative to ReadMe?
    a: "Partly. Swagger UI gives you the interactive API reference from the same OpenAPI file you uploaded to ReadMe, but it has no written guides, changelog, search or usage analytics. It suits teams that only need the API reference on their own address."
  - q: How do I sign in to self-hosted Swagger UI?
    a: "No sign-in is needed: self-hosted Swagger UI has no accounts, no admin and no password, and the docs open straight away. Anyone who has the address can read them, so if your API docs are private, keep the address private or put a sign-in in front of it."
  - q: How do I show my own API instead of the Petstore demo?
    a: "Change the OpenAPI document address to your own file's address, for example https://api.example.com/openapi.json. Cloudgate asks for it at setup, and you can change it later on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). The visitor's browser loads the file and sends the Try it out requests, so both the file and your API must be reachable from that browser and allow requests from your docs address (CORS)."
  - q: What is the difference between Swagger UI and Swagger Editor?
    a: "Swagger UI shows an OpenAPI file as interactive docs; Swagger Editor is a separate project for writing and checking the file. Swagger UI reads OpenAPI 2.0 (Swagger), 3.0 and 3.1 files in JSON or YAML, but you edit them elsewhere."
  - q: What server size do I need for Swagger UI, and what do I back up?
    a: "The smallest server is enough, because Swagger UI is a small web page with no database. It keeps no data on the server, so there is nothing to back up there; back up your OpenAPI file wherever you keep it."
screenshots:
  - src: screenshots/api-docs-overview.webp
    alt: "Swagger UI showing the Harbour Bakery Orders API, version 2.3.0 with an OAS 3.1 badge, a Servers drop-down set to Production, an Authorize button, and products and orders sections listing colour-coded GET, POST, PATCH and DELETE endpoints such as /products and /orders/{orderId}"
    caption: "The docs page: every endpoint of your API, grouped by topic."
  - src: screenshots/try-it-out.webp
    alt: "The POST /orders Place an order call opened in Try it out mode, with an editable JSON body for a customer's order of two items with delivery, a content-type drop-down, a blue Execute button and the documented 201 Order placed response"
    caption: "Try it out: edit a request, run it against the API and read the response."
  - src: screenshots/schemas.webp
    alt: "The Schemas section with the Product model opened, listing id, name, category with the values bread, pastry and cake, price, and inStock with examples, above the collapsed NewOrder and Order models"
    caption: "Data models with their fields, types and examples."
  - src: screenshots/authorize.webp
    alt: "The Available authorizations dialog over the docs, asking for a bearer token for the API's bearerAuth scheme, with Authorize and Close buttons"
    caption: "Authorize once, and every Try it out request carries your token."
---

Self-hosted Swagger UI is free, open-source software that turns an OpenAPI (Swagger) file into interactive API documentation on your own web address, as an alternative to hosted docs from SwaggerHub, ReadMe or Redocly. It lists every endpoint of your API with its parameters, responses and data models, and a Try it out button sends a real request from the browser and shows the answer.

The docs are rebuilt from your API file each time they open. A small agency that built an ordering API for a bakery, for example, could give the bakery's app developer one link where they can read each order and delivery call, sign in with a test token and place a sample order.

Swagger UI reads OpenAPI 2.0, 3.0 and 3.1 files in JSON or YAML, works in any browser, and has no phone apps. It shows docs but does not edit the file. There are no logins, so anyone with the address can read the docs. Swagger is a trademark of SmartBear; this template installs the open-source project, and SmartBear does not endorse it.

Cloudgate installs Swagger UI on a server Cloudgate provides or one you connect and gives it a secure web address. Enter your API file's address at setup, or start with the Petstore demo.
