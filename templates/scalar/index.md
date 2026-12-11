---
tagline: Self-hosted API docs from your OpenAPI file, with a try-it button.
category: developer-tools
alternativeTo: [readme, swaggerhub, redocly]
ease: easy
easeNote: You give the web address of your OpenAPI or Swagger file during setup, and the docs page is ready; there is no account to create.
license: MIT
goodFor: Teams with a web API who want public reference docs with a try-it button at their own address
features:
  - title: Turn your API file into docs
    text: Point it at an OpenAPI or Swagger file, in JSON or YAML, and every endpoint gets its own clear, searchable page; AsyncAPI files work too.
  - title: Let readers try each request
    text: A Test button on every endpoint opens a request window where readers add their API key, fill in the fields and send a real request.
  - title: Copy-ready code examples
    text: Each endpoint shows a ready-made request in curl, Node.js, Python, PHP, Ruby and more, with example responses beside it.
  - title: Find any endpoint fast
    text: A sidebar groups endpoints by topic, and search with Ctrl or Cmd and K jumps straight to the one you need.
  - title: Show several APIs on one page
    text: List more than one API file, or keep the files in the app's own docs folder, and readers switch between them.
  - title: Light, dark and your colours
    text: Readers switch between light and dark mode, and you can pick one of the built-in themes or a classic layout.
  - title: Let readers download the file
    text: A download link gives developers your OpenAPI document to load into their own tools.
switching:
  gain:
    - Your API reference at your own address, with no hosted docs plan or per-editor fee
    - The same OpenAPI file you use today works as it is
    - A test-request button and code examples on every endpoint
    - Open source under the MIT licence, free for commercial use
  different:
    - It shows the API reference only, with no written guides, changelog or online editor
    - The page is public to anyone with the address, with no reader sign-in or private docs
    - No usage analytics, API logs or AI chat, and no SDK generation
    - You keep the OpenAPI file up to date yourself, usually from your API's own code
faq:
  - q: Is Scalar API Reference free?
    a: "Yes, Scalar API Reference is free and open source under the MIT licence, for personal and commercial use, and you pay only for your server. Scalar also sells a separate hosted platform with written docs sites, SDK generation and an AI chat; this template installs only the free, self-hosted API reference page."
  - q: Is Scalar a good alternative to ReadMe or SwaggerHub?
    a: "Yes, if what you need is a clear, public API reference. Self-hosted Scalar turns the same OpenAPI file into interactive docs with code examples and a test button, at your own address. It does not have ReadMe's written guides, changelog and API logs, or SwaggerHub's editor, versioning and team review."
  - q: Can I use the OpenAPI file I already have?
    a: "Yes, Scalar reads OpenAPI and Swagger files in JSON or YAML, the same format you would export from SwaggerHub or give to ReadMe or Redocly. Your endpoints, examples and descriptions show up as they are; written guide pages from those tools do not move across."
  - q: How do I sign in to Scalar the first time?
    a: "There is no sign-in. Scalar API Reference has no accounts and no admin screen, so the docs page is open to anyone who has its address. To show a different API, change the document address on the stack's Variables tab in Cloudgate ([user guide](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file))."
  - q: Why does the Test button fail for my API?
    a: "Test requests go straight from the reader's browser to your API, so your API must allow requests from the docs page's address (CORS). The same applies to the API file itself: its address must be public and allow the docs page to load it."
  - q: What server size do I need for Scalar?
    a: "The smallest server is enough. Scalar API Reference is a single web page with no database, and it uses only a few megabytes of memory."
  - q: How do I back up self-hosted Scalar?
    a: "There is little to back up: the page keeps no data of its own. If you keep your API files in the app's docs folder (the scalar-docs volume), back up that volume, or keep the files in your code repository. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume to S3-compatible storage on a schedule."
screenshots:
  - src: screenshots/api-reference.webp
    alt: "Scalar API Reference showing the Crumb & Co. Orders API, a made-up bakery API: a sidebar with search and Products, Orders, Deliveries and Models groups, the API title with version 1.4.0 and OpenAPI 3.1.0 badges, a Download OpenAPI Document link, and panels for the server, an X-Api-Key authentication field and client library tabs for Shell, Ruby, Node.js, PHP and Python"
    caption: "The start of the reference: what the API does, its server, how to authenticate and code in your language."
  - src: screenshots/endpoint-code-example.webp
    alt: "The Place an order endpoint, POST /orders, with its request body fields deliveryDay, items and note and its 201 and 422 responses on the left, and a curl example and an example JSON response on the right, with a Test button next to the path"
    caption: "Each endpoint: its fields and responses, with a ready-made request and an example answer."
  - src: screenshots/test-request-client.webp
    alt: "The built-in test request window for POST /orders, with authentication, cookies, headers, query parameters and a JSON request body for a sourdough order, a Send button and an empty response panel"
    caption: "The Test button opens a request window to send a real request from the docs."
  - src: screenshots/dark-mode.webp
    alt: "Scalar API Reference in dark mode showing the Track a delivery endpoint, GET /deliveries/{orderId}, with its orderId path parameter, a curl example and an example JSON response with a delivery slot and status"
    caption: "Dark mode, which readers turn on with one switch."
---

Self-hosted Scalar API Reference is a free, open-source tool that publishes interactive API documentation from your OpenAPI or Swagger file at your own web address, an alternative to paying for hosted docs on ReadMe, SwaggerHub or Redocly. It turns the file into a clean page with every endpoint, example requests and responses, code in many languages and a Test button that sends a real request.

You keep writing your API as you do today; most API frameworks can produce the OpenAPI file for you. A bakery that sells wholesale to cafés through an ordering API, for example, could give its partner cafés one address where they read how to list today's breads, place an order and track the delivery van, and try each call with their own API key before writing any code.

This template is the API reference page only. It has no written guides, online editor, AI chat or reader sign-in, and the page is public to anyone with its address. Test requests come from the reader's browser, so your API has to allow them.

Cloudgate installs Scalar API Reference on a server Cloudgate provides or one you connect and gives it a secure web address. You enter the address of your API file during setup, and the docs are live.
