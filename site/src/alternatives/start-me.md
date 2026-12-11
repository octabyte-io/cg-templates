---
apps:
  dashy:
    fit: "Puts every app and link your team uses on one start page, grouped into sections with icons, with a live up or down dot on each, instant search and keyboard shortcuts, and widgets such as a clock and weather. You edit it in the browser or in one settings file. It has no browser extension, no ads and no page limit, but it is one shared page set up by whoever runs it, rather than a personal page each person builds."
    import: no
  glance:
    fit: "A start page built around what you check each morning: news feeds, Reddit and Hacker News, YouTube uploads, weather, a calendar, bookmarks, market prices and whether your websites are up. It is set up in one text file rather than by drag and drop, has no browser extension, and the page shows new items when you reload it."
    import: no
  homepage:
    fit: "Gives you one start page with your apps and bookmarks in groups, search that launches as you type, weather, feeds and a calendar. Unlike start.me it shows live status and numbers from over 100 apps you run yourself, such as Uptime Kuma or Nextcloud. You set it up in settings files rather than by clicking, and it has one shared sign-in, not separate accounts or team pages."
    import: no
  heimdall:
    fit: "The simplest way to a start page: one page of tiles linking to your apps and sites, set up entirely by clicking in the browser, with icons and colours filled in for hundreds of known apps, a search bar, tags and a separate page for each person. A few apps can show live numbers on their tile. It has no RSS, notes, calendar or weather widgets, no browser extension and no team pages, and it cannot import from start.me."
    import: no
  homer:
    fit: "Does start.me's main job: one page of links to the tools you open every day, grouped into sections with icons, a search box and keyboard shortcuts, and it can be your browser's new-tab page. It is one shared page for everyone who opens its address, with no sign-in, no per-person pages, no browser extension and no RSS, notes or to-do widgets, and you change it by editing a text file rather than in the browser."
    import: no
  homarr:
    fit: "Gives a team one start page of app tiles, bookmarks and widgets, such as a calendar, weather, RSS feeds, notes and service status, with several boards that can be public or limited to chosen users and groups, and sign-in through LDAP or single sign-on. Everything is set up in the browser by drag and drop. Unlike start.me it has no browser extension, no ready-made page library and no import, and most of its live integrations are for self-hosted apps rather than office tools such as Microsoft 365."
    import: no
  flame:
    fit: "One clean start page with your apps in a grid and your bookmarks in categories, a greeting, the date, weather and a search bar that finds your links or sends the search to Google, DuckDuckGo and other engines. Everything is edited in the browser behind one password, with colour themes and private items only you see after signing in. It has no news feeds, notes or status widgets, no browser extension and no separate pages for each person, and it is maintained only occasionally: its last new features came in 2022, and its latest release, in April 2026, was a security fix."
    import: no
  sun-panel:
    fit: "A start page set up entirely by clicking: cards for your apps and links with icons, in groups you drag between, CPU, memory and disk use on the same page, a home-network and an internet address on each card, and a separate panel for each account. Unlike the other apps here it is closed source since version 1.4: free to use, with some extras kept for a paid PRO licence whose contents are not clearly documented. It cannot import from start.me, and much of its documentation is in Chinese."
    import: no
  starbase-80:
    fit: "The plainest start page here: Starbase 80 is one fast page of app and link icons in categories, with icons found by app name, your own title and logo, and light and dark mode that follow the visitor's system. You set it up in one JSON settings file and restart; it has no editor in the browser, search, widgets, live status, sign-in or browser extension, and everyone sees the same page."
    import: no
moving: |
  There is no import from start.me, so list the bookmarks you want to keep, section by section. In Dashy, sign in, turn on edit mode and add a section for each start.me page or widget group, then an item for each link; the icon is fetched for you. In Glance, add a bookmarks widget with your links, and an RSS widget for each feed you followed on start.me, in its glance.yml settings file. In Homer, replace the example groups and links in its settings file, config.yml, with yours, then reload the page. Set the new address as your browser's home page or new-tab page.

  For Homepage, add your links to its bookmarks and services settings files after you sign in, and for each self-hosted app you run, its address and, where its widget needs one, an API key, to show live numbers next to the link.

  With Heimdall, set a password for the admin user first, since it opens without one. Then add a tile for each link: type an app's name and Heimdall fills in its icon and colour. Group tiles with tags, set Heimdall as your browser's home page, and keep start.me until your links have moved.

  Flame has no import either. Sign in from its Settings with the password Cloudgate generated, shown on the app's variables page, then add your apps in the Applications editor and your start.me links as bookmarks, one category for each start.me section. Mark any you don't want visitors to see as hidden, since the page itself opens without a password. For the weather widget, add a free WeatherAPI.com key in Settings, under Weather.

  Homarr cannot import start.me pages either, so rebuild them by hand. Open each start.me page and list the links your team uses most, then create a board in Homarr and add a tile for each app or a bookmarks widget for groups of links. Add users and groups, or connect your single sign-on, and decide which boards each group can see; anything placed on a public board can be read without signing in. Finally, set the Homarr address as the home page or new tab page in each browser.

  Sun-Panel has no import either. Sign in with its default admin account, email admin@sun.cc and password 12345678, and change both in your account settings before you share the address. Then add a group for each start.me section and a card for each link, giving a card a home-network address too where your app has one, and set the Sun-Panel address as your browser's home page.

  Starbase 80 has no import either. Replace the sample categories and links in its config.json settings file with your start.me sections and links, giving each link an app name for its icon, then restart the app and set its address as your browser's home page. Anyone who can reach the address sees the page, so leave private links out.
faq:
  - q: "Should I choose Dashy, Glance or Homer?"
    a: "Choose Dashy for a start page of work apps and links that you can edit in the browser, with status dots and search. Choose Glance if your start page is mostly news feeds, videos, weather and prices, and you don't mind editing a text file. Choose Homer for the lightest option: one fast page of links with search and live status for some self-hosted apps, set up once in a text file. Choose Homepage to see live status and numbers from the apps you run next to their links."
  - q: "Can each person have their own start page?"
    a: "Not in the way start.me works. Dashy, Glance and Homer show pages set up on the server, and each can have several pages, but people do not each build their own in a few clicks. In Homarr each person can pick their own home board from the boards they can see, and in Heimdall and Sun-Panel each account gets its own separate page. Starbase 80 shows one page to everyone."
  - q: "Is there a browser extension like start.me's?"
    a: "No. None of them has a start.me-style extension for collecting links; you set the app's address as your browser's home page or new-tab page instead. Homarr and Sun-Panel also work in a phone's browser, with their own phone layouts."
  - q: "Can I edit Homepage by dragging and clicking?"
    a: "No. Homepage is set up in a handful of settings files. Indentation matters in them, so change one section at a time and reload the page."
  - q: "Can each person in a team have their own Homepage?"
    a: "Not in one copy. Everyone who signs in sees the same page; run a second copy for a different set of links."
  - q: "Should I choose Dashy, Homepage, Heimdall or Homarr?"
    a: "Choose Dashy for a start page of work apps and links that you edit in the browser, with status dots and search. Choose Homepage for live status and numbers from many self-hosted apps, if you don't mind editing settings files. Choose Heimdall for the simplest page of tiles, set up entirely by clicking in the browser, with a separate page for each person. Choose Homarr for a team start page set up by drag and drop, with boards limited to chosen users and groups and sign-in through single sign-on."
  - q: "Should I choose Flame or Heimdall?"
    a: "Choose Flame for apps and categorised bookmarks on one page with weather, web search and colour themes, behind one password. Choose Heimdall for a page of app tiles with a separate page for each person and live numbers on a few tiles. Both are set up by clicking in the browser. Flame gets only occasional updates; its last new features came in 2022."
  - q: "Can I import my start.me pages into Homarr?"
    a: "No. Homarr has no start.me importer and does not read browser bookmark files, so you add your links again as tiles or bookmark widgets."
  - q: "Can different teams see different start pages?"
    a: "Yes, in Homarr. It has several boards, and each can be public or limited to chosen users and groups. Each person can pick their own home board."
  - q: "Should I choose Sun-Panel or Dashy?"
    a: "Choose Dashy if you want open-source code: it is the start.me alternative we recommend. Choose Sun-Panel if you want a page set up entirely by clicking, with server CPU, memory and disk use next to your links and separate home and internet addresses for each app, and you are fine with free but closed-source software, since its maker stopped publishing the code after version 1.3.0."
  - q: "Should I choose Starbase 80 or Homer?"
    a: "Choose Homer if you want a search box, keyboard shortcuts and live status for some self-hosted apps. Choose Starbase 80 for an even simpler page of icons with no JavaScript in the browser, so it loads instantly. Both are set up in a text file, with no sign-in."
cost: "Yes. Dashy, Flame, Glance, Heimdall, Homarr, Homepage, Homer and Starbase 80 are free and open source, and Sun-Panel is free to use, though its maker sells a PRO licence that unlocks some extra features. To run them you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

start.me is a browser start page: you collect bookmarks, news feeds and widgets on pages that open whenever you start your browser, and teams can share pages with everyone.

People look for an alternative because start.me's free plan shows ads and allows only a few pages, while unlimited pages and the extra widgets sit on paid plans. Some also want the list of tools their team uses kept off a third-party service. A self-hosted Dashy, Glance or Homer gives you an ad-free start page with no page limit, on your own server, and Homepage adds the live status and numbers of the apps you run yourself next to their links. Heimdall and Flame do the same job more simply, set up entirely by clicking in the browser. Homarr suits teams that want the shared page signed in with the same accounts as their other tools: it is set up by drag and drop, with boards for chosen users and groups. Sun-Panel is also set up by clicking and adds your server's CPU, memory and disk use, but unlike the others it is closed source.
