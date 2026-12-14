---
title: Best self-hosted CMS for websites compared
h1: The best self-hosted CMS for your website
description: "WordPress, Joomla, Drupal, TYPO3, Grav, Ghost and more compared: the best self-hosted, open-source CMS for your website, by job, database and server size."
lede: "The best self-hosted CMS depends on the website: WordPress for most sites, with the widest choice of themes and plugins, Joomla for several languages and members' areas, and Drupal or TYPO3 for large sites with many editors. Grav suits a small site with no database, and Ghost a blog with a paid newsletter. Every app here is open source and runs on your own server, and Cloudgate can set it up for you."
checked: 2026-12
columns:
  api: How editors work
  data: Content stored in
apps:
  - id: wordpress
    api: Visual block editor, with themes and plugins
    data: MariaDB in Cloudgate's setup (MySQL also supported)
    note: "WordPress suits almost any website, blog or shop, with the widest choice of themes, plugins and people who can help. It is open source under the GPL and starts on a small server with 1 GB of memory."
  - id: classicpress
    api: Classic editor, with no blocks
    data: MariaDB
    note: "ClassicPress is a WordPress fork that keeps the classic editor and leaves out blocks. Most themes and plugins made for WordPress 6.2 or earlier work if they do not need blocks, and its volunteer community is smaller."
  - id: joomla
    api: Visual editor, with articles, menus and modules
    data: MariaDB in Cloudgate's setup (MySQL and PostgreSQL also supported)
    note: "Joomla has more than 70 languages, detailed user permissions and members-only pages built in, with no add-on. It has no drag-and-drop page builder of its own and takes longer to learn than WordPress."
  - id: drupal
    api: Visual editor, with your own content types
    data: PostgreSQL in Cloudgate's setup (MySQL, MariaDB and SQLite also supported)
    note: "Drupal suits large, structured sites, such as a university or council, with custom content types, Views, roles and translation built in. Many Drupal sites are built and looked after by a developer or agency."
  - id: typo3
    api: Content blocks in a page tree, with workspaces
    data: MariaDB
    note: "TYPO3 runs large, multilingual sites with many editors, and several sites from one installation, with drafts that someone approves in a workspace. A developer or agency usually builds the design first."
  - id: grav
    api: Markdown in an admin panel
    data: Files on the server, with no database
    note: "Grav keeps every page as a text file, so a backup is one zip file and it runs on the smallest server. It is MIT-licensed; the Grav team sells optional premium plugins, such as a visual editor."
  - id: ghost
    api: Writing editor, for posts and newsletters
    data: MySQL
    note: "Ghost is a blog and newsletter platform with free and paid memberships through your own Stripe account. It needs an email sending service, and starts on a small server with 1 GB of memory."
  - id: microweber
    api: Drag and drop on the page
    data: MariaDB
    note: "Microweber lets you build pages by dragging sections into place, like Wix, and has an online shop built in. It has far fewer themes and add-ons than the big builders, and Cloudgate runs it with 2 GB of memory."
  - id: opencms
    api: On the page, with a publish step
    data: MariaDB in Cloudgate's setup
    note: "OpenCms runs many websites in several languages from one installation, with editing right on the page and a publish step. It runs on Java and needs about 4 GB of memory."
faq:
  - q: What is the best self-hosted CMS?
    a: "For most websites, WordPress: it is open source, starts on a small server and has the widest choice of themes, plugins and people who can help. Choose Joomla for a site in several languages with members' areas, Drupal or TYPO3 for a large site with many editors, Grav for a small site with no database, and Ghost for a blog with a paid newsletter."
  - q: What is the best open-source CMS?
    a: "Every CMS in this guide is open source. WordPress, ClassicPress, Joomla, Drupal and TYPO3 are under the GPL version 2 or later, Grav, Ghost and Microweber under the MIT licence, and OpenCms under the LGPL version 2.1 or later. The best one is the one that fits your site: see the list of jobs above."
  - q: What is the best self-hosted alternative to WordPress?
    a: "ClassicPress if you want the WordPress admin and the classic editor without blocks. Joomla if you need several languages and detailed permissions built in, Drupal for large and structured sites, Grav for a light site with no database, and Ghost if your site is mostly a blog and newsletter."
  - q: Which self-hosted CMS needs no database?
    a: "Grav keeps every page as a plain text file on the server, so there is no database to run, and a backup is one zip file. Bludit and WonderCMS, also in the catalogue, work the same way for simpler sites."
  - q: Which self-hosted CMS has a drag-and-drop editor?
    a: "Microweber lets you build pages by dragging sections into place and clicking any text to change it, and OpenCms lets editors drag images and other elements into the page. WordPress builds pages from blocks in its editor. Joomla, Drupal and Grav have no drag-and-drop page builder of their own."
  - q: What is the difference between a website CMS and a headless CMS?
    a: "A website CMS, such as WordPress or Joomla, stores your content and also builds the pages your visitors see, using a theme. A headless CMS only stores and manages the content, and a developer builds the website or app that fetches it through an API. For that, see the guide to the best self-hosted headless CMS."
  - q: Why are Craft CMS and Statamic not in the catalogue?
    a: "The catalogue lists apps that run from a ready-made container image. Craft CMS is installed by creating a project of your own with Composer, and its docs recommend DDEV for that; Statamic is a Laravel application, or a Composer package added to one. A developer builds and maintains either project."
  - q: What server do I need for a self-hosted CMS?
    a: "Grav runs on the smallest server. WordPress, ClassicPress, Joomla, Drupal, TYPO3 and Ghost start on a small server with 1 GB of memory, together with their database. Cloudgate runs Microweber with 2 GB, and OpenCms needs about 4 GB. Move to a bigger server as traffic and plugins grow."
sources:
  - title: "WordPress: Requirements"
    url: https://wordpress.org/about/requirements/
  - title: "ClassicPress"
    url: https://www.classicpress.net/
  - title: "Joomla Manual: Technical requirements"
    url: https://manual.joomla.org/docs/next/get-started/technical-requirements/
  - title: "Drupal: Database server requirements"
    url: https://www.drupal.org/docs/getting-started/system-requirements/database-server-requirements
  - title: "TYPO3: Version 13 releases and support"
    url: https://get.typo3.org/version/13
  - title: "Grav documentation: What is Grav?"
    url: https://learn.getgrav.org/17/basics/what-is-grav
  - title: "Ghost documentation: Supported databases"
    url: https://docs.ghost.org/faq/supported-databases
  - title: "Ghost documentation: Hosting"
    url: https://docs.ghost.org/hosting
  - title: "Microweber repository"
    url: https://github.com/microweber/microweber
  - title: "OpenCms"
    url: https://www.opencms.org/en/
  - title: "Craft CMS documentation: Installation"
    url: https://craftcms.com/docs/5.x/install.html
  - title: "Statamic documentation: Install into an existing Laravel application"
    url: https://statamic.dev/getting-started/installing/laravel
---

## What is a self-hosted CMS?

A CMS (content management system) is the software behind a website: editors write pages, posts and news in the browser, upload images, and the CMS builds the pages visitors see from a theme or template. WordPress, Joomla and Drupal are the best-known examples.

Self-hosted means the CMS runs on a server you control instead of on a hosted website builder. Your pages, members and form entries stay on that server, there is no monthly plan or locked feature, and you can move the site to another host at any time; you pay for the server and keep the CMS up to date. That is why many people look for a self-hosted alternative to [Wix](/alternatives/wix/) or [Squarespace](/alternatives/squarespace/), and larger organisations for one to [Sitecore](/alternatives/sitecore/) or [Acquia](/alternatives/acquia/) hosting.

## How to choose a self-hosted CMS

- **Who builds the site.** [WordPress](/templates/wordpress/), [ClassicPress](/templates/classicpress/), [Grav](/templates/grav/), [Ghost](/templates/ghost/) and [Microweber](/templates/microweber/) can be set up without a developer, starting from a ready-made theme. [Drupal](/templates/drupal/), [TYPO3](/templates/typo3/) and [OpenCms](/templates/opencms/) are usually built by a developer or agency, and editors then work without code.
- **How editors work.** WordPress builds pages from blocks, ClassicPress keeps the classic editor, Microweber has drag and drop on the page, OpenCms lets editors edit right on the page, and Grav uses Markdown in an admin panel.
- **Languages and permissions.** [Joomla](/templates/joomla/), Drupal, TYPO3 and OpenCms have several languages and detailed editor permissions built in. WordPress needs a plugin for translations.
- **Where the content lives.** Most of these CMSs keep content in a MariaDB, MySQL or PostgreSQL database; Grav keeps it in files with no database. That decides [what you back up](/guides/backup-and-restore/).
- **Server size.** Grav runs on the smallest server, and most of the others on a small one with 1 GB of memory. Microweber runs with 2 GB in Cloudgate, and OpenCms needs about 4 GB.
- **The licence.** Every CMS here is open source and free to run. Grav sells optional premium plugins, OpenCms's maker sells a paid add-on for server clustering and directory sign-in, and some themes and plugins from other makers are paid.

## Which CMS fits which job

- **A business website, blog or shop, with the most choice:** WordPress, with thousands of themes and plugins and WooCommerce for selling. See [WordPress vs Wix](/compare/wordpress-vs-wix/).
- **The WordPress admin without the block editor:** ClassicPress. See [ClassicPress vs Wix](/compare/classicpress-vs-wix/).
- **A club, company or community site in several languages, with a members' area:** Joomla. See [Joomla vs Wix](/compare/joomla-vs-wix/).
- **A large, structured site with many kinds of content:** Drupal, with content types, Views and roles. See [Drupal vs Acquia](/compare/drupal-vs-acquia/).
- **A large multilingual site, or several sites, with approval before publishing:** TYPO3 with its workspaces ([TYPO3 vs Sitecore](/compare/typo3-vs-sitecore/)), or OpenCms with editing on the page and a publish step ([OpenCms vs Sitecore](/compare/opencms-vs-sitecore/)).
- **A small, fast site with no database:** Grav. See [Grav vs Squarespace](/compare/grav-vs-squarespace/).
- **A blog with a newsletter and paid members:** Ghost. See [Ghost vs Substack](/compare/ghost-vs-substack/).
- **Wix-style drag and drop, with a small shop:** Microweber. See [Microweber vs Wix](/compare/microweber-vs-wix/).

## More website CMSs in the catalogue

The catalogue has more CMSs for narrower jobs. [Backdrop CMS](/templates/backdrop-cms/) is a maintained fork of Drupal 7 for small organisations and former Drupal 7 sites, and [Plone](/templates/plone/) serves websites and intranets with many editors and approval workflows. [Bludit](/templates/bludit/) and [WonderCMS](/templates/wondercms/) are flat-file CMSs, like Grav, for simple sites, and [Halo](/templates/halo/) is a website and blog builder with themes and plugins. [WriteFreely](/templates/writefreely/) is a minimal blog that Mastodon readers can follow, and [Winter CMS](/templates/winter-cms/) is a Laravel CMS for agency-built sites, the community fork of October CMS.

If your website or app is built by a developer and only needs the content through an API, a headless CMS is the better fit: see [the best self-hosted headless CMS](/guides/best-self-hosted-headless-cms/), which also covers CMSs such as [CrafterCMS](/templates/crafter-cms/) and [dotCMS](/templates/dotcms/) that combine visual page editing with an API.

## Why Craft CMS and Statamic are not listed

Craft CMS and Statamic are popular CMSs, but this catalogue lists apps that run from a ready-made container image, and each of the two is instead built into a project of your own:

- **Craft CMS** is installed by creating a project from its starter with Composer, and its documentation recommends DDEV, a Docker-based development environment, for that.
- **Statamic** is a Laravel application; you start a new Statamic site or add it to an existing Laravel project with Composer.

If one of them is your choice, plan for a developer to build and maintain the project. For a free, open-source Laravel CMS that does run from a container image, see [Winter CMS](/templates/winter-cms/) and the [Craft CMS alternatives](/alternatives/craft-cms/).
