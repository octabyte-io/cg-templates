---
app: firecrawl
vs: scrapingbee
vsUrl: https://www.scrapingbee.com
title: "Firecrawl vs ScrapingBee: price, proxies, crawls"
description: "Firecrawl vs ScrapingBee: self-hosted Firecrawl is free and open source, with no credits; ScrapingBee is a hosted API from $19 a month. Compare features."
lede: "Firecrawl or ScrapingBee comes down to who runs the proxies: self-hosted Firecrawl is free and open source, crawls whole sites into clean Markdown on your own server and has no credits, while ScrapingBee is a hosted API from $19 a month that fetches pages through rotating and premium proxies. Firecrawl suits developers feeding web content to AI tools at a fixed server cost. ScrapingBee suits teams that scrape sites with strong bot protection."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no credits or page limit; you pay for the server and any AI provider"
    vs: "1,000 free trial credits; Hobby $19, Freelance $49, Startup $99, Business $249 a month and up"
  - label: Hosting
    app: "On your own server; Firecrawl also sells Firecrawl Cloud, priced in credits"
    vs: "ScrapingBee's cloud only; it cannot be self-hosted"
  - label: Source code
    app: "Open source, AGPL-3.0"
    vs: "Proprietary"
  - label: Whole-site crawls
    app: "Crawl and map endpoints follow a site's links, plus batch scrapes as one job"
    vs: "One page per request; you send each address yourself"
  - label: Output
    app: "Markdown, HTML, raw HTML or a list of links"
    vs: "HTML, Markdown, screenshots, and JSON through CSS extraction rules"
  - label: Blocked pages and proxies
    app: "No proxy network or anti-bot handling; requests come from your server's address"
    vs: "Rotating, premium and stealth proxies with country targeting"
  - label: AI extraction
    app: "Optional structured JSON with your own OpenAI key"
    vs: "AI queries and AI extraction rules for 5 extra credits a request"
  - label: AI assistants (MCP)
    app: "Firecrawl's MCP server, pointed at your own server's address"
    vs: "A hosted remote MCP server for Claude, Cursor, ChatGPT and others"
chooseApp:
  - "You want no credits or per-request fee, only the cost of your server."
  - "You need whole sites crawled or mapped into clean Markdown for an AI model, not one page at a time."
  - "You want the pages you fetch and the results to stay on your own server."
  - "You want open-source code under the AGPL-3.0 that you can read and keep running."
  - "You already use Firecrawl's SDKs, CLI or MCP server and want to keep that code."
chooseVs:
  - "You scrape sites with strong bot protection: ScrapingBee runs rotating, premium and stealth proxies, which self-hosted Firecrawl does not have."
  - "You need pages from a given country, through ScrapingBee's geotargeting."
  - "You need screenshots or page actions such as clicking, scrolling and filling forms, which are not in self-hosted Firecrawl."
  - "You want ready-made APIs for Google search results, Amazon, Walmart or YouTube."
  - "You want a managed service with nothing to run, and priority support on the Business plans and up."
moving: "There is nothing to import, since both are APIs: you rewrite your requests for Firecrawl. Where your code calls ScrapingBee for one page, call Firecrawl's scrape endpoint through one of its SDKs, with your app's address as the API URL and the API key Cloudgate created. Where you looped over many addresses, a single crawl, map or batch scrape job can replace the loop. ScrapingBee's CSS extraction rules have no direct match; ask for Markdown, or use Firecrawl's AI extraction with your own OpenAI key. Test the sites you scrape most first, because requests now come from your server's address without ScrapingBee's proxies, and keep a small ScrapingBee plan for sites that block your server."
faq:
  - q: Is Firecrawl better than ScrapingBee?
    a: "Self-hosted Firecrawl is better than ScrapingBee for developers who want whole websites turned into clean Markdown for AI tools on their own server, with no credits. ScrapingBee is better for teams that scrape sites with strong bot protection, need screenshots or country targeting, or want a hosted API with nothing to run."
  - q: Is Firecrawl free?
    a: "Yes. Self-hosted Firecrawl is free and open source under the AGPL-3.0 licence, with no credits or page limit, while ScrapingBee's paid plans start at $19 a month. Firecrawl Cloud, the hosted version, is paid. To run self-hosted Firecrawl you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does ScrapingBee cost compared with Firecrawl?
    a: "As of December 2026, ScrapingBee charges $19 a month for 75,000 credits on Hobby, $49 for 250,000, $99 for 1,000,000 and $249 for 3,000,000, with larger plans above that. A page with JavaScript rendering costs 5 credits. Self-hosted Firecrawl has no credits; you pay for the server."
  - q: Can self-hosted Firecrawl get past bot protection like ScrapingBee?
    a: "Not on its own. Self-hosted Firecrawl loads pages in a real Chromium browser, but it has no proxies or anti-bot handling, so sites with strong bot protection may block your server's address. ScrapingBee routes requests through rotating, premium and stealth proxies for you."
  - q: Can I move my ScrapingBee code to Firecrawl?
    a: "Yes, by rewriting the requests. There is no data to import, because ScrapingBee and Firecrawl are both APIs. Replace each ScrapingBee call with a Firecrawl scrape, or one crawl job for a whole site, using Firecrawl's SDKs with your server's address and API key."
  - q: Can I use Firecrawl and ScrapingBee from Claude Code?
    a: "Yes. Firecrawl's MCP server works with a self-hosted Firecrawl once you set its API address, and ScrapingBee has a hosted remote MCP server for Claude, Claude Code, Cursor, ChatGPT and others, which uses ScrapingBee credits like the API."
sources:
  - title: ScrapingBee pricing
    url: https://www.scrapingbee.com/pricing/
  - title: ScrapingBee API documentation
    url: https://www.scrapingbee.com/documentation/
  - title: ScrapingBee remote MCP
    url: https://www.scrapingbee.com/documentation/remote-mcp/
  - title: Firecrawl on GitHub
    url: https://github.com/firecrawl/firecrawl
  - title: Firecrawl self-hosting guide
    url: https://docs.firecrawl.dev/contributing/self-host
  - title: Firecrawl open source or cloud
    url: https://docs.firecrawl.dev/contributing/open-source-or-cloud
  - title: Firecrawl pricing
    url: https://www.firecrawl.dev/pricing
---

### Firecrawl and ScrapingBee pricing

As of December 2026, ScrapingBee is sold as monthly plans of API credits, in US dollars and before VAT:

- **Free trial**: 1,000 credits, no card needed.
- **Hobby**: $19 a month for 75,000 credits and 25 concurrent requests.
- **Freelance**: $49 a month for 250,000 credits and 50 concurrent requests.
- **Startup**: $99 a month for 1,000,000 credits and 100 concurrent requests.
- **Business**: $249 a month for 3,000,000 credits and 200 concurrent requests.
- **Business +** and **Enterprise**: from $599 to $5,799 a month, for 8 to 120 million credits.

A plain request costs 1 credit, a page with JavaScript rendering 5, premium proxies 10 or 25, and stealth proxies 75. AI extraction adds 5 credits a request. Credits last one month and don't roll over, and failed requests are not charged.

Self-hosted Firecrawl has no credits and no page limit. Your cost is the server, which Cloudgate sizes at 4 GB of memory because Firecrawl runs a browser, a database and a job queue, plus your AI provider if you use AI extraction. Firecrawl Cloud, the hosted version, is priced in credits.

### Hosting and licence: your server or ScrapingBee's cloud

ScrapingBee is a hosted API only, with proprietary code; you cannot run it on your own server. Self-hosted Firecrawl is the open-source edition of Firecrawl, under the AGPL-3.0, and it speaks the same API as Firecrawl Cloud, so Firecrawl's official SDKs for Python, Node and other languages, its CLI and its MCP server all work once you change the API address. It has no web screen, dashboard or accounts: you use it from code.

### Whole-site crawls, Markdown and AI extraction

The two tools start from different jobs. ScrapingBee fetches one page per request and returns its HTML, its main content as Markdown, a screenshot, or JSON picked out with CSS extraction rules or an AI query. It also has ready-made APIs for Google search results, Amazon, Walmart and YouTube.

Firecrawl is built to feed web content to AI apps. Besides scraping one page to Markdown, HTML or links, it can crawl a whole site by following its links, map every address on a site in one call, and scrape a batch of pages as one job. Pages that need JavaScript load in a bundled Chromium browser, and structured JSON extraction works with your own OpenAI key.

### Blocked pages, proxies and page actions

This is where ScrapingBee leads. Its requests go through rotating proxies, with premium and stealth proxies for harder sites and a choice of country, and its JavaScript scenarios can click, scroll, wait and fill forms before the page is returned.

Self-hosted Firecrawl has none of that. Fire-engine, Firecrawl's anti-bot and proxy service, stays in Firecrawl Cloud, as do screenshots and page actions. Requests come from your server's address, so ordinary pages load normally, but sites with strong bot protection may block them. The same is true of [Crawl4AI](../../templates/crawl4ai/), the other self-hosted ScrapingBee alternative in the catalogue, though Crawl4AI lets you add proxies of your own.
