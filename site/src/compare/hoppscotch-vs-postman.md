---
app: hoppscotch
vs: postman
vsUrl: https://www.postman.com
title: "Hoppscotch vs Postman: price, features, hosting"
description: "Hoppscotch vs Postman: Hoppscotch is free, open source and self-hosted for whole teams; Postman's free plan is one user. Compare price, features and import."
lede: "Hoppscotch or Postman comes down to team cost and where your API work lives: the self-hosted Hoppscotch Community Edition is free and open source, with shared team workspaces on your own server, while Postman's free plan is limited to one user and teams pay $19 per user a month, billed yearly. Hoppscotch suits teams that want a shared API client without per-user fees. Postman suits teams that need scheduled monitors, gRPC, built-in AI and many integrations."
checked: 2026-11
glance:
  - label: Price
    app: "Community Edition is free with no user limit; you pay only for the server"
    vs: "Free for one user; Solo $9 a month; Team $19 per user a month (billed yearly); Enterprise by quote"
  - label: Hosting
    app: "On your own server; Hoppscotch also sells a cloud service and a paid Enterprise Edition"
    vs: "Postman's cloud; Enterprise adds Private Cloud, a single-tenant deployment Postman manages"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Protocols
    app: "REST, GraphQL, WebSocket, Server-Sent Events, Socket.IO and MQTT"
    vs: "HTTP, GraphQL, gRPC and WebSocket, among others"
  - label: Team sharing
    app: "Team workspaces with shared collections and environments, free"
    vs: "Needs the Team plan or higher; the Free plan can't create a team"
  - label: Scheduled monitors
    app: "None built in; run collection tests in CI with the Hoppscotch CLI"
    vs: "Monitors run collections from Postman's cloud on a schedule; 1,000 requests a month on Free"
  - label: Import from Postman
    app: "Postman collections (v2.0, v2.1) and environments; scripts import is experimental"
    vs: "Not needed"
  - label: Single sign-on and AI
    app: "Email links or GitHub, Google and Microsoft sign-in; SAML, OIDC and AI only in paid Enterprise Edition"
    vs: "SSO as a Team add-on or on Enterprise; limited AI credits on Free and paid plans"
chooseApp:
  - "Your team wants to share collections and environments without paying per person: Hoppscotch Community Edition has no user limit."
  - "You want your API requests, tokens and collections on your own server, not in Postman's cloud."
  - "You test REST, GraphQL and realtime APIs, including Server-Sent Events, Socket.IO and MQTT, and want a fast client in the browser or a desktop app."
  - "You need an open-source licence (MIT) you can read, audit and use commercially."
  - "Your Postman collections are in the v2.0 or v2.1 format, so they import directly."
chooseVs:
  - "You rely on Postman Monitors to run collections on a schedule from the cloud; Hoppscotch has no built-in monitors."
  - "You test gRPC services, which Postman supports and Hoppscotch's feature list does not include."
  - "You want AI help in the client: Postman includes AI credits on its plans, Free included, while Hoppscotch Community Edition has no AI features."
  - "You use many integrations (up to 50 on Team and 100 on Enterprise), or need SAML single sign-on, SCIM and audit logs from one vendor."
  - "You work alone and Postman's free plan covers you, or you prefer a managed service with no server to look after."
moving: "Export each Postman collection as a Collection v2.1 (or v2.0) file, and each environment as its own file. In Hoppscotch, open Import in the collections panel, choose Postman and pick the file: folders, requests and variables come across, and environments import the same way. Pre-request and test scripts come across only through an experimental option, and scripts written with Postman's pm.* commands may need rewriting for Hoppscotch's pw.* commands, so run your tests after importing. Postman Monitors, mock servers, Flows and integrations do not carry over. Before the team signs in, open the admin dashboard at your address's /admin page, turn on email links or GitHub, Google or Microsoft sign-in, and invite your colleagues to a team workspace."
faq:
  - q: Is Hoppscotch better than Postman?
    a: "Hoppscotch is better than Postman for teams that want a free, self-hosted API client with shared workspaces and no per-user fee. Postman is better for teams that need scheduled monitors, gRPC, built-in AI help and a large set of integrations, and are happy to pay per user."
  - q: Is Hoppscotch free?
    a: "Yes. The Hoppscotch Community Edition is free and open source under the MIT licence, for personal and commercial use, with team workspaces and no user limit, while Postman's free plan is for one user. To run Hoppscotch you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Postman cost compared with Hoppscotch?
    a: "As of November 2026, Postman is free for one user, Solo is $9 a month and Team is $19 per user a month, both billed yearly, and Enterprise is priced by Postman's sales team. The Hoppscotch Community Edition has no licence fee at any team size; you pay only for the server."
  - q: Can I import my Postman collections into Hoppscotch?
    a: "Yes. Hoppscotch imports Postman collections in the v2.0 and v2.1 formats and Postman environments, with their folders, requests and variables. Importing Postman scripts is experimental, and pm.* scripts may need rewriting for Hoppscotch's pw.* commands."
  - q: Can I self-host Postman?
    a: "Not as a server you run yourself. Postman runs in its own cloud, and its Enterprise plan adds Private Cloud, a single-tenant deployment that Postman manages for you. The Hoppscotch Community Edition runs on your own server."
  - q: Does Hoppscotch have monitors like Postman?
    a: "No. Hoppscotch has no built-in scheduled monitors like Postman Monitors. You can run a Hoppscotch collection's tests from its command-line tool, for example in a CI pipeline or a scheduled job."
sources:
  - title: Postman pricing
    url: https://www.postman.com/pricing/
  - title: Postman plans
    url: https://learning.postman.com/docs/billing/about-plans
  - title: Postman request types
    url: https://learning.postman.com/docs/sending-requests/create-requests/create-requests
  - title: Postman Monitors
    url: https://learning.postman.com/docs/monitoring-your-api/intro-monitors
  - title: Postman Enterprise overview
    url: https://learning.postman.com/docs/administration/enterprise/enterprise-overview
  - title: Hoppscotch on GitHub
    url: https://github.com/hoppscotch/hoppscotch
  - title: Hoppscotch self-hosting editions
    url: https://docs.hoppscotch.io/documentation/self-host/getting-started
  - title: Hoppscotch pricing
    url: https://hoppscotch.com/pricing
  - title: Hoppscotch Community Edition requirements
    url: https://docs.hoppscotch.io/documentation/self-host/community-edition/prerequisites
---

### Hoppscotch and Postman pricing

As of November 2026, Postman has four plans:

- **Free**: one user, with no way to create a team, 1,000 monitoring requests a month and limited AI credits.
- **Solo**: $9 a month for one user, billed yearly.
- **Team**: $19 per user a month, billed yearly, with no limit on users and up to 50 integrations. Single sign-on is a $6 per user a month add-on.
- **Enterprise**: priced by Postman's sales team, with SAML single sign-on, SCIM, audit logs and up to 100 integrations.

Postman's free plan has been limited to one user since its plans changed in March 2026, so a team that shares collections now needs a paid plan. Extra monitoring is $20 per 50,000 requests a month.

The Hoppscotch Community Edition has no licence fee and no user limit. Your cost is the server: Hoppscotch asks for 1 CPU core and 2 GB of memory to run it, plus a PostgreSQL database. Hoppscotch also sells a cloud service and a self-hosted Enterprise Edition at $19 per user a month.

### Hosting: your own server or Postman's cloud

Postman keeps your collections, environments and history in its cloud. Its Enterprise plan adds Private Cloud, a dedicated single-tenant deployment that Postman runs for you.

The Hoppscotch Community Edition runs on a server you choose, so your API requests, tokens and collections stay with you. The trade-off is that you look after the server, its updates and its backups. Sign-in uses email links (which need an email service) or GitHub, Google or Microsoft accounts, and the first person to sign in to the admin dashboard becomes the admin.

### Requests, protocols and tests

Both tools cover the daily work of testing an API. Hoppscotch sends REST requests with any method, headers, body and common authorization types, has a GraphQL client with a schema explorer, and connects to WebSocket, Server-Sent Events, Socket.IO and MQTT endpoints. Collections, environments, history, JavaScript pre-request scripts and tests, a collection runner and code snippets in more than ten languages are all in the free edition. It runs in the browser and as desktop apps for macOS, Windows and Linux.

Postman covers HTTP, GraphQL, gRPC and WebSocket, with collections, environments, scripts and tests, in its web and desktop apps, plus the Postman CLI for automated runs.

### What Postman has that Hoppscotch Community Edition lacks

- **Scheduled monitors.** Postman Monitors run collections from Postman's cloud on a schedule. Hoppscotch has none; its CLI runs tests in CI.
- **gRPC.** Postman supports gRPC requests; Hoppscotch's feature list does not include them.
- **AI features.** Postman includes AI credits on its plans, Free included. Hoppscotch's AI features are not in the self-hosted Community Edition.
- **Integrations.** Postman's Team and Enterprise plans connect to up to 50 and 100 integrations.
- **Enterprise sign-in and audit.** SAML or OpenID Connect single sign-on, SCIM provisioning and audit logs need Hoppscotch's paid Enterprise Edition.
