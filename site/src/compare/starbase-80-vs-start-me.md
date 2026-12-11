---
app: starbase-80
vs: start-me
vsUrl: https://start.me
title: "Starbase 80 vs start.me: price, setup, privacy"
description: "Starbase 80 vs start.me: Starbase 80 is a free, open-source page of app icons on your own server, set up in one file; start.me is hosted, with ads on free."
lede: "Starbase 80 or start.me comes down to how simple you want the page: Starbase 80 is a free, open-source page of app icons on your own server, set up once in one settings file, while start.me is a hosted start page with personal pages, widgets and ads on its free plan. Starbase 80 suits people and small teams who want a clean, fast page of links left alone. start.me suits people who want their own pages, RSS and notes, bookmark import and a browser extension."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid plan; you pay only for the server"
    vs: "Free with ads and up to 3 pages; PRO $26 a year; Team $25 a month billed yearly"
  - label: Hosting
    app: "On your own server, as a static page with no database"
    vs: "start.me's own cloud service"
  - label: Source code
    app: "Open source, MIT"
    vs: "Proprietary"
  - label: Editing
    app: "One config.json settings file, then a restart; no editor in the browser"
    vs: "Click and drag in the browser"
  - label: Sign-in
    app: "None; anyone with the address sees the page"
    vs: "A start.me account; Team adds SAML single sign-on"
  - label: What is on the page
    app: "App icons with a name and short description, in categories; no search, status or widgets"
    vs: "Bookmarks, RSS feeds, notes and other widgets"
  - label: Phones and devices
    app: "Works in any browser; can be pinned to an iPhone home screen"
    vs: "Pages sync across browsers and devices; phone apps save links to an Inbox"
  - label: Extension and import
    app: "No browser extension and no import"
    vs: "Extensions for Chrome, Edge and Firefox; imports bookmark files and browser bookmarks"
chooseApp:
  - "You want one clean page of app icons, set up once and left alone, with nothing running in the browser."
  - "You want no ads, no account and no fee, at your own web address."
  - "You want icons that look right in both light and dark mode, picked by app name."
  - "You want the lightest option: a static page with no database that fits on the smallest server."
  - "You want an MIT-licensed page you can read and change."
chooseVs:
  - "You want each person to build their own pages by clicking, without editing a file."
  - "Your links are private: Starbase 80 has no sign-in, while start.me pages sit behind an account."
  - "You want RSS feeds, notes or other widgets next to your links, which Starbase 80 does not have."
  - "You have many bookmarks to bring in: start.me imports bookmark files and your browser's bookmarks."
  - "You want a browser extension that saves links as you browse and sets your new tab page."
moving: "Starbase 80 has no import, so you type your links into its config.json settings file once. List the links on each start.me page you want to keep, then replace the sample categories in the file with your own: a category for each start.me page or widget group, and a link for each bookmark with its name, web address, a few words of description and an icon, which for most apps is just the app's name. Restart the app and the page is rebuilt in a few seconds. start.me's RSS feeds, notes and personal pages have no match in Starbase 80, and anything on the page is visible to anyone with the address, so leave private links out. Set the Starbase 80 address as your browser's home page."
faq:
  - q: Is Starbase 80 better than start.me?
    a: "Starbase 80 is better than start.me for people and small teams who want one clean, fast page of app icons on their own server, with no ads, no account and almost no upkeep. start.me is better for people who want their own pages, a sign-in, RSS and notes widgets, a browser extension and bookmark import."
  - q: Is Starbase 80 free?
    a: "Yes. Starbase 80 is free and open source under the MIT licence, with no paid plan, while start.me's free plan shows ads and allows up to three pages. To run Starbase 80 you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does start.me cost compared with Starbase 80?
    a: "As of November 2026, start.me is free with ads for up to three pages, start.me PRO costs $26 a year, and the start.me Team plan costs $25 a month billed yearly or $30 billed monthly. Starbase 80 has no licence fee; you pay only for the smallest server, which it can share with other apps."
  - q: Can I import my start.me bookmarks into Starbase 80?
    a: "No. Starbase 80 has no import from start.me or from browser bookmarks. You type each link into Starbase 80's config.json settings file once, with its name, web address, description and icon."
  - q: Does Starbase 80 have a login like start.me?
    a: "No. Starbase 80 has no sign-in, so anyone with its address sees the page, while start.me pages sit behind a start.me account. Keep private details off a Starbase 80 page, and keep its address to yourself if the links themselves are private."
  - q: Can Starbase 80 show whether my apps are up?
    a: "No. Starbase 80 only shows links and does not connect to your apps, so it has no status dots or live figures. start.me's widgets are for bookmarks, RSS feeds and notes rather than app status; for live status on your own server, Homer, Homepage or Dashy fit better."
sources:
  - title: start.me pricing
    url: https://start.me/pricing
  - title: start.me Teams introduction
    url: https://support.start.me/en/articles/9182879-introduction-to-teams
  - title: Import bookmarks into start.me
    url: https://support.start.me/en/articles/9182856-import-bookmarks-into-start-me
  - title: start.me New tab page extension
    url: https://support.start.me/hc/en-us/articles/360017846280-Extension-New-tab-page-by-start-me
  - title: Starbase 80 on GitHub
    url: https://github.com/notclickable-jordan/starbase-80
  - title: Starbase 80 licence
    url: https://github.com/notclickable-jordan/starbase-80/blob/main/license
  - title: Starbase 80 live demo
    url: https://notclickable-jordan.github.io/starbase-80/
---

### Starbase 80 and start.me pricing

As of November 2026, start.me has four plans:

- **Free**: $0, with up to three start pages, basic widgets and ads.
- **PRO**: $26 a year for one person, with unlimited pages and no ads.
- **Team**: $25 a month billed yearly, or $30 billed monthly, with 10 PRO licences, team pages, your own subdomain and SAML single sign-on.
- **Enterprise**: no published price; you ask start.me's sales team for a quote.

Starbase 80 has no plans and no paid features. It is free under the MIT licence. It is a static page with no database: it needs about 200 MB of memory for a few seconds while it builds the page at start, then almost nothing, so it fits on the smallest server and can share it with other apps.

### One settings file instead of an editor

start.me is edited in the browser: you drag bookmarks between groups, add widgets and build several pages.

Starbase 80 has no editor. You list your categories and links in one short config.json file, and for each link give a name, a web address, a few words of description and an icon. Then you restart the app, and it builds a plain HTML page from the file in a few seconds. You can mark a link hidden to take it off the page without deleting it, and choose whether links open in a new tab.

### Icons, light and dark mode

Starbase 80 is mostly about looking clean. Type an app's name, such as nextcloud or jellyfin, and it uses that app's icon from Dashboard Icons or selfh.st icons; you can also use Material Design icons in your own colour or your own images. The page follows each visitor's light or dark setting, or you can force one, and since version 1.6.7 a link can show a different icon in each mode. You can set your own page title, logo and background colours, and put panels around a category. Icons picked by name load from a public icon server in the visitor's browser.

### Sign-in and privacy

start.me pages belong to a start.me account, and the Team plan adds SAML single sign-on. Starbase 80 has no accounts or sign-in: anyone who has the address sees the page. That keeps it simple, but it means the page suits links, not private notes or passwords. What it does keep private is your list of links, which stays on your own server rather than with a hosted service.

### What start.me has that Starbase 80 lacks

- **Widgets.** start.me pages hold RSS feeds, notes and other widgets; Starbase 80 shows links only, with no search box and no live status.
- **Personal pages.** Each start.me user builds their own pages; on Starbase 80 everyone sees the same page.
- **Browser extension.** start.me has extensions for Chrome, Edge and Firefox that set your new tab page and save links as you browse.
- **Bookmark import.** start.me imports bookmarks from an HTML, CSV or XLS file, from your browser or from a web address; Starbase 80 has no import.
