---
app: fusio
vs: apigee
vsUrl: https://cloud.google.com/apigee
title: "Fusio vs Apigee: price, hosting and features"
description: "Fusio vs Apigee: Fusio is free, open-source API management on your own server; Apigee is Google Cloud's paid service. Compare price, portal and policies."
lede: "Fusio or Apigee comes down to scale and cost: Fusio is a free, open-source API management platform that runs on your own server with no fee per call, while Apigee is Google Cloud's managed service, billed per environment and per API call or by subscription. Fusio suits developers and small teams publishing their own API with keys, limits and a portal. Apigee suits large companies that need many gateway policies, high traffic and Google's support."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition or per-call fee; you pay only for the server"
    vs: "60-day free evaluation; pay-as-you-go from $365 a month per region plus API calls; subscriptions by quote"
  - label: Hosting
    app: "On your own server, in any cloud or none"
    vs: "Google Cloud; hybrid runs the runtime in your own Kubernetes cluster, managed from Google's cloud"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: Building the API
    app: "Database tables as REST endpoints, plus actions in PHP, JavaScript or Python"
    vs: "API proxies in front of your existing services, shaped with Apigee's policies"
  - label: Developer portal
    app: "Built-in portal with docs, testing and self-service API keys"
    vs: "Integrated portal on paid accounts, or a Drupal portal"
  - label: Charging for your API
    app: "Plans, quotas and subscription billing, free"
    vs: "Monetization add-on"
  - label: Analytics
    app: "Request logs, errors and response times per endpoint on the dashboard"
    vs: "API Analytics add-on at $20 per million calls on pay-as-you-go"
  - label: Importing APIs
    app: "From OpenAPI files; no Apigee importer"
    vs: "Not needed"
chooseApp:
  - "You want no fee per API call and no hourly environment charge: Fusio costs the same whatever your traffic."
  - "You want the gateway, developer portal, analytics and billing in one free app, with no add-ons to buy."
  - "You want to build the API itself, not only proxy it: Fusio turns database tables into endpoints and runs your own code."
  - "You want your API, its users and its logs on your own server, not tied to one cloud provider."
  - "You want an open-source licence (Apache-2.0) you can read and audit."
chooseVs:
  - "You run high traffic: Apigee's environments autoscale and its subscriptions cover billions of calls."
  - "You need many gateway policies, advanced API security and an SLA of up to 99.99%."
  - "You already run on Google Cloud and want a managed service with Google's support."
  - "You need a large, mature platform with a wide ecosystem; Fusio is built mainly by one maintainer."
moving: "There is no Apigee importer, so you rebuild your APIs in Fusio rather than move them. If you keep OpenAPI descriptions of your APIs, Fusio's generator creates operations and schemas from them. For each endpoint, choose the action behind it: a database query, a call to your existing service, or your own PHP, JavaScript or Python code. Apigee policies, key values and analytics history do not carry over, so set up apps, scopes, rate limits and plans again, and point your API's users to Fusio's developer portal for new keys. Run both side by side and move callers one API at a time."
faq:
  - q: Is Fusio better than Apigee?
    a: "Fusio is better than Apigee for developers and small teams who want to build, document and sell access to their own API on one server, with no fee per call. Apigee is better for large companies that need many gateway policies, very high traffic, advanced security and a managed Google Cloud service."
  - q: Is Fusio free?
    a: "Yes. Fusio is free and open source under the Apache-2.0 licence, with no paid edition or per-call fee, while Apigee charges per environment and per API call. To run Fusio you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Apigee cost compared with Fusio?
    a: "As of December 2026, Apigee pay-as-you-go starts at $365 a month per region for a Base environment, plus $20 per million calls through Standard API proxies, and its subscriptions are priced by Google's sales team. Fusio has no licence or call fees; you pay only for the server."
  - q: Can I import my Apigee API proxies into Fusio?
    a: "No. Fusio has no Apigee importer. Fusio can create endpoints from OpenAPI files, and you set up keys, rate limits and plans again in its backend."
  - q: Can I self-host Apigee?
    a: "Partly. Apigee hybrid runs the runtime that handles your API traffic in your own Kubernetes cluster, but its management plane, with the UI and analytics, is hosted by Google. Fusio runs entirely on your own server."
sources:
  - title: Apigee pricing
    url: https://cloud.google.com/apigee/pricing
  - title: Apigee hybrid overview
    url: https://docs.cloud.google.com/apigee/docs/hybrid/latest/what-is-hybrid
  - title: Apigee developer portal options
    url: https://docs.cloud.google.com/apigee/docs/api-platform/publish/publishing-overview
  - title: Fusio
    url: https://www.fusio-project.org/
  - title: Fusio on GitHub (README)
    url: https://github.com/apioo/fusio
---

### Fusio and Apigee pricing

As of December 2026, Apigee offers a 60-day free evaluation, pay-as-you-go pricing and subscriptions. On pay-as-you-go, you pay for environments by the hour, per region, and for each API call:

- **Base environment**: $365 a month per region, up to 20 API proxies, Standard proxies only, an SLA of up to 99%.
- **Intermediate environment**: $1,460 a month per region, up to 50 proxies, with add-ons available.
- **Comprehensive environment**: $3,431 a month per region, autoscaled, with an SLA of up to 99.9% in one region or 99.99% in two.
- **API calls**: $20 per million through a Standard API proxy and $100 per million through an Extensible API proxy, lower above 50 million calls.
- **Add-ons**: API Analytics at $20 per million calls and Advanced API Security at $350 per million calls, plus Google Cloud networking.

The Standard, Enterprise and Enterprise Plus subscriptions include set numbers of calls and environments; Google shows no prices for them and asks you to contact sales.

Fusio has no paid edition, no per-call fee and no add-ons. Your cost is the server it runs on, with its MySQL database. Optional extras, SDK generation and Marketplace installs, use its maker's online services and need a free account.

### Hosting

Apigee runs in Google Cloud. Apigee hybrid lets you run the runtime that handles API traffic in your own Kubernetes cluster, but Google still hosts the management plane, including the UI, management APIs and analytics.

Fusio runs wherever you put it, so your API, its users and its logs stay on your server. You look after its updates and backups yourself.

### Building and publishing an API

Fusio is a platform for building the API as well as managing it. It can publish tables from MySQL, PostgreSQL and other databases as REST endpoints, route and load-balance calls to services you already run, and run the logic behind each endpoint from ready-made blocks or your own PHP, JavaScript or Python. Around that it adds users, apps, scopes, rate limits, a developer portal, plans and quotas for billing, a dashboard of requests and errors, SDK generation, and MCP so AI assistants can call your API.

Apigee puts API proxies in front of the services you already have and shapes traffic with its policies. Extensible proxies get full access to those policies, and paid accounts get an integrated developer portal, or you can use Drupal.

### What Apigee has that Fusio lacks

- **Scale and reliability.** Comprehensive environments autoscale across regions, with an SLA of up to 99.99%.
- **More policies and security.** Apigee has a far larger set of gateway policies and an Advanced API Security add-on against bot attacks and misconfigurations.
- **A managed service.** Google runs and supports Apigee; Fusio is built mainly by one maintainer, and you run it yourself.
