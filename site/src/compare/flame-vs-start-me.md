---
app: flame
vs: start-me
vsUrl: https://start.me
title: "Flame vs start.me: price, hosting, features"
description: "Flame vs start.me: Flame is a free, self-hosted start page of apps and bookmarks; start.me is hosted, with ads on its free plan. Compare price and features."
lede: "Flame or start.me comes down to hosting and how much you need on the page: Flame is a free, open-source start page of apps and bookmarks on your own server, while start.me is a hosted start page with RSS, notes, a browser extension and ads on its free plan. Flame suits people who want one clean, ad-free page of links with search and weather. start.me suits people who want feeds, many pages and bookmark import with nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition; you pay only for the server"
    vs: "Free with ads and up to 3 pages; PRO $26 a year; Team $25 a month billed yearly"
  - label: Hosting
    app: "On your own server"
    vs: "start.me's own cloud service"
  - label: Source code
    app: "Open source, MIT licence"
    vs: "Proprietary"
  - label: Editing
    app: "Built-in editors in the browser, behind one password"
    vs: "Click and drag in the browser"
  - label: What is on the page
    app: "Apps as tiles, bookmarks in categories, a greeting, the date and weather"
    vs: "Bookmarks, RSS feeds, notes and other widgets"
  - label: Search
    app: "Filters your apps and bookmarks, or searches the web with 11 engines by prefix"
    vs: "A search box on your start page"
  - label: Accounts and pages
    app: "One page and one shared password; private links show only after sign-in"
    vs: "Each person builds their own pages; Team adds shared pages"
  - label: Extension and import
    app: "No browser extension; an experimental script outside the app reads a bookmarks HTML file"
    vs: "Extensions for Chrome, Edge and Firefox; imports bookmark files and browser bookmarks"
chooseApp:
  - "You want one clean page of your apps and bookmarks with no ads and no subscription."
  - "You want to edit it in the browser, with no settings file to learn."
  - "You want your list of links kept on your own server, with private links hidden until you sign in."
  - "You like to choose the look: 15 colour themes, your own theme or your own CSS."
  - "You want web search from the page, with short prefixes such as /g for 11 search engines or your own."
chooseVs:
  - "You want RSS feeds, notes or other widgets next to your links, which Flame does not have."
  - "You want a browser extension that sets your new tab page and saves links as you browse."
  - "You want several pages, or a separate page for each person, rather than one shared page."
  - "You have many bookmarks to bring in and want start.me's import from files and browsers."
  - "You want a service that is updated regularly: Flame gets only occasional updates, and its last new features came in 2022."
moving: "Flame cannot import start.me pages directly. Export your start.me bookmarks first, from Account details, Data, Exports, which gives you an HTML file, so you have a full list. Then sign in to Flame from its Settings with the password Cloudgate generated, add your web apps in the Applications editor and your links as bookmarks, with one category for each start.me section. Flame's repository has an experimental script that loads a bookmarks HTML file into Flame's database, but it runs outside the app against Flame's data folder, so adding links by hand is simpler on Cloudgate. Mark private any links visitors shouldn't see, since the page opens without a password. RSS feeds, notes and other start.me widgets have no match in Flame. Set Flame's address as your browser's home page, and keep start.me until your links have moved."
faq:
  - q: Is Flame better than start.me?
    a: "Flame is better than start.me for people who want one ad-free page of their apps and bookmarks, with search and weather, on their own server and edited in the browser. start.me is better for people who want RSS feeds, notes, many pages, a browser extension and bookmark import on a hosted service."
  - q: Is Flame free?
    a: "Yes. Flame is free and open source under the MIT licence, with no paid edition, while start.me's free plan shows ads and allows up to three pages. To run Flame you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does start.me cost compared with Flame?
    a: "As of November 2026, start.me is free with ads for up to three pages, start.me PRO costs $26 a year, and the start.me Team plan costs $25 a month billed yearly or $30 billed monthly. Flame has no licence fee; you pay only for the small server it runs on."
  - q: Can I import my start.me bookmarks into Flame?
    a: "Not directly. start.me exports your bookmarks as an HTML file, and Flame's repository has an experimental script that loads such a file into Flame's database from outside the app. Most people add their start.me links to Flame by hand in its bookmarks editor."
  - q: Is Flame still maintained?
    a: "Only occasionally. Flame's latest release, 2.4.0 in April 2026, fixed serious sign-in security problems, and its last new features came in 2022. start.me is a commercial service that its company keeps running, so choose Flame only if its current features are enough for you."
  - q: Does Flame have widgets like start.me?
    a: "Only weather. Flame shows a greeting, the date and a weather widget that needs a free WeatherAPI.com key, then your apps and bookmarks. It has no RSS, notes or calendar widgets, which start.me pages can hold."
sources:
  - title: start.me pricing
    url: https://start.me/pricing
  - title: start.me Teams introduction
    url: https://support.start.me/en/articles/9182879-introduction-to-teams
  - title: Import bookmarks into start.me
    url: https://support.start.me/en/articles/9182856-import-bookmarks-into-start-me
  - title: Export bookmarks and feeds from start.me
    url: https://support.start.me/en/articles/9182860-export-bookmarks-feeds
  - title: start.me New tab page extension
    url: https://support.start.me/hc/en-us/articles/360017846280-Extension-New-tab-page-by-start-me
  - title: Flame on GitHub
    url: https://github.com/pawelmalak/flame
  - title: Flame changelog
    url: https://github.com/pawelmalak/flame/blob/master/CHANGELOG.md
---

### Flame and start.me pricing

As of November 2026, start.me has four plans:

- **Free**: $0, with up to three start pages, basic widgets and ads.
- **PRO**: $26 a year for one person, with unlimited pages and no ads.
- **Team**: $25 a month billed yearly, or $30 billed monthly, with 10 PRO licences, team pages, your own subdomain and SAML single sign-on.
- **Enterprise**: no published price; you ask start.me's sales team for a quote.

Flame has no plans. It is free under the MIT licence, with no paid edition. Your cost is the server: Flame is one small app that keeps your apps, bookmarks and settings in a built-in database, so it fits on the smallest server.

### Apps and bookmarks, not widgets

Flame shows one page: a greeting, the date and the weather, then your web apps as tiles and your bookmarks grouped in categories. You can pin the ones you use most to the home screen and set the order.

start.me pages hold more kinds of things: groups of bookmarks, RSS feed widgets, notes and other widgets, across several pages. If your start page is where you read the news or keep notes, Flame is not a match.

### Search, themes and weather

Flame's search bar filters your own apps and bookmarks as you type. Start a search with a short prefix, such as `/g` for Google, to send it to one of 11 built-in search engines, or add your own.

You can pick one of 15 colour themes, build your own theme or add your own CSS. The weather widget shows the temperature and cloud cover for your location once you add a free WeatherAPI.com key.

### Sign-in, privacy and updates

Flame has no user accounts. Anyone with the address sees the page, and one shared password unlocks the editors. Links you mark private show only after you sign in. Your list of apps and links stays on your server, and you look after its updates and backups.

start.me keeps each person's pages on its own service, synced across browsers. Its Team plan adds shared pages, a team subdomain and SAML single sign-on.

Flame is maintained only occasionally. Its latest release, 2.4.0 in April 2026, fixed serious sign-in security problems in older versions, and its last new features came in 2022. Cloudgate installs 2.4.0. If you want regular updates or status widgets on a self-hosted start page, [Dashy](../../templates/dashy/) and [Homarr](../../templates/homarr/) do more.

### Extension, import and phones

start.me has extensions for Chrome, Edge and Firefox that make it your new tab page, and imports bookmarks from an HTML, CSV or XLS file, from your browser or from a web address. It also exports your bookmarks as an HTML file and your feeds as an OPML file.

Flame has no extension and no phone app. You set its address as your browser's home page, and it works in a phone's browser. It has no import in the app; an experimental script in its repository loads a bookmarks HTML file into its database from outside.
