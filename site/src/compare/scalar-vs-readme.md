---
app: scalar
vs: readme
vsUrl: https://readme.com
title: "Scalar vs ReadMe: API docs, price and hosting"
description: "Scalar vs ReadMe: Scalar is a free, open-source API reference on your own server; ReadMe is a hosted developer hub. Compare price, features and moving."
lede: "Scalar or ReadMe comes down to scope: self-hosted Scalar API Reference is a free, open-source page that turns your OpenAPI file into interactive API docs, while ReadMe is a hosted developer hub that adds guides, a changelog, API logs and AI tools. Scalar suits teams that need a clean public API reference at their own address. ReadMe suits teams that want a full docs site, private docs and usage data, managed for them."
checked: 2026-12
glance:
  - label: Price
    app: "Free; you pay only for the server"
    vs: "Starter free (1 project, 1 version, 1 admin); Pro $250 a month billed yearly; Enterprise by quote"
  - label: Hosting
    app: "On your own server, at your own address"
    vs: "ReadMe's cloud, with a custom domain on every plan"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary service"
  - label: API reference
    app: "From OpenAPI 3.x, Swagger 2.0 or AsyncAPI files, in JSON or YAML"
    vs: "From OpenAPI 3.0 and 3.1, Swagger 2.0 or Postman collections, in JSON or YAML"
  - label: Try requests from the docs
    app: "A Test button on every endpoint sends a real request from the reader's browser"
    vs: "The API Explorer sends authenticated requests from the docs"
  - label: Guides and changelog
    app: "None; the page shows the API reference only"
    vs: "Markdown guides, recipes and a changelog"
  - label: Usage data and AI
    app: "No analytics, API logs or AI chat"
    vs: "Docs metrics, request history, an MCP server and Ask AI"
  - label: Private docs and sign-in
    app: "None; the page is public to anyone with its address"
    vs: "Private docs on Pro; roles, access control and SSO on Enterprise"
chooseApp:
  - "You need a public API reference and don't want a docs subscription for it."
  - "You want the docs on your own server, at your own address."
  - "You want a Test button and code examples on every endpoint with no account to set up."
  - "You want an open-source licence (MIT) you can read, change and use commercially."
  - "Your API ships several OpenAPI files and you want them on one page with a switcher."
chooseVs:
  - "You want written guides, recipes and a changelog next to the API reference, in one site."
  - "You need private docs, reader roles or single sign-on, which ReadMe offers on its paid plans."
  - "You want docs metrics and a log of the requests developers make to your API."
  - "You want AI features such as Ask AI, an AI writer and an MCP server built from your API file."
  - "You want a managed service with several editors and branching and reviews, instead of running a server yourself."
moving: "Your API reference moves as it is. Take the OpenAPI or Swagger file you upload to ReadMe, or the one your API framework generates, and give its web address during Scalar's setup, or put the file in the app's docs folder and restart the app. A linked file has to be public and allow cross-origin requests from your docs address, and so does your API, because Scalar's test requests come from the reader's browser. ReadMe guides, recipes, changelog posts, custom pages and metrics do not carry over; keep them in a docs or wiki app and link to them from your API's description. Postman collections work in ReadMe but not in Scalar, so convert them to OpenAPI first."
faq:
  - q: Is Scalar better than ReadMe?
    a: "Self-hosted Scalar API Reference is better than ReadMe when all you need is a free, public API reference from your OpenAPI file at your own address. ReadMe is better when you want a full hosted developer hub with guides, a changelog, private docs, metrics and AI tools."
  - q: Is Scalar free?
    a: "Yes. Scalar API Reference is free and open source under the MIT licence, for personal and commercial use, while ReadMe charges $250 a month (billed yearly) for its Pro plan. To run Scalar you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does ReadMe cost compared with Scalar?
    a: "As of December 2026, ReadMe's Starter plan is free with one project, one published version and one admin, Pro is $250 a month billed yearly with five admins, and Enterprise is priced by quote. Self-hosted Scalar API Reference has no licence fee; you pay only for the server."
  - q: Can I move my ReadMe API docs to Scalar?
    a: "Yes, for the API reference. Scalar reads the same OpenAPI or Swagger file you give ReadMe, so your endpoints, examples and descriptions appear as they are. ReadMe guides, recipes, changelog posts and metrics do not move to Scalar."
  - q: Does Scalar have a Try It button like ReadMe?
    a: "Yes. Scalar API Reference has a Test button on every endpoint that sends a real request, much like ReadMe's API Explorer. Scalar sends the request from the reader's browser, so your API must allow cross-origin requests from the docs address."
  - q: Can I keep my API docs private with Scalar?
    a: "Not with this Scalar API Reference template: the page is public to anyone with its address and has no reader sign-in. ReadMe offers private docs on its Pro plan and access control on Enterprise."
sources:
  - title: ReadMe pricing
    url: https://readme.com/pricing
  - title: ReadMe OpenAPI support
    url: https://docs.readme.com/main/docs/openapi
  - title: rdme, ReadMe's command-line tool
    url: https://github.com/readmeio/rdme
  - title: Scalar on GitHub
    url: https://github.com/scalar/scalar
  - title: Scalar API Reference with Docker
    url: https://scalar.com/products/api-references/integrations/docker
---

### Scalar and ReadMe pricing

As of December 2026, ReadMe has three plans, priced in US dollars:

- **Starter**: free, with one project, one published version, one admin, a custom domain and seven days of docs metrics.
- **Pro**: $250 a month, billed yearly, with one project, unlimited versions, five admins ($20 for each extra admin), private docs, branching and reviews, and a year of Ask AI and MCP history.
- **Enterprise**: priced by ReadMe's sales team, billed yearly, with unlimited seats, several combined projects, user roles, audit logs and single sign-on.

Request history is kept for 24 hours on every plan; longer history is a $100 a month add-on.

Self-hosted Scalar API Reference has no licence fee, no plan and no seat count. Your only cost is the server, and the smallest one is enough: the page has no database and uses a few megabytes of memory. Scalar also sells its own hosted platform, which this template does not include.

### Hosting: your own server or ReadMe's cloud

ReadMe runs your docs on its own cloud, and every plan, the free Starter plan included, can use your custom domain. ReadMe looks after the servers and updates.

Scalar runs on a server you choose, so the page and your API files stay with you. The trade-off is that you look after that server and its updates, and the page is public to anyone with its address.

### The API reference itself

Both tools build an API reference from a file you already have:

- **Scalar** reads OpenAPI 3.x, Swagger 2.0 and AsyncAPI files in JSON or YAML. It shows every endpoint with its fields and example responses, code samples in curl, Node.js, Python, PHP, Ruby and more, search with Ctrl or Cmd and K, light and dark mode and a download link for the file. You can show several API files on one page.
- **ReadMe** reads OpenAPI 3.0 and 3.1, Swagger 2.0 and Postman collections in JSON or YAML, with generated code samples and its API Explorer for authenticated test requests. Its `rdme` command-line tool uploads the file and keeps it in sync, so you can update the docs from your build pipeline.

### What ReadMe has that Scalar lacks

- **Written docs.** ReadMe adds Markdown guides, recipes and a changelog; Scalar shows only the API reference.
- **Private docs and sign-in.** ReadMe has private docs on Pro and roles, access control and single sign-on on Enterprise. The Scalar page has no reader sign-in.
- **Metrics and request logs.** ReadMe's Developer Dashboard shows docs metrics and logs of API requests. Scalar has no analytics.
- **AI tools.** ReadMe lists Ask AI, an AI linter and writer, and an MCP server built from your API file. The self-hosted Scalar page has no AI chat.
- **Editing as a team.** ReadMe Pro adds multiplayer editing, branching and reviews. With Scalar you edit your OpenAPI file wherever you keep your code.
