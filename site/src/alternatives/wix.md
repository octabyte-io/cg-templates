---
apps:
  wordpress:
    fit: "The most widely used website software, and the usual next step after Wix. You choose from thousands of themes and plugins for shops, bookings, forms and more, edit pages with the block editor, and can move the site to any host at any time."
    import: no
  woocommerce:
    fit: "The choice if you sell on Wix: WooCommerce adds products, a cart and checkout, orders, stock, shipping and tax to a WordPress site, with no platform fee or cut of your sales. Subscriptions, bookings and memberships are paid extensions, and you look after the site's updates."
    import: no
  joomla:
    fit: "A classic open-source website system with no monthly plan: articles in categories, menus, templates and thousands of extensions, with multilingual sites and detailed user permissions built in, no plugins needed. There is no drag-and-drop page builder in its core, so there is more to learn than in Wix, and you run updates yourself."
    import: no
  drupal:
    fit: "For bigger sites rather than the typical Wix site: your own content types, lists built with Views, detailed roles and several languages built in, with no plan fee. There is no drag-and-drop builder in this setup and far more to learn than Wix, so many Drupal sites are built by a developer or agency."
    import: no
  grav:
    fit: "A lighter choice for a small site or blog: pages are Markdown files with no database, so the site is fast, quick to back up and easy to copy. You write in a Markdown editor in its admin panel rather than dragging blocks onto a page, and it has far fewer themes and plugins than WordPress."
    import: no
  classicpress:
    fit: "The familiar WordPress admin with the classic editor, in a smaller and lighter core, for business websites and blogs with no monthly plan. There is no drag-and-drop page builder in its core, its community is much smaller than WordPress's, and some newer WordPress plugins and themes, especially ones built for blocks, do not work."
    import: no
  halo:
    fit: "Suits a blog or personal site more than a Wix-style business site: posts and pages in a rich-text editor, themes and plugins from a built-in app store, and comments with moderation, free under GPL-3.0. There is no drag-and-drop builder, most themes and docs are in Chinese, and the shop, phone app and automatic backups are paid editions."
    import: no
  silex:
    fit: "For designers rather than typical Wix owners: drag blocks onto a canvas, style them with layout, typography and colour panels, and publish plain HTML and CSS that you can host anywhere, while a Wix site cannot be exported at all. It expects you to understand boxes, classes and Flexbox, and it has no shop, bookings or built-in form handling."
    import: no
  bludit:
    fit: "A light choice for a small website or blog with no database: write pages and posts in a visual editor, much like a word processor, or in Markdown, and pick a theme. Unlike Wix it has no drag-and-drop page builder and no shop, it has far fewer themes and plugins than WordPress, and version history and one-click backups are paid Bludit PRO extras."
    import: no
  backdrop-cms:
    fit: "An easy-to-run website system with no monthly plan, aimed at non-profits, schools and small organisations: pages, news posts, menus, content types, Views and user roles built in. Like Drupal, which it grew out of, it has no drag-and-drop builder and fewer themes than WordPress, so there is more to learn than in Wix."
    import: no
  instatic:
    fit: "For designers who want more control than Wix gives: design on a visual canvas with every screen size side by side, reuse components, manage posts and collections in a built-in CMS, and publish plain HTML and CSS you can host anywhere. It expects you to know classes, Flexbox and Grid, has no shop, app market or visitor analytics, and is very new, at version 0.0.x."
    import: no
  microweber:
    fit: "The closest to the way Wix works: you edit the real page, clicking text to change it and dragging ready-made sections, pictures and modules into place, with a shop, blog, contact forms and a multilanguage module built in. It has far fewer templates and add-ons than Wix, some layouts in its bundled theme belong to a premium version, and a Wix site cannot be imported, so you rebuild your pages."
    import: no
  wondercms:
    fit: "The smallest choice here, for a site of a few pages: sign in and type straight onto the page, add pages and subpages from a settings panel, and install themes and plugins in one click. There is no database; the whole site lives in one small file, so moving host means copying the files. Unlike Wix it has no drag-and-drop layout, shop, blog or app market, and one admin password rather than user accounts."
    import: no
moving: |
  Wix has no export to other website builders, so pages are rebuilt in WordPress. Pick a theme with a similar layout, copy your text and images across page by page, and recreate forms with a form plugin. Blog posts can be brought over from Wix's RSS feed with WordPress's RSS importer. If you sell on Wix, set up WooCommerce and add your products again, or bring them in from a CSV file with its product importer. Keep the same page addresses where you can, or add redirects, so search rankings carry over. If you choose Joomla instead, rebuild each page as an article, add a menu item for it, and set up Joomla's built-in languages if the site is multilingual. With Drupal, plan the content types first, such as pages, news and events, then rebuild each page as content of the right type; this is usually a job for a developer. Backdrop CMS works much the same way: add each page or news post, place blocks with its layouts, and build menus to match your old navigation. Grav has no Wix import either: create each page in its admin panel, paste in your text, upload the page's images, and pick a theme close to your old layout. Bludit works the same way, but you write in its visual editor rather than Markdown. In Halo, choose a theme from its app store, then rebuild your pages and posts in its editor and set up the menus. Silex has no Wix import either: rebuild each page on its canvas, and connect a form service such as Formspree for contact forms. In ClassicPress, rebuild each page in its classic editor, copying the text and images across, and pick a theme that still supports the classic editor. Instatic has no Wix import either: rebuild each page on its canvas, turn shared parts such as the header into components, and recreate forms with its built-in form block, whose submissions you read in the admin. Microweber has no Wix import either: start from its bundled theme, rebuild each page by dragging in sections and typing over the sample text, and add your products to its built-in shop. WonderCMS has no Wix import either: pick a theme from its one-click list, add a page for each Wix page and type or paste your text straight onto it. Sign in with the password its new home page shows, change it and the secret login address, then replace that home page text.
faq:
  - q: "Is WordPress harder to use than Wix?"
    a: "A little. The block editor is drag-and-drop like Wix, but you also choose a theme and plugins and keep them up to date. Cloudgate handles the server and installation."
  - q: "Can I build an online shop on WordPress?"
    a: "Yes. WooCommerce, a free plugin, turns WordPress into a full shop with products, a cart and payments. Cloudgate also has a WooCommerce template with WordPress and the shop plugin ready."
  - q: "Should I choose WordPress, Joomla or Drupal?"
    a: "WordPress for most sites, because it is easier to start with and has the most themes and plugins. Choose Joomla if your site needs several languages or detailed user permissions, which it has built in. Choose Drupal for a large, structured site with many editors, such as a university or council, usually built by a developer or agency."
  - q: "Should I choose Grav or Bludit for a small site?"
    a: "Both need no database, so a small site or blog is fast and easy to back up, but neither has a drag-and-drop builder, and both have fewer themes and plugins than WordPress. Choose Bludit if you want to write in a visual editor like a word processor; choose Grav if you are happy writing in Markdown, since its own visual editor is a paid add-on."
  - q: "Is Silex a good Wix alternative?"
    a: "Only if you are comfortable with web design. Silex is a drag-and-drop designer that publishes plain HTML and CSS, but it expects you to know boxes, classes and Flexbox, and has no shop or bookings."
  - q: "Which one edits pages most like Wix?"
    a: "Microweber. You click text on the page to change it and drag sections and pictures into place, and a shop is built in. It has far fewer templates and add-ons than Wix or WordPress."
  - q: "What is the simplest Wix alternative for a site of a few pages?"
    a: "WonderCMS. It needs no database, you edit text right on the page, and themes and plugins install in one click. It has no drag-and-drop layout, shop or built-in blog, and one admin password, so it suits a personal or small business site of a few pages."
  - q: "Should I choose WordPress or ClassicPress?"
    a: "WordPress for most sites, with the block editor and the biggest choice of themes and plugins. ClassicPress if you prefer the classic editor and a smaller, lighter core, and don't need newer block-based plugins or themes."
---

Wix is a hosted website builder: you pick a template, drag elements onto the page and Wix runs the site, with add-ons for shops, bookings and blogs.

People look for an alternative when the monthly plan gets expensive, especially once they need a custom domain without Wix ads, a shop or more storage. The bigger concern is lock-in: a Wix site cannot be exported, so leaving later means rebuilding it. And you can only use the features and apps Wix offers. Self-hosted WordPress, with WooCommerce for a shop, has no platform fee, works with any theme or plugin, and can be moved to another host whenever you like. Joomla and Drupal are options for sites in several languages, Drupal for large, structured sites with many editors, Backdrop CMS for small organisations that want structured content with less to run, Grav and Bludit lighter ones for small sites with no database, Grav written in Markdown and Bludit in a visual editor, Halo suits a blog or personal site, and Silex is a visual designer for people who know web design, publishing plain HTML and CSS you can host anywhere. ClassicPress is the WordPress fork for people who prefer the classic editor. Microweber is the closest to Wix's own editing, with drag-and-drop on the page and a shop built in. Instatic is a very new visual builder with a built-in CMS, for designers who want Webflow-style control. WonderCMS is the smallest of all, for a site of a few pages you edit right on the page, with no database.

To compare WordPress, Joomla, Drupal, Grav, Microweber and the other self-hosted CMSs by job, database and server size, see [the best self-hosted CMS for your website](../../guides/best-self-hosted-cms/).
