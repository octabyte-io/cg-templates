---
tagline: A tiny self-hosted website you edit right on the page, no database.
category: websites
alternativeTo: [wix, squarespace]
ease: easy
easeNote: Open your site's address, sign in straight away with the password shown on the home page, then change that password and the secret login address.
license: MIT
goodFor: A simple website of a few pages that you edit on the page itself, with no database to run
features:
  - title: Edit text on the page itself
    text: Sign in and type straight into your pages as visitors see them; changes save on their own.
  - title: Build a menu of pages
    text: Add pages and subpages, reorder the menu, hide a page or make it private, and choose your home page.
  - title: Set each page's search details
    text: Give every page its own title, keywords and description for search engines and social sharing.
  - title: Install themes and plugins in one click
    text: Choose from 30 themes and 35 plugins in the official list, such as a rich text editor, or add your own by web address.
  - title: Upload pictures and files
    text: Add images, documents, audio and video from the Files tab and use them on your pages.
  - title: Update and back up in one click
    text: Update WonderCMS from its settings, and download a zip of the whole site to your computer whenever you like.
  - title: Keep your visitors private
    text: WonderCMS adds no tracking and no "powered by" links, and sets a cookie only for you as the admin.
switching:
  gain:
    - No monthly plan; WonderCMS is free and you pay only for the server
    - Your whole site is a few files on your own server, easy to copy, back up or move
    - No tracking or platform branding on your pages
    - Editing is as simple as typing on the page you want to change
  different:
    - No drag-and-drop layout editor; the design comes from the theme you choose
    - One admin password, with no separate accounts or roles for other people
    - No built-in blog, shop, forms or multiple languages; some plugins add a few of these
    - There is no importer from Wix or Squarespace, so you copy your text and pictures across by hand
faq:
  - q: Is WonderCMS free?
    a: Yes, WonderCMS is free and open source under the MIT licence, with no paid edition. Self-hosting it costs only your server.
  - q: Is WonderCMS a good alternative to Wix or Squarespace?
    a: Yes, for a small website of a few pages that you want to own with no monthly plan. WonderCMS is far simpler than Wix or Squarespace, with no drag-and-drop layout editor, no app market and no online shop, so it suits people who pick a theme and just change the words and pictures.
  - q: How do I sign in to WonderCMS the first time?
    a: "There is no default password: the first time your site is opened, WonderCMS creates a random password and shows it on the public home page with a login link to /loginURL. Anyone who visits before you can see it, so sign in straight after setup, then change the password and the login address in Settings > Security and check the password no longer shows on your home page."
  - q: Should I choose WonderCMS, Bludit or Grav?
    a: Choose WonderCMS for the smallest possible site, edited on the page itself with one password and no blog. Bludit and Grav also need no database but have a full admin panel, a blog and separate user accounts; Bludit has a visual editor and Grav uses Markdown.
  - q: Can more than one person edit a WonderCMS site?
    a: Not with their own accounts. WonderCMS has one admin password and no user roles, so anyone who edits the site shares that password.
  - q: How do I back up self-hosted WonderCMS?
    a: "Back up WonderCMS's one volume (wondercms-html), which holds the site's single data file with your pages, menu and settings, plus your uploads, themes and plugins. WonderCMS can also download a zip of the site from its settings. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
  - q: Do I need to know how to code to use WonderCMS?
    a: No. In WonderCMS you click on the text you want to change and type, and you add pages, themes and plugins from the settings panel. Changing a theme's design beyond what it offers does need some web design knowledge.
screenshots:
  - src: screenshots/editor.webp
    alt: "WonderCMS editing the home page of a bakery website on the blue Sky theme: the content block has a dashed edit outline and a pencil icon around the heading 'Fresh bread, every morning', an introduction, a 'This week' list and a 'Find the shop' button, with Settings and logout buttons at the top right"
    caption: "Editing the home page by typing on the page itself."
  - src: screenshots/website.webp
    alt: "The public bakery website as a visitor sees it on WonderCMS's Sky theme: a centred menu with Home, Menu and Visit us, the heading 'Fresh bread, every morning', text, a list and a button"
    caption: "The same page as your visitors see it."
  - src: screenshots/menu-settings.webp
    alt: "The WonderCMS Settings panel on its Menu tab: the website title, an Add page button, the Home, Menu and Visit us pages with visibility, reorder, public or private, add subpage and delete buttons, and a selector for the page to show as the home page, with tabs for Current page, Menu, Files, Themes, Plugins and Security"
    caption: "Adding, ordering and hiding pages in the menu."
  - src: screenshots/page-settings.webp
    alt: "The WonderCMS Settings panel on its Current page tab, with fields for the page title, page keywords and page description, a Delete page button, and WonderCMS 3.7.2 in the footer"
    caption: "Setting a page's title and description for search engines."
---

Self-hosted WonderCMS is a free, open-source flat-file CMS for simple websites, and a self-hosted alternative to Wix and Squarespace for a site of a few pages. It has no database: your pages, menu and settings live in one small file on your own server, so the site is light and easy to copy or move.

You edit by signing in and typing on the page itself, the way your visitors see it. A settings panel adds pages and subpages, sets each page's title and description for search engines, uploads pictures, and installs themes and plugins in one click. A bakery, for example, could keep its opening hours, this week's bakes and directions on three pages, and change the week's list in a minute from a phone's browser.

WonderCMS is deliberately small: one admin password, no blog, shop or drag-and-drop layout editor. Its theme list, plugins and updates download from the internet, and it works in any browser; there is no app.

Cloudgate installs WonderCMS on a server Cloudgate provides or one you connect, and gives it a secure web address. The first visit shows a generated password on the home page, so sign in at once and change it and the login address.
