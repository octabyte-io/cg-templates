---
tagline: Self-hosted API testing for your team, like Postman.
category: developer-tools
alternativeTo: [postman]
ease: some-setup
easeNote: Open the admin dashboard, choose email links or GitHub, Google or Microsoft sign-in, then sign in first to become the admin.
license: MIT
goodFor: Development teams sharing REST, GraphQL and WebSocket tests on their own server
features:
  - title: Send and inspect any API request
    text: Build REST requests with any method, parameters, headers, body and sign-in, and read the JSON, XML, HTML or image that comes back.
  - title: Explore GraphQL APIs
    text: Load an API's schema, browse its documentation and write queries with help from the editor.
  - title: Test realtime connections
    text: Connect to WebSocket, Server-Sent Events, Socket.IO and MQTT endpoints and watch messages as they arrive.
  - title: Keep requests in collections
    text: Group requests into folders, switch between environments with their own variables, and look back through your history.
  - title: Check responses automatically
    text: Write short JavaScript tests and pre-request scripts, and see which tests passed after each request.
  - title: Share work in team workspaces
    text: Invite colleagues to a workspace with shared collections and environments that stay in sync across devices.
  - title: Bring your Postman collections
    text: Import Postman and Insomnia collections and environments, OpenAPI files, HAR files and cURL commands.
  - title: Turn requests into code
    text: Copy any request as a ready-made code snippet in more than ten programming languages.
switching:
  gain:
    - A shared team workspace on your own server, with no per-seat fee
    - Your API requests, tokens and collections stay on your server
    - Open source under the MIT licence, free for commercial use
    - Fast and light, in the browser or in the desktop apps
  different:
    - Postman scripts import only experimentally and may need rewriting
    - No built-in scheduled monitors, and fewer integrations
    - Single sign-on, user provisioning, audit logs and the AI assistant are only in the paid Enterprise Edition
    - Some requests from the browser need Hoppscotch's browser extension, the desktop app or a proxy
faq:
  - q: Is Hoppscotch free?
    a: "Yes, Hoppscotch Community Edition is free and open source under the MIT licence, for personal and commercial use, and you pay only for your server. A separate, paid Enterprise Edition adds SAML and OpenID Connect single sign-on, SCIM user provisioning, user groups with advanced permissions, audit logs and an AI assistant; this template installs the Community Edition."
  - q: Is Hoppscotch a good alternative to Postman?
    a: "Yes, for teams that mainly build and test APIs. Self-hosted Hoppscotch covers REST, GraphQL and realtime requests, collections, environments, scripts, tests and shared team workspaces on your own server. It has fewer extras than Postman, such as no scheduled monitors, and Postman scripts may need rewriting."
  - q: How do I sign in to self-hosted Hoppscotch the first time?
    a: "There is no password sign-in. Open your Hoppscotch address with /admin at the end, and a setup wizard asks how people should sign in: by an email link, which needs an email (SMTP) service, or with GitHub, Google or Microsoft. The first person to sign in to the admin dashboard becomes the admin, and until setup is finished anyone who reaches the address could do it, so finish it right after installing. The app also works signed out, with your data kept in your browser."
  - q: Can I import my Postman collections into Hoppscotch?
    a: "Yes, Hoppscotch imports Postman collections in the v2.0 and v2.1 formats, and Postman environments. Importing Postman's pre-request and test scripts is experimental, so check them afterwards. Hoppscotch also imports Insomnia, OpenAPI, HAR and cURL."
  - q: Is my data private with self-hosted Hoppscotch?
    a: "Yes, your collections, environments and history are stored on your own server. Hoppscotch only sends requests through its public proxy if you turn that option on, and the anonymous weekly usage report it sends to its makers can be turned off in the admin dashboard."
  - q: What server size do I need for Hoppscotch?
    a: "A medium server is enough: Hoppscotch's documentation asks for 1 CPU core and 2 GB of memory to run it, plus its PostgreSQL database, which Cloudgate sets up alongside it."
  - q: How do I back up self-hosted Hoppscotch?
    a: "Back up both of its volumes together, the PostgreSQL database (hoppscotch-db-data), which holds users, workspaces, collections and settings, and the app's data folder (hoppscotch-data), and keep a copy of the DATA_ENCRYPTION_KEY variable Cloudgate generated, because the backup does not include the stack's variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/rest-request-editor.webp
    alt: "Hoppscotch in dark mode: the REST request editor with a GET request, tabs for parameters, body, headers, authorization, pre-request script and tests, a Swagger Petstore collection of GET, POST, PUT and DELETE requests in the sidebar, and a 200 OK JSON response below"
    caption: "The request editor: build a request, send it and read the response, with your collections beside it."
    credit:
      text: "Hoppscotch · MIT"
      url: https://github.com/hoppscotch/hoppscotch/blob/2026.11.0/packages/hoppscotch-common/public/images/banner-dark.png
  - src: screenshots/postman-collection-import.webp
    alt: "A Juniper Bakery API collection imported from a Postman file, with Orders, Products and Customers folders in the sidebar and a Create order request open showing its JSON body for a sourdough order and a baseUrl variable in the address"
    caption: "A Postman collection after import, with its folders, requests and variables intact."
  - src: screenshots/test-results.webp
    alt: "A Health check GET request with status 200 OK and the Test Results tab showing two passed tests, Status code is 200 and Body says success"
    caption: "Tests run after each request and show which checks passed."
  - src: screenshots/graphql-editor.webp
    alt: "The Hoppscotch GraphQL client with a query in the editor, a JSON response with status 200 OK, and the schema documentation panel listing Query, Mutation and Subscription types"
    caption: "The GraphQL client, with the API's schema documentation beside the query."
---

Self-hosted Hoppscotch is a free, open-source API client that your team runs on its own server instead of Postman. It lets developers build, send and test REST, GraphQL and realtime requests from the browser, keep them in shared collections, and check the answers with short automatic tests.

Each request can use variables from an environment, such as a test or live address, and the whole team works from the same workspaces, so nobody passes collections around by email. An agency building an online shop for a bakery, for example, could keep every order, product and customer request in one shared collection, with tests that confirm the shop's API answers correctly before each release.

Hoppscotch imports Postman and Insomnia collections and environments, OpenAPI files and cURL commands. It runs in any browser, and its desktop apps for macOS, Windows and Linux can connect to your server. There are no phone apps. Single sign-on, audit logs and the AI assistant are in the paid Enterprise Edition, not in this free edition.

Cloudgate installs Hoppscotch on a server Cloudgate provides or one you connect, together with its database, and gives it a secure web address. Open the admin dashboard straight away to choose how people sign in; the first person to sign in becomes the admin.
