---
tagline: Self-hosted Saleor runs the back end of a custom online store.
category: online-stores
alternativeTo: [shopify, commercetools, bigcommerce]
ease: some-setup
easeNote: Sign in to the dashboard with your admin email and the password Cloudgate created, set up a warehouse, shipping and products, then connect a storefront your developer builds.
license: BSD-3-Clause
goodFor: Developer teams building a custom or multi-channel online store on a headless GraphQL commerce back end
features:
  - title: Manage a large catalogue
    text: Organise products with product types, attributes, variants, categories, collections and images.
  - title: Sell in several channels
    text: Run separate channels with their own currencies, prices, languages and warehouses from one dashboard.
  - title: Handle orders end to end
    text: Draft, fulfil line by line, return, refund and invoice orders, with split payments.
  - title: Run promotions
    text: Create sales, vouchers, cart rules and gift cards.
  - title: Take payments your way
    text: Connect a payment provider such as Stripe or Adyen through Saleor apps and webhooks.
  - title: Translate your shop
    text: Translate products and content for each language you sell in.
  - title: Build any storefront
    text: A GraphQL API gives your website, app or other channel everything it needs, and webhooks tell your systems when something changes.
  - title: Give staff the right access
    text: Staff accounts belong to permission groups that decide what each person can change.
switching:
  gain:
    - No platform fee, plan tier or transaction fee on your sales
    - Products, orders and customers stay in your own database
    - Your developers build exactly the storefront and checkout you want
    - Open-source code under the BSD-3-Clause licence
  different:
    - No storefront, themes or checkout pages are included; a developer has to build or deploy one
    - No app store of one-click add-ons like Shopify's; some ready-made apps are only on Saleor Cloud
    - No official importer from Shopify, so products move across through the API or scripts
    - Saleor sends anonymous usage statistics to its makers by default
faq:
  - q: Is Saleor free?
    a: Yes, Saleor is free and open source under the BSD-3-Clause licence, with no fee on your sales. You pay only for your server. Saleor Cloud, the makers' managed hosting, is the paid option and adds some ready-made apps and analytics that the self-hosted version doesn't include.
  - q: Does Saleor include a storefront?
    a: No, Saleor is headless, so it runs the store's back end and dashboard but not the shop your customers see. A developer builds a storefront that talks to Saleor's GraphQL API, for example starting from Saleor's free Next.js storefront, which this template does not include.
  - q: Is Saleor a good alternative to Shopify?
    a: Yes, for teams with developers who want a custom or multi-channel store with no platform or transaction fees. Shopify gives you themes, checkout and an app store ready to use, while Saleor gives you an API and a dashboard and leaves the storefront to you.
  - q: How do I sign in to Saleor the first time?
    a: "Open your Saleor dashboard address and sign in with the admin email you typed during setup and the password Cloudgate created, shown on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file). The first start prepares the database and takes two or three minutes. You can then invite your staff from the dashboard."
  - q: What do I set up in Saleor before I can sell?
    a: Saleor starts empty, with one default channel and no products or demo data. Set up a warehouse, a shipping zone and a product type, add your products, then connect your storefront and a payment provider.
  - q: Does self-hosted Saleor send emails?
    a: Not until you add your mail server's details. Order emails and password resets need email, so set it up before you open the store.
  - q: What server size do I need for Saleor?
    a: A medium server with 2 GB of memory is enough to start, because the template runs Saleor's API, a background worker, the dashboard, a PostgreSQL database and a cache. Saleor publishes no minimum; choose a bigger server for a large catalogue or busy store.
  - q: How do I back up self-hosted Saleor?
    a: "Back up the PostgreSQL volume (saleor-db-data), which holds your products, orders and customers, the media volume (saleor-media) with your product images, and the keys volume (saleor-keys), which holds the key that signs logins, and keep a copy of the SECRET_KEY, DB_PASSWORD and ADMIN_PASSWORD variables. The cache volume (saleor-cache-data) holds only working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/products-list.webp
    alt: "The Saleor dashboard's All products page, a table of demo products such as a tee, sunglasses, juices, a cushion and a mug, each with a thumbnail, Live in 2 channels availability, category and product type, and the Catalog menu with Products, Categories, Collections, Gift Cards and Product Types"
    caption: "The product catalogue, with each product's channels and type."
  - src: screenshots/orders-list.webp
    alt: "The Saleor All orders page listing twenty demo orders with number, date, customer, payment status such as Fully paid or Fully refunded, fulfilment status such as Unfulfilled, Partially fulfilled or Fulfilled, delivery method and currency in USD or PLN"
    caption: "Orders across two channels and currencies."
  - src: screenshots/order-details.webp
    alt: "A partially fulfilled Saleor order in the PLN channel, with four products and their ordered, allocated and shipped quantities, Fulfill and Return buttons, an order total including shipping, a fully charged payment summary and panels for the customer, shipping address, invoices and notes"
    caption: "One order, fulfilled line by line, with its payment and customer details."
  - src: screenshots/product-editor.webp
    alt: "The Saleor product page for a cushion, with its name and description, a product image, attributes for brand, colour and weight, the Accessories and Homewares category, availability in two channels and a tax class"
    caption: "Editing a product's details, attributes and channel availability."
---

Self-hosted Saleor is an open-source, headless e-commerce platform: a GraphQL API that runs the back end of an online store, with a dashboard where your team manages products, orders, customers and promotions. It is an alternative to Shopify and commercetools for teams that want to build their own storefront without a platform fee on their sales.

"Headless" means Saleor does not include the shop your customers see. Your developers build a website or app that talks to Saleor's API, so they control every page and the checkout. A clothing brand, for example, could sell through its own website in euros and through a second channel in pounds, with stock in two warehouses, and manage both from one Saleor dashboard.

Saleor handles product catalogues with variants, several channels, currencies, languages and warehouses, orders and refunds, vouchers and gift cards. Payment providers such as Stripe and Adyen connect through Saleor apps. Saleor publishes a free Next.js storefront to start from, and email works once you add your mail server's details.

Cloudgate installs Saleor's API, its dashboard and the database and cache they need on a server Cloudgate provides or one you connect, and gives the dashboard and the API their own secure web addresses. It creates the admin account with your email and a strong password.
