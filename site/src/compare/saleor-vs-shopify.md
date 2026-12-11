---
app: saleor
vs: shopify
vsUrl: https://www.shopify.com
title: "Saleor vs Shopify: headless, cost, hosting"
description: "Saleor vs Shopify: Saleor is a free, open-source headless commerce API on your server; Shopify is a hosted shop on a monthly plan. Compare cost and setup."
lede: "Saleor or Shopify comes down to whether you want to build your shop or rent a finished one: Saleor is a free, open-source headless commerce engine with a GraphQL API that runs on your own server, while Shopify is a hosted service with a monthly plan, themes, a checkout and an app store. Saleor suits developer teams building a custom or multi-channel store. Shopify suits sellers who want a working shop with nothing to build or host."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition of the engine; you pay for the server. Saleor Cloud hosting from $1,599 a month"
    vs: "Basic $39, Grow $105, Advanced $399 a month, or $29, $79 and $299 billed yearly; Plus from $2,300"
  - label: Fee on each sale
    app: "None when self-hosted; your payment provider charges its card fees"
    vs: "None with Shopify Payments; 2% on Basic down to 0.2% on Plus with other providers"
  - label: Hosting
    app: "Your own server, or Saleor Cloud, the makers' paid hosting"
    vs: "Hosted by Shopify only"
  - label: Source code
    app: "Open source, BSD-3-Clause"
    vs: "Proprietary"
  - label: Shop front
    app: "Headless: no storefront included; a developer builds one, for example from Saleor's Next.js starter"
    vs: "Ready-made themes you edit in the browser; Hydrogen and the Storefront API for a headless shop"
  - label: API
    app: "GraphQL for the storefront and the admin, with webhooks"
    vs: "GraphQL Storefront API, plus Shopify's admin APIs"
  - label: Apps and add-ons
    app: "Saleor apps installed by URL and hosted by you; Essential Apps and Pulse analytics only on Saleor Cloud"
    vs: "Over 16,000 apps in the Shopify App Store"
  - label: Import from Shopify
    app: "No importer; products, customers and orders move through the API with a script"
    vs: "Not needed"
chooseApp:
  - "You want no monthly plan and no extra fee on sales, with products, orders and customers in your own database."
  - "Your developers want to build exactly the storefront, app or checkout flow you have in mind on a GraphQL API."
  - "You sell in several channels, currencies and languages, with stock held in several warehouses."
  - "You want open-source code under the BSD-3-Clause licence that you can read and change."
chooseVs:
  - "You want a finished shop today: Shopify gives you themes, a checkout and hosting with no developer needed."
  - "You want add-ons without code: the Shopify App Store lists over 16,000 apps, and Saleor has no app store like it."
  - "You want Shopify to run the servers, updates and security for you instead of looking after them yourself."
  - "You want headless without running servers: Shopify's Hydrogen storefronts can be hosted on Shopify's Oxygen."
moving: "Saleor has no Shopify importer, so moving is developer work. Export your products and customers from Shopify as CSV files, or read them from Shopify's APIs, and have a developer load them into Saleor through its GraphQL API with a script; smaller catalogues can be added by hand in the dashboard. Before you import, sign in to the Saleor dashboard with the email you entered at install and the password Cloudgate generated, and create a channel, a warehouse, shipping zones and product types for your products to fit into. Customer passwords do not move, so send customers a reset link, and set an email server first so order emails and password resets go out. Your Shopify theme and apps do not carry over: a developer builds or deploys a storefront, such as Saleor's Next.js starter, and you connect a payment app such as Stripe or Adyen. Then point your domain at the new storefront and add redirects from your old product addresses."
faq:
  - q: Is Saleor better than Shopify?
    a: "Saleor is better than Shopify for developer teams that want a headless commerce back end on their own server, with no monthly plan, no fee on sales and full control of the storefront. Shopify is better for sellers who want a ready-made shop with themes, a checkout, hosting and an app store, and no developer to hire."
  - q: Is Saleor free?
    a: "Yes. Self-hosted Saleor is free and open source under the BSD-3-Clause licence, with no fee on sales, while Shopify charges a monthly plan. Saleor's makers also sell managed hosting, Saleor Cloud. To run Saleor you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Shopify cost compared with Saleor?
    a: "As of December 2026, Shopify's Basic plan is $39 a month, or $29 a month billed yearly, and Plus starts at $2,300 a month. Self-hosted Saleor has no licence fee; you pay for your server, a developer's time on the storefront and your payment provider's card fees. Saleor Cloud starts at $1,599 a month."
  - q: Can I move my Shopify store to Saleor?
    a: "Yes, but not with an importer. Saleor has no Shopify import, so a developer moves products, customers and orders through Saleor's GraphQL API with a script. Your Shopify theme, apps and customer passwords do not carry over to Saleor."
  - q: Does Saleor come with a storefront like Shopify?
    a: "No. Saleor is headless: it gives you a GraphQL API and a dashboard for staff, and a developer builds the storefront, for example from Saleor's free Next.js starter. Shopify comes with themes you edit in the browser, and also offers Hydrogen for headless shops."
  - q: What is the difference between self-hosted Saleor and Saleor Cloud?
    a: "Self-hosted Saleor is the free, open-source engine on your own server. Saleor Cloud is the makers' paid hosting, from $1,599 a month with a fee on sales above the plan's limit, and adds Essential Apps such as customer emails and Adyen payments, plus Pulse analytics. Both are headless; for a finished hosted shop, Shopify is the closer fit."
sources:
  - title: Shopify pricing
    url: https://www.shopify.com/pricing
  - title: Shopify App Store
    url: https://apps.shopify.com/
  - title: Shopify headless storefronts
    url: https://shopify.dev/docs/storefronts/headless
  - title: Shopify Storefront API
    url: https://shopify.dev/docs/api/storefront
  - title: Saleor pricing
    url: https://saleor.io/pricing
  - title: Saleor source code and features
    url: https://github.com/saleor/saleor
  - title: Saleor storefront starter
    url: https://github.com/saleor/storefront
---

### Saleor and Shopify pricing

As of December 2026, Shopify shows these plans in US dollars:

- **Basic**: $39 a month, or $29 a month billed yearly.
- **Grow**: $105 a month, or $79 a month billed yearly.
- **Advanced**: $399 a month, or $299 a month billed yearly.
- **Plus**: from $2,300 a month, on a 1- or 3-year term.

Shopify adds a fee on each sale when you use a payment provider other than Shopify Payments: 2% on Basic, 1% on Grow, 0.6% on Advanced and 0.2% on Plus.

Self-hosted Saleor has no licence fee and no fee on sales. Your costs are the server, your payment provider's card fees and a developer's time to build and host the storefront.

Saleor's makers also sell Saleor Cloud. Its Select plan is $1,599 a month for up to $200,000 in monthly sales, with 0.8% on orders above that, and Volume is $3,999 a month for up to $1,000,000, with 0.4% above it. Enterprise is priced by quote, and developer sandboxes are free.

### A finished shop or a commerce engine

Shopify gives you the whole shop: hosting, a checkout, and themes you change in the browser. You can open a shop without writing code.

Saleor is headless. It runs the back end of the store and a separate dashboard where staff manage products, orders, customers, discounts and translations. The pages customers browse are a separate storefront that talks to Saleor's GraphQL API. Saleor publishes a Next.js storefront starter to begin from, but this template does not include it, so a developer builds or deploys one.

Shopify can be headless too. Its Storefront API, which is GraphQL only, serves products, collections and the cart, and Hydrogen is its toolkit for building a custom storefront, which you can host on Shopify's Oxygen. The difference is where the back end lives: with Shopify it stays on Shopify's platform and plans, and with Saleor it runs on your own server.

### Catalogue, channels and orders

Saleor is built for larger and more complex catalogues:

- **Products**: product types, attributes, variants, categories, collections, media and gift cards.
- **Channels**: separate channels with their own currencies, prices and languages, and stock across several warehouses.
- **Orders**: drafts, fulfilment line by line, split payments, returns, refunds and invoices.
- **Promotions**: sales, vouchers, cart rules and gift cards.

Staff accounts belong to permission groups that decide what each person can change, and webhooks tell your other systems when something happens.

### Apps, payments and support

The Shopify App Store lists over 16,000 apps, and Shopify runs the servers, security and updates for you.

Saleor has no app store of one-click add-ons. Payments such as Stripe or Adyen, tax, search and email connect through Saleor apps installed by URL, which you host yourself when you self-host. Some ready-made apps, called Essential Apps, and the Pulse analytics are only on Saleor Cloud, so the self-hosted dashboard has no sales analytics on its home page. Changes beyond the settings are developer work, in Python and Django for the back end.
