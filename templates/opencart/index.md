---
tagline: A free, open-source online store with no monthly platform fee.
category: online-stores
alternativeTo: [shopify, bigcommerce]
ease: some-setup
easeNote: You sign in at /admin/ as admin with the generated password, delete the demo products, then set up your store details, payments, shipping and email sending.
license: GPL-3.0-or-later
goodFor: Small and medium shops that want their own store without WordPress or a platform fee
features:
  - title: Sell any kind of product
    text: List unlimited products and categories with options such as size and colour, attributes, filters, downloadable products and subscriptions.
  - title: Run several stores from one admin
    text: Give each shop its own theme, settings and prices, and manage them all from one place.
  - title: Sell in many languages and currencies
    text: Translate the store into over 40 languages, including right-to-left ones, and show prices in several currencies with automatic exchange rates.
  - title: Take payments and ship orders
    text: Built-in extensions connect payment providers such as PayPal and carriers such as FedEx, UPS and USPS.
  - title: Win repeat customers
    text: Offer discounts, coupons, specials, reward points and an affiliate programme, and let customers write product reviews.
  - title: Follow orders and sales
    text: Handle orders and returns, check out as a guest or with an account, and see sales and product reports on the dashboard.
  - title: Add features from the Marketplace
    text: Install themes and extensions from the OpenCart Marketplace; many of them are paid.
switching:
  gain:
    - No monthly platform fee and no platform cut of each sale
    - Your products, orders and customer data stay on your server
    - Several stores, languages and currencies at no extra plan cost
    - Open source under the GPL, so you can change anything
  different:
    - Many features Shopify includes come as paid extensions from third-party sellers
    - You look after updates, backups and security yourself
    - Major OpenCart upgrades can break extensions you have installed
    - There is no built-in importer from Shopify
faq:
  - q: Is OpenCart free?
    a: Yes, OpenCart is free and open source under the GPL-3.0 licence, with no monthly fee. You pay for your server and payment provider fees, and many themes and extensions on the OpenCart Marketplace are paid, sold by third parties.
  - q: Is OpenCart a good alternative to Shopify?
    a: Yes, if you want to own your store rather than rent it. OpenCart has products, orders, payments, shipping, coupons and several stores in one admin with no platform fee, but many features Shopify includes are paid extensions, and you run updates, backups and security yourself.
  - q: How do I sign in to OpenCart the first time?
    a: Open your store's web address followed by /admin/ and sign in with the username admin and the password Cloudgate generated, shown on the app's variables page. Cloudgate runs OpenCart's installer for you, so there is no setup wizard.
  - q: What do I need to do before my OpenCart store goes live?
    a: Four things. Delete OpenCart's demo products in Catalog, Products; set your store name, logo and currency in System, Settings; turn on your payment and shipping methods in Extensions; and add your email sending details so customers get their order emails.
  - q: Can OpenCart run several stores in different languages?
    a: Yes, one OpenCart admin runs several stores, each with its own theme, settings and prices. Stores can be translated into over 40 languages and show prices in several currencies.
  - q: Can I move my products from Shopify to OpenCart?
    a: No, OpenCart has no built-in importer from Shopify; extensions on the OpenCart Marketplace offer imports, so check one before you rely on it.
  - q: What server size do I need for OpenCart?
    a: A small server is enough for most small shops, so Cloudgate asks for one. OpenCart is one PHP app plus a MariaDB database, and you can move to a bigger server if your traffic grows.
  - q: How do I back up self-hosted OpenCart?
    a: "Back up the MariaDB volume (opencart-db-data), which holds your products, orders and customers, the files volume (opencart-files), which holds the store's code, images, themes and extensions, and the storage volume (opencart-storage), and keep a copy of the DB_PASSWORD and ADMIN_PASSWORD variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/storefront.webp
    alt: "An OpenCart shop front for a made-up coffee roaster, Harbor Lane Coffee, with search, a cart button, a menu of Coffee, Tea, Gift Sets and Brewing Gear, and a Featured grid of eight products such as House Blend Coffee 12 oz at $18.80, Espresso Roast and a Pour-Over Dripper Kit"
    caption: "The shop your customers see, with your menu and featured products."
  - src: screenshots/admin-products.webp
    alt: "The OpenCart admin Products list with image, product name, model code, price and stock quantity for eight coffee products, edit buttons and a filter panel, and a left menu of Catalog, CMS, Extensions, Design, Sales, Customers, Marketing, System and Reports"
    caption: "The product list: prices and stock for every item in your catalogue."
  - src: screenshots/product-page.webp
    alt: "An OpenCart product page for House Blend Coffee, 12 oz, with a photo, product code, In Stock, a star rating and Write a review link, the price of $18.80 or $14.00 before tax, a quantity box and an Add to Cart button"
    caption: "A product page with price, stock, reviews and the add-to-cart button."
  - src: screenshots/product-editor.webp
    alt: "The OpenCart Edit Product form on its General tab, with the product name, a rich-text description and meta tag title, and tabs for Data, Links, Attribute, Option, Subscription, Discount, Image, Reward Points, SEO, Design and Report"
    caption: "Editing a product: description, options, discounts, images and SEO."
---

Self-hosted OpenCart is a free, open-source e-commerce platform for running your own online store, and an alternative to Shopify and BigCommerce. You get a shop front with categories, product pages, a cart and checkout, and an admin area for products, stock, orders, returns, customers, coupons, payments and shipping, with no monthly fee and no cut of your sales.

It suits small and medium shops that want their own store without WordPress. A coffee roaster, for example, could sell beans in several bag sizes, offer a monthly subscription, give regular buyers reward points and run a second store for wholesale customers with its own prices, all from one admin.

OpenCart works in over 40 languages and several currencies, and its Marketplace adds themes and extensions for payments, shipping and marketing, many of them paid. The shop front works on phones; there is no official phone app for the admin.

Cloudgate installs OpenCart and its database on a server Cloudgate provides or one you connect, creates your admin account and gives the store a secure web address. Before you open, delete the demo products, set up payments and shipping, and add your email details so customers get their order emails.
