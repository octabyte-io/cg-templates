---
app: sun-panel
vs: start-me
vsUrl: https://start.me
title: "Sun-Panel vs start.me: price, setup, hosting"
description: "Sun-Panel vs start.me: Sun-Panel is a free, closed-source start page on your own server with server stats; start.me is hosted, with ads on its free plan."
lede: "Sun-Panel or start.me comes down to where your start page lives: Sun-Panel is a free start page on your own server, set up by clicking, with CPU, memory and disk use next to your links, while start.me is a hosted start page with bookmarks, RSS feeds and notes, and ads on its free plan. Sun-Panel suits home lab and NAS owners. start.me suits people who want feeds, an extension and bookmark import with nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free to use; a paid PRO licence adds some extras; you pay for the server"
    vs: "Free with ads and up to 3 pages; PRO $26 a year; Team $25 a month billed yearly"
  - label: Hosting
    app: "On your own server"
    vs: "start.me's own cloud service"
  - label: Source code
    app: "Closed source since version 1.4; the older 1.3.0 code is MIT"
    vs: "Proprietary"
  - label: Editing
    app: "Entirely by clicking: cards, groups you drag between, styles and wallpapers"
    vs: "Click and drag in the browser"
  - label: What is on the page
    app: "App and link cards, a search box, and CPU, memory and disk status"
    vs: "Bookmarks, RSS feeds, notes and other widgets"
  - label: Home and away addresses
    app: "Each card holds a home-network and an internet address and opens the one that works"
    vs: "One web address per bookmark"
  - label: Per-person pages
    app: "Each account gets its own separate panel"
    vs: "Each person builds their own pages; Team adds shared pages"
  - label: Extension and import
    app: "No start.me import; exports and restores its own backup file"
    vs: "Extensions for Chrome, Edge and Firefox; imports bookmark files and browser bookmarks"
chooseApp:
  - "You want a start page with no ads and no outside account, kept on your own server."
  - "You want your server's CPU, memory and disk use on the same page as your links."
  - "Your apps have a home-network address and an internet address, and you want each card to open the right one."
  - "You want to set everything up by clicking, with card styles, sizes and image or video wallpapers."
  - "You want a separate panel for each person in your home or office."
chooseVs:
  - "You want open-source code or a vendor with published plans: Sun-Panel's code is closed and its PRO licence is not clearly documented."
  - "You want RSS feeds, notes and other widgets next to your links."
  - "You want a browser extension that sets your new tab page and saves links as you browse."
  - "You have many bookmarks to bring in: start.me imports bookmark files and your browser's bookmarks."
  - "You would rather not run a server, or you want help in English: much of Sun-Panel's documentation is in Chinese."
moving: "Sun-Panel cannot import start.me pages or browser bookmarks, so list the links you use on each start.me page first. Then sign in to Sun-Panel with its default admin account, email admin@sun.cc and password 12345678, and change both in your account settings before you share the address. Add a group for each start.me section and a card for each link, pick an icon, and give a card a home-network address too where your app has one. Your start.me RSS feeds and notes have no match in Sun-Panel, so keep start.me for those or drop them. Set the Sun-Panel address as your browser's home page, and keep start.me until your links have moved."
faq:
  - q: Is Sun-Panel better than start.me?
    a: "Sun-Panel is better than start.me if you want a start page on your own server with no ads, set up by clicking, that shows your server's CPU, memory and disk use and opens each app at its home or internet address. start.me is better if you want RSS feeds, notes, a browser extension and bookmark import on a hosted service."
  - q: Is Sun-Panel free?
    a: "Yes. Sun-Panel is free to download and use, and its maker sells a paid PRO licence that unlocks some extra features. start.me's free plan shows ads and allows up to three pages. To run Sun-Panel you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: Is Sun-Panel open source?
    a: "No. Sun-Panel's maker stopped publishing the code after version 1.3.0 to add paid PRO features, so the current Sun-Panel 2.0.2 is free to use but closed source. start.me is proprietary too. If open-source code matters, Dashy is the open-source start.me alternative in this catalogue."
  - q: Can I import my start.me bookmarks into Sun-Panel?
    a: "No. Sun-Panel has no start.me importer and does not read browser bookmark files. You add each start.me link again as a Sun-Panel card, in groups that match your start.me sections."
  - q: Does Sun-Panel have widgets like start.me?
    a: "Partly. Sun-Panel has app and link cards, a search box and status cards for the server's CPU, memory and disk use. It has no RSS feed or notes widgets, which start.me pages can hold."
sources:
  - title: start.me pricing
    url: https://start.me/pricing
  - title: start.me Teams introduction
    url: https://support.start.me/en/articles/9182879-introduction-to-teams
  - title: Import bookmarks into start.me
    url: https://support.start.me/en/articles/9182856-import-bookmarks-into-start-me
  - title: start.me New tab page extension
    url: https://support.start.me/hc/en-us/articles/360017846280-Extension-New-tab-page-by-start-me
  - title: Sun-Panel on GitHub
    url: https://github.com/hslr-s/sun-panel
  - title: Sun-Panel version 2 introduction
    url: https://doc.sun-panel.top/introduce/project_v2.html
  - title: Sun-Panel FAQ
    url: https://doc.sun-panel.top/faq/faq.html
---

### Sun-Panel and start.me pricing

As of November 2026, start.me has four plans:

- **Free**: $0, with up to three start pages, basic widgets and ads.
- **PRO**: $26 a year for one person, with unlimited pages and no ads.
- **Team**: $25 a month billed yearly, or $30 billed monthly, with 10 PRO licences, team pages, your own subdomain and SAML single sign-on.
- **Enterprise**: no published price; you ask start.me's sales team for a quote.

Sun-Panel is free to download and use, with no page limit and no ads. Its maker also sells a PRO licence that unlocks some extra features, but as of December 2026 Sun-Panel's documentation does not say what it costs or exactly what it adds. Your other cost is the server: Sun-Panel is one small program with a built-in database, so it fits on the smallest server.

### Closed source, but free

Sun-Panel started as an open-source project under the MIT licence. After version 1.3.0 its maker closed the source to add paid PRO features, so version 2.0.2, the one this template runs, is free to use but its code is not published. The older 1.3.0 code is still public.

start.me is a proprietary hosted service, so neither tool gives you the current code. The difference is where your data lives: with Sun-Panel, your links, accounts and settings stay on your own server. When it starts, Sun-Panel tries to reach its maker's licence server for the PRO features, and it keeps running normally if it can't.

### Building the page by clicking

Both are set up in the browser, with no files to edit. In Sun-Panel you add a card for each app or link, pick an icon, and drag cards between groups. Cards come in several styles and sizes, and you can set an image or video wallpaper or add your own styling. A card can also open its site in a small window over the page instead of a new tab.

start.me pages hold more kinds of things: groups of bookmarks, RSS feed widgets, notes and other widgets. If your start page is where you read the news or keep notes, Sun-Panel is not a match.

### Server status and home or away addresses

Sun-Panel is made for people who run their own apps. Status cards show the server's CPU, memory and disk use on the same page as your links. Each card can hold a home-network address and an internet address, and Sun-Panel opens the one that works from the address you used to reach the page, so the same card works in the office and from home.

Sun-Panel can also show Docker container cards, but they need full control of the server's Docker, which Cloudgate does not give it, so this template shows links and server status only.

### Extension, import, phones and help

start.me has extensions for Chrome, Edge and Firefox that make it your new tab page, and imports bookmarks from an HTML, CSV or XLS file, from your browser or from a web address.

Sun-Panel has no start.me import. You set its address as your browser's home page, and version 2 has a layout made for phones. It can export your whole panel as a backup file and restore it later, and each account gets its own separate panel. Much of its documentation and community help is in Chinese, with thinner English docs.
