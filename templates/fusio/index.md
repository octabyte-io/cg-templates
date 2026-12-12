---
tagline: "Open-source API management: build, document and share your own API."
category: developer-tools
alternativeTo: [apigee]
ease: some-setup
easeNote: You sign in to the backend with the admin account from setup, then add the endpoints your API offers and the actions behind them.
license: Apache-2.0
goodFor: Developers and small teams publishing their own REST API, with keys, limits and a developer portal
features:
  - title: Turn a database into an API
    text: Publish tables from MySQL, PostgreSQL and other databases as REST endpoints without writing a server from scratch.
  - title: Put your services behind one gateway
    text: Route, combine and load-balance calls to the services you already run, all from one address.
  - title: Write the logic your way
    text: Build the action behind each endpoint from ready-made blocks, or write it in PHP, JavaScript or Python in the browser.
  - title: Give developers a portal
    text: A self-service developer portal lets other developers read your docs, try calls and get their own API keys.
  - title: Control who calls what
    text: Users, apps, scopes, roles and rate limits decide who can use each part of your API and how often.
  - title: Charge for your API
    text: Plans, quotas and subscriptions let you sell access to your API to the people who use it.
  - title: Watch how it is used
    text: Request logs, errors and response times for each endpoint show on the dashboard.
  - title: Connect AI tools
    text: Share your API with AI assistants over the Model Context Protocol (MCP), and draft new actions from a plain-language prompt.
switching:
  gain:
    - Gateway, developer portal, analytics and billing in one free, open-source app
    - No fee per API call, whatever your traffic
    - Your API, its users and its logs stay on your own server
    - Not tied to one cloud provider
  different:
    - Fewer gateway policies and a smaller ecosystem than Apigee or Kong
    - It is for developers; you still design each endpoint, its schema and its logic
    - There is no importer for Apigee or Kong setups, though you can start from an OpenAPI file
    - SDK generation and Marketplace installs use the maker's online services and need a free account
faq:
  - q: Is Fusio free?
    a: Yes, Fusio is free and open source under the Apache 2.0 licence, with no paid edition or per-call fee. You pay only for your server. Optional extras such as SDK generation and Marketplace installs use the maker's online services and need a free account.
  - q: Is Fusio a good alternative to Apigee or Kong?
    a: Yes, for a small team that wants to build and publish its own API with keys, rate limits, a developer portal and usage analytics on its own server. Apigee and Kong have more gateway policies and a larger ecosystem, and Kong is mainly a high-throughput gateway, while Fusio is closer to a complete platform for building the API itself.
  - q: How do I sign in to Fusio the first time?
    a: "Open your Fusio address followed by /apps/fusio/ and sign in with the admin username you chose during setup (admin unless you changed it). Cloudgate creates a strong password for that account and shows it on the app's variables page. The developer portal is at /apps/developer/."
  - q: Can Fusio turn my database into a REST API?
    a: Yes, Fusio can expose tables from SQL and NoSQL databases such as MySQL and PostgreSQL as REST endpoints. You choose which operations to publish, and Fusio adds the documentation, access control and rate limits around them.
  - q: Can I import an API I already have into Fusio?
    a: Yes, if you have an OpenAPI file for it, Fusio's generator can create the matching endpoints and schemas from it. There is no importer for Apigee or Kong configurations, so those need to be set up again.
  - q: Does Fusio work with AI assistants?
    a: Yes, Fusio can share your API with AI clients as tools over the Model Context Protocol (MCP). Since version 7 it can also draft an action's code from a plain-language prompt, using your own Ollama, ChatGPT or Gemini account.
  - q: How do I back up self-hosted Fusio?
    a: "Back up Fusio's MySQL volume (fusio-db-data), which holds your endpoints, actions, schemas, users, apps and plans, and its log volume (fusio-log), and keep a copy of the FUSIO_PROJECT_KEY, DB_PASSWORD and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots:
  - src: screenshots/dashboard.webp
    alt: "The Fusio backend dashboard with charts for incoming requests, most used operations, execution time and errors per operation, incoming transactions and user registrations, beside a sidebar with API, Development, Consumer, Analytics, Monetization and System sections"
    caption: "The dashboard: traffic, errors and response times for your API at a glance."
  - src: screenshots/operations.webp
    alt: "The Fusio operation list for a sample bakery API, with endpoints such as bakery.product.getAll and bakery.order.create, each showing its status, the action it runs and buttons to view, edit or delete it"
    caption: "Operations are the endpoints your API offers, each linked to the action that answers it."
  - src: screenshots/actions.webp
    alt: "The Fusio action list for the sample bakery API, with actions such as Product-List, Order-Create and Opening-Hours and the action class each one uses"
    caption: "Actions hold the logic behind each endpoint, from ready-made blocks or your own code."
---

Fusio is a self-hosted, open-source API management platform: it turns your databases, services and code into a documented REST API, and covers much of what Apigee, Kong or AWS API Gateway charge for. You define each endpoint and the action behind it in a web backend, and Fusio handles API keys, scopes, rate limits, usage analytics and a developer portal for the people who call your API.

A bakery with an online shop, for example, could publish its product list, opening hours and an order endpoint as its own API, give a delivery partner a key with a sensible rate limit, and see every call and error on the dashboard. If the API is worth paying for, Fusio's plans and quotas can bill the people who use it.

Fusio works with MySQL, PostgreSQL and other databases, can sit in front of services you already run, and imports OpenAPI files. It can generate client SDKs for your API in many languages, and share your API with AI assistants over MCP. It is a tool for developers, not a no-code builder.

Cloudgate installs Fusio on a server Cloudgate provides or one you connect, together with its MySQL database, and gives it a secure web address. Sign in to the backend with the admin account from setup and add your first endpoint.
