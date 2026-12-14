---
apps:
  wordpress:
    fit: "The usual choice for a full website: pages, a blog, a shop through WooCommerce, forms and bookings through plugins. It takes more setup than Squarespace but has no limits on what you add."
    import: yes
  ghost:
    fit: "A better fit if your site is mainly a blog or newsletter. Ghost gives you a polished publication with members and paid subscriptions, but it is not a general page builder or a shop."
    import: partly
  woocommerce:
    fit: "The shop-focused choice: WordPress with WooCommerce ready, for products, a cart and checkout, orders, stock, shipping and tax, with no platform fee or cut of your sales. It takes more setup than Squarespace Commerce, and subscriptions, bookings and memberships are paid extensions."
    import: no
  joomla:
    fit: "A classic open-source website system for structured sites: articles, categories, menus and templates, with several languages and detailed user permissions built in. Its design tools are less polished than Squarespace's, there is no drag-and-drop builder in its core, and you run updates yourself."
    import: no
  drupal:
    fit: "For large, structured sites with many editors: your own content types, Views, roles and languages built in, with no plan fee. It has no drag-and-drop builder in this setup and takes much longer to learn than Squarespace, so it usually needs a developer or agency."
    import: partly
  grav:
    fit: "A light, fast choice for a small site or blog. Pages are Markdown files with no database, edited in Grav's admin panel, so the site is easy to back up and copy. It has no visual builder and far fewer themes and plugins than WordPress, and you run updates yourself."
    import: no
  classicpress:
    fit: "The familiar WordPress admin with the classic editor, in a smaller and lighter core, for business websites and blogs with no platform fee. It keeps WordPress's importer, so Squarespace's WordPress-format export can be read, but there is no drag-and-drop builder in its core, its community is much smaller, and some newer block-based plugins and themes do not work."
    import: partly
  halo:
    fit: "A blog-first website system: posts and pages in a rich-text editor, themes and plugins from a built-in app store, comments with moderation and several authors with roles, in the free GPL-3.0 community edition. It has no drag-and-drop builder, most themes, plugins and docs are in Chinese, and the online shop, phone app and automatic backups are in paid editions."
    import: no
  bludit:
    fit: "A light choice for a small website or blog with no database: write pages and posts in a visual editor, much like a word processor, or in Markdown, and pick a theme. It has no drag-and-drop builder, no shop, and far fewer themes and plugins than WordPress, and version history and one-click backups are paid Bludit PRO extras."
    import: no
  backdrop-cms:
    fit: "A full website system with no plan fee, built for non-profits, schools and small organisations: pages, news, menus, your own content types, Views and user roles built in, and lighter to run than Drupal. It has no drag-and-drop builder and far fewer themes than Squarespace or WordPress, so designs are rebuilt from a theme and layouts."
    import: partly
  instatic:
    fit: "For designers who want to shape every page themselves: a visual canvas with every screen size side by side, reusable components, a built-in CMS for posts and collections, and forms that store submissions, published as plain HTML and CSS. It has no ready-made template gallery like Squarespace's, no shop and no visitor analytics, it expects you to know classes and layout, and it is very new, at version 0.0.x."
    import: no
  microweber:
    fit: "A drag-and-drop builder that edits the page itself, with a blog and an online shop built in: cart, checkout, coupons, taxes, shipping and payments through Stripe, PayPal and others. It has far fewer polished templates than Squarespace, its documentation is thin, and a Squarespace site cannot be imported, so you rebuild each page."
    import: no
  wondercms:
    fit: "A tiny, free flat-file CMS for a simple site of a few pages: edit text right on the page, set each page's title and description for search engines, and install themes and plugins in one click, with no database to run. Its themes are far plainer than Squarespace's, it has no shop, blog or drag-and-drop layout, and one admin password rather than user accounts."
    import: no
moving: |
  Squarespace can export blog posts and pages as a WordPress-format file, which WordPress's built-in importer reads; product pages, styling and some blocks do not come across, so check each page and rebuild the shop with WooCommerce, adding products by hand or from a CSV file with its product importer. For Ghost, use the Squarespace import in Ghost's migration tools, which brings over blog posts. Joomla has no Squarespace import, so rebuild pages as articles with a menu item each. Drupal's free WordPress Migrate module can read the same WordPress-format export, with posts, pages, comments, tags and images, but it is still in alpha and usually needs a developer. Backdrop CMS can read the same WordPress-format export with its free WordPress Import add-on, though featured images and categories may need fixing by hand. Grav has no Squarespace import either: create each page in its admin panel, paste in the text and upload its images. Halo has no direct Squarespace import: pick a theme from its app store, then recreate pages and posts in its editor. Bludit has no Squarespace import: create each page or post in its admin panel, paste in the text and add the images. Keep the same page addresses or add redirects to protect your search rankings. ClassicPress keeps WordPress's importer list under Tools > Import, so the same WordPress-format export from Squarespace can be read there; check each page afterwards. Instatic cannot read that export: rebuild each page on its canvas, and add blog posts to its built-in CMS. Microweber cannot read Squarespace's export either: rebuild each page by dragging in its ready-made sections, and add your products to its shop by hand or from a CSV or Excel file. WonderCMS cannot read that export either: choose a theme, add a page for each Squarespace page, type or paste the text onto it, and upload images from its Files tab.
faq:
  - q: "Will my site look the same after moving from Squarespace?"
    a: "Not automatically. Designs do not transfer, so choose a WordPress, Ghost, Grav, Halo, Bludit, Drupal, Backdrop, Microweber or WonderCMS theme or a Joomla template close to your current look and adjust colours and fonts."
  - q: "Can I keep my domain?"
    a: "Yes. Point your domain at your new site in your domain registrar's settings, or move the domain away from Squarespace if you bought it there."
  - q: "Should I choose WordPress or ClassicPress?"
    a: "WordPress for most sites, with the block editor and the biggest choice of themes and plugins. ClassicPress if you prefer the classic editor and a smaller, lighter core, and don't need newer block-based plugins or themes."
---

Squarespace is a hosted website builder known for polished templates, used for portfolios, small business sites, blogs and online shops.

People look for an alternative when the yearly plan becomes a significant cost, when they need features Squarespace does not offer, or when they want a site they can move. Squarespace keeps you on its own hosting, and its export covers only part of a site. Self-hosted WordPress, with WooCommerce for a shop, Ghost, Joomla, Drupal, Backdrop CMS, Grav, Halo or Bludit has no platform fee, can be extended without limits, and runs on any server you choose. ClassicPress is the WordPress fork for people who prefer the classic editor, and Instatic is a very new visual builder with a built-in CMS for designers who want to lay out every page themselves. Microweber is a drag-and-drop builder with a shop built in, for people who want to edit the page itself. WonderCMS is the smallest, for a site of a few pages edited right on the page, with no database.

To choose between them by job, database and server size, see [the best self-hosted CMS for your website](../../guides/best-self-hosted-cms/).
