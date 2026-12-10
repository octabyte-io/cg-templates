---
tagline: Drag-and-drop website builder with a shop, on your own server.
category: websites
alternativeTo: [wix, squarespace, shopify]
ease: easy
easeNote: Your site starts with a ready-made theme and sample pages; you sign in at /admin and replace the sample text, pictures and products with your own. On the very first start the drag-and-drop editor needs about a minute to get ready.
license: MIT
goodFor: Small businesses that want Wix-style drag-and-drop editing and a small shop
features:
  - title: Edit the page itself
    text: Click any text on your site to change it, and drag pictures, videos and sections into place while you see the real page.
  - title: Start from ready-made sections
    text: Drop in headers, galleries, price lists, testimonials, contact blocks and footers, then fill them with your own words.
  - title: Sell online
    text: Products with photos and prices, a cart and checkout, orders, customers, invoices, coupons and taxes are built in.
  - title: Take payments your way
    text: Accept cards through Stripe, PayPal or Mollie, or offer bank transfer and pay on delivery, with shipping by country or pickup.
  - title: Blog and pages in one place
    text: Write pages, blog posts and products in one admin, sort them into categories and set each one's search title and description.
  - title: Forms, newsletter and comments
    text: Add contact forms, a newsletter sign-up, comments and a cookie notice without extra plugins.
  - title: Reach more languages
    text: Turn on the multilanguage module to publish your site in several languages.
switching:
  gain:
    - No monthly plan and no platform fee on your sales
    - Your site, customers and orders stay on your own server
    - Free, open-source software you can move to any host
    - Wix-style editing on the page itself, with a shop included
  different:
    - Far fewer themes and add-ons than Wix, Squarespace or Shopify
    - Some layouts in the bundled theme are for its paid premium version
    - Your Wix or Squarespace site does not move across; you rebuild it
    - You look after updates, which Microweber installs from its own admin
faq:
  - q: Is Microweber free?
    a: Yes, Microweber is free and open source under the MIT licence, with no plan fee and no cut of your sales. You pay only for your server and your payment provider's card fees. Some layouts in the bundled theme belong to its paid premium version.
  - q: Is Microweber a good alternative to Wix?
    a: Yes, if you like editing your site by clicking and dragging on the page, as in Wix, and want to own it. Microweber has far fewer designs and add-ons than Wix, and a Wix site cannot be imported, so you rebuild your pages in it.
  - q: Can I sell products with Microweber?
    a: Yes, Microweber has an online shop built in, with products, a cart and checkout, orders, customers, coupons and taxes. It takes payments through Stripe, PayPal, Mollie and others, or by bank transfer or pay on delivery.
  - q: How do I sign in to Microweber the first time?
    a: Open your site's address with /admin at the end and sign in as admin, or with the admin email you entered at setup, using the password Cloudgate generated and shows you. Your site is already installed with a theme and sample pages, so there is no setup wizard. On the very first start, Cloudgate builds the scripts of the drag-and-drop editor in about a minute, and Live Edit (/admin/live-edit) may show "Loading..." until they are ready; the rest of the admin works straight away.
  - q: Can I move my WordPress or Shopify content into Microweber?
    a: Partly. Microweber's import tool reads WordPress export files, Shopify product feeds and CSV or Excel files, so posts and products can come across, but the design does not. There is no import from Wix or Squarespace.
  - q: How do I back up self-hosted Microweber?
    a: "Back up its two volumes: the site files (microweber-files), which hold Microweber itself, your themes, settings and uploaded pictures, and the MariaDB database (microweber-db-data) with your pages, products and orders. Keep a copy of the stack's variables, including DB_PASSWORD and ADMIN_PASSWORD. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
  - q: What server size do I need for Microweber?
    a: Cloudgate runs Microweber on a medium server with 2 GB of memory, together with its MariaDB database; the project publishes no memory figure of its own. You can move to a bigger server later as your traffic grows.
screenshots:
  - src: screenshots/shop.webp
    alt: "The Shop page of a Microweber website for a fictional skincare brand, with a menu of Home, Blog, Shop and Contact us, a cart icon, three products in a grid with photos and prices (Amber Body Serum $32.00, Cedar & Sage Beard Oil $18.50, Rosehip Face Oil $24.00) and a sidebar with search, categories and tags"
    caption: "The shop your customers see, from the bundled theme, with your products and prices."
  - src: screenshots/product-editor.webp
    alt: "The Microweber admin editing the product Amber Body Serum, with tabs for details, custom fields, SEO and advanced settings, a description editor, product photos, a published switch, category boxes for Face care and Body care, tags, and Live Edit and Save buttons"
    caption: "Adding a product: title, description, photos, categories and its search settings."
  - src: screenshots/products.webp
    alt: "The Microweber admin products list, with a search box, a New Product button, an Export button and three skincare products, each with a photo, category, price and a green Published label"
    caption: "Every product at a glance, with its price and whether it is published."
  - src: screenshots/home.webp
    alt: "The home page of the bundled Microweber theme, with a full-width desert sunset photo, the placeholder heading Describe your company and a Call to action button"
    caption: "The theme's sample home page, ready for your own words and pictures."
---

Self-hosted Microweber is a free, open-source drag-and-drop website builder and CMS with an online shop built in, an alternative to Wix, Squarespace and Shopify that runs on your own server. You build pages by dragging ready-made sections into place and clicking any text to change it, while you see the real page, and you manage pages, blog posts, products and orders from one admin.

The shop is part of the core: products with photos and prices, a cart and checkout, coupons, taxes, shipping by country, and payments through Stripe, PayPal, Mollie, bank transfer or pay on delivery. A small skincare brand, for example, could build its home page and blog, list a dozen products and take orders, without a monthly plan or a fee on each sale.

Microweber also has contact forms, a newsletter sign-up, comments and a multilanguage module, and its import tool reads WordPress export files and CSV or Excel product lists. It has far fewer themes and add-ons than the big paid builders.

Cloudgate installs Microweber on a server Cloudgate provides or one you connect, with its database and a secure web address, and sets it up with a ready-made theme and sample pages. Sign in at /admin and start replacing the sample content with your own.
