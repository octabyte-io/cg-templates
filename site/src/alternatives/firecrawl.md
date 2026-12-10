---
apps:
  firecrawl:
    fit: "The same scrape, crawl, map and batch-scrape API as Firecrawl's cloud, run on your own server under the AGPL-3.0 licence, so Firecrawl's SDKs, CLI and MCP server work by changing the API address and key. It leaves out the cloud's anti-bot proxies, screenshots and page actions, web search, agent features and dashboard, and AI extraction needs your own AI provider key."
    import: no
  crawl4ai:
    fit: "Does the same main job, turning pages into clean Markdown or structured JSON for AI tools, loading each page in a real browser, with AI extraction through any provider, an MCP endpoint and a playground, under the Apache-2.0 licence. Firecrawl's hosted API is quicker to start with and manages proxies and blocked pages for you; with Crawl4AI you bring your own proxies, rewrite your Firecrawl calls for its API, and there is no web search or scheduler."
    import: no
moving: |
  There is no account data to move, since both apps are APIs: only your code changes. With self-hosted Firecrawl, keep your code and point Firecrawl's SDK, CLI or MCP server at your app's address with the API key Cloudgate created, and add an OpenAI key in the app's settings if you use AI extraction. With Crawl4AI, try your usual pages in its playground, copy the matching Python or cURL request, and rewrite your Firecrawl calls for Crawl4AI's endpoints, sending its API token with each request. Either way, pages that Firecrawl's cloud reached through its proxies may be blocked from your server's address, so test those first and add proxies of your own if needed. Run both side by side until the results match.
faq:
  - q: "Can I self-host Firecrawl?"
    a: "Yes. Firecrawl's core is open source under the AGPL-3.0 licence and runs on your own server with the same v2 API as Firecrawl's cloud, for scrape, crawl, map and batch scrape. Some features stay in the paid cloud: anti-bot proxies, screenshots and page actions, web search, agent features and the dashboard."
  - q: "Should I choose self-hosted Firecrawl or Crawl4AI?"
    a: "Choose self-hosted Firecrawl if your code already uses Firecrawl's API or SDKs, since it only needs a new API address and key. Choose Crawl4AI if you are starting fresh and want a playground in the browser and the more permissive Apache-2.0 licence."
  - q: "Can self-hosted Firecrawl or Crawl4AI get past bot protection like Firecrawl's cloud?"
    a: "Not on their own. Requests come from your server's address, and neither includes a proxy network or Firecrawl's cloud anti-bot engine, so some sites block or challenge them; you can add proxies of your own."
developer: "Yes. Both are used through an API, an SDK or an AI assistant, so someone needs to connect them to your code or workflow tool. Cloudgate installs the app, gives it a secure web address and creates its API key; Crawl4AI also has a playground in the browser that helps you build the requests."
---

Firecrawl is a web-data API for AI: send it a link or a whole site and it returns clean Markdown or structured JSON, with the browsers and proxies run for you. Its hosted cloud is a paid service priced in credits per page, and its core code is also published as open source under the AGPL-3.0 licence.

Developers look for an alternative to the hosted API because the bill grows with every page crawled, and because pages fetched for internal AI tools may be better kept on their own servers. Firecrawl's own self-hosted edition keeps the same API with no credits, so existing code moves with a new address and key. Crawl4AI does the same fetch-and-convert job under a more permissive licence. With either, you handle proxies and blocked sites yourself.
