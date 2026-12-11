---
apps:
  saleor:
    fit: "API-first like commercetools: products with types, attributes and variants, stock across warehouses, carts and checkout, orders with fulfilments, returns and refunds, a promotion engine with vouchers and gift cards, translations, and several channels and currencies, extended through webhooks and apps. Its API is GraphQL only, it comes with a dashboard for staff, and it has a smaller set of ready-made integrations; some extras, such as its hosted Essential Apps and Pulse analytics, are only on Saleor Cloud."
    import: no
moving: |
  There is no import from commercetools. A developer maps your product types, attributes and channels to Saleor's, then moves products, customers and orders with scripts against Saleor's GraphQL API. Sign in to the dashboard with the email you entered at install and the password Cloudgate generated, set up warehouses and shipping zones, and set an email server so order emails and password resets go out. Point your storefront at Saleor's API address, connect a payment app such as Stripe or Adyen, and run both side by side before you switch.
faq:
  - q: "Is Saleor headless like commercetools?"
    a: "Yes. Saleor has no built-in shop front: storefronts, apps and other sales channels talk to its GraphQL API, and staff use the separate dashboard. Saleor publishes a Next.js storefront starter to begin from."
  - q: "Does Saleor have a REST API like commercetools?"
    a: "No. Saleor's API is GraphQL only, for both the storefront and the admin, with webhooks for events."
  - q: "Does self-hosted Saleor take a share of sales?"
    a: "No. The self-hosted engine is free under the BSD-3-Clause licence, with no fee tied to sales. Saleor's paid hosting, Saleor Cloud, has plans tied to sales volume."
developer: "Yes. Cloudgate installs Saleor's API and dashboard on your server, but a developer builds or deploys the storefront, connects payments and moves your catalogue, as with commercetools."
---

commercetools is a cloud commerce platform for large retailers and brands: an API-first, headless back end for product catalogues, carts, orders, pricing and promotions, which developers connect to their own storefronts and sales channels. It is proprietary and sold on enterprise contracts.

Teams look for a commercetools alternative when they want the same API-first approach without an enterprise contract, or want to run the commerce back end on their own servers. Self-hosted Saleor offers a headless GraphQL API with several channels, currencies and warehouses and a dashboard for staff, under an open-source licence with no fee tied to sales. You still need developers to build the storefront.
