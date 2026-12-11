---
app: websurfx
vs: kagi
vsUrl: https://kagi.com
title: "Websurfx vs Kagi: price, privacy, results, AI"
description: "Websurfx vs Kagi: Websurfx is free, light, self-hosted search that merges other engines' results; Kagi is a paid search engine with its own ranking and AI."
lede: "Websurfx or Kagi comes down to paying for tuned results and AI: Websurfx is free, open-source search on your own server that merges web results from engines such as DuckDuckGo and Wikipedia, with no account, ads or search limit, while Kagi is a paid, ad-free search engine with its own ranking, site controls and AI tools, from $5 a month. Websurfx suits people who want a very light private search page at no cost. Kagi suits people who want the most control over results."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition and no search limit; you pay only for the server"
    vs: "Starter $5 a month for 300 searches; Professional $10 and Ultimate $25 unlimited, plus sales tax"
  - label: Hosting
    app: "On your own server; one small program using about 45 MB of memory"
    vs: "Kagi's own service"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Where results come from
    app: "Other engines: DuckDuckGo and Wikipedia by default, with Bing, Brave, Startpage, Mojeek, Qwant, Yahoo and others to switch on"
    vs: "Kagi's own ranking of results"
  - label: Account
    app: "None; each person's settings are saved in their own browser"
    vs: "A paid Kagi account; Privacy Pass on Professional and up unlinks searches from it"
  - label: Tuning results
    app: "Choose the engines it asks and a safe search level; the admin can allow or block search terms"
    vs: "Block, lower, raise or pin sites; lenses to search chosen sites, regions or dates"
  - label: Kinds of results
    app: "Web results only, with no image, news or video tabs; English interface"
    vs: "Web search with bangs, including your own custom bangs"
  - label: AI tools
    app: "None"
    vs: "Quick Answer, Kagi Summarize and Kagi Assistant; premium AI models on Ultimate"
chooseApp:
  - "You want private search with no subscription, no account and no monthly search limit."
  - "You want a search page that runs on the smallest server: Websurfx uses about 45 MB of memory when idle."
  - "You want to choose which engines answer your searches, such as DuckDuckGo, Brave, Startpage or Mojeek."
  - "You want an open-source licence (AGPL-3.0) you can read and audit."
chooseVs:
  - "You want results ranked by one engine built for it, rather than results merged from others."
  - "You want to block, lower, raise or pin sites, and build lenses for the sources you trust."
  - "You want AI answers, summaries and an assistant next to your search."
  - "You don't want to run a server or deal with engines that refuse a busy server's searches for a while."
moving: "There is nothing to move: Websurfx has no accounts and keeps no search history. Open your Websurfx address and add it to each browser as a search engine, so you can search from the address bar. Choose your engines, safe search level and colour scheme on its Settings page; they are saved in that browser, and you can export them to a file and import them in another. Kagi's site rankings, lenses, custom bangs and AI tools do not carry over, and Websurfx has nothing like them. Anyone with your Websurfx address can search with it, so share it only with people you trust."
faq:
  - q: Is Websurfx better than Kagi?
    a: "Websurfx is better than Kagi for people who want free, private search with no account and no search limit, on a very small server of their own. Kagi is better for people who want its own ranking, site controls such as blocking and pinning, and AI tools, and are happy to pay for them."
  - q: Is Websurfx free?
    a: "Yes. Websurfx is free and open source under the AGPL-3.0 licence, with no paid edition and no search limit, while Kagi is a paid service from $5 a month. To run Websurfx you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Kagi cost compared with Websurfx?
    a: "As of December 2026, Kagi's Starter plan is $5 a month for 300 searches, Professional is $10 and Ultimate $25 a month with unlimited searches, plus sales tax, with 10% off billed yearly. A free Kagi trial gives 100 searches. Websurfx has no fee; you pay only for your server."
  - q: Are Websurfx's results as good as Kagi's?
    a: "Not always. Websurfx merges and re-ranks results from the engines it asks, so they are only as good as those engines, and an engine may refuse a busy server's searches for a while. Kagi ranks results itself and lets you tune them by blocking, lowering, raising or pinning sites."
  - q: Does Websurfx have AI answers like Kagi?
    a: "No. Websurfx returns web results only, with no AI answers, summaries or image tabs, while Kagi has Quick Answer, Kagi Summarize and Kagi Assistant."
  - q: Is Websurfx more private than Kagi?
    a: "They protect privacy in different ways. Websurfx needs no account, shows no ads, keeps no search history and sends searches to other engines from your server's address, though those engines still see the searches. Kagi needs a paid account, shows no ads, and offers Privacy Pass on Professional and higher plans so searches cannot be linked to that account."
sources:
  - title: Kagi pricing
    url: https://kagi.com/pricing
  - title: Kagi plan types
    url: https://help.kagi.com/kagi/plans/plan-types.html
  - title: Kagi personalized results
    url: https://help.kagi.com/kagi/features/website-info-personalized-results.html
  - title: Kagi lenses
    url: https://help.kagi.com/kagi/features/lenses.html
  - title: Kagi Privacy Pass
    url: https://help.kagi.com/kagi/privacy/privacy-pass.html
  - title: Websurfx README
    url: https://github.com/neon-mmd/websurfx/blob/v1.31.1/README.md
  - title: Websurfx licence
    url: https://github.com/neon-mmd/websurfx/blob/v1.31.1/LICENSE
---

### Websurfx and Kagi pricing

As of December 2026, Kagi has four plans for one person, priced in US dollars a month plus sales tax:

- **Trial**: free, with 100 searches and 100 AI interactions.
- **Starter**: $5 a month for 300 searches, with Kagi Assistant.
- **Professional**: $10 a month for unlimited searches, adding Kagi Summarize.
- **Ultimate**: $25 a month for unlimited searches and premium AI models in Kagi Assistant.

Paying yearly takes 10% off. Kagi also has Family and Team plans.

Websurfx has no plans or limits. It is free under the AGPL-3.0 licence, with no paid edition and no cloud service, and your only cost is the server. It is one small program that uses about 45 MB of memory when idle, so the smallest server size is enough.

### Where the results come from

This is the main difference. Websurfx is a metasearch engine: one search asks other engines, DuckDuckGo and Wikipedia to start with, then merges and re-ranks their results and shows the engine that found each one. Each person can switch on Bing, Brave, Startpage, Mojeek, Qwant, Yahoo, Searx, LibreX or SepiaSearch in Settings. Its results are only as good as those engines, and an engine may refuse a busy server's searches for a while.

Kagi ranks results itself, and you can tune them. A shield next to each result lets you block, lower, raise or pin that site, and lenses limit a search to chosen sites, a region, a file type or a date range.

### What Websurfx leaves out

Websurfx is deliberately small, and its own README says many features are still missing:

- **Web results only.** There are no image, news or video tabs.
- **English only.** The interface is not translated.
- **No AI tools.** No answers, summaries or assistant.
- **No phone app.** It works in the browser, and you can add it to your browser as a search engine.

What it does offer is safe search in five levels, from None to Aggressive, twelve colour schemes, and settings you can export to a file and use in another browser.

### Privacy and accounts

Websurfx has no accounts and no admin login, shows no ads and keeps no search history. Each person's settings are saved in their own browser. The engines it asks see searches arrive from your server's address, not from you, though they still see the searches themselves. Anyone with your Websurfx address can use it.

Kagi needs a paid account and shows no ads. On Professional, Ultimate, Family and Team plans, Privacy Pass lets you search with tokens that cannot be linked to your account or to each other; while it is on, custom bangs, lenses and personalized results are not available.
