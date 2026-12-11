---
apps:
  crawl4ai:
    fit: "Does ScrapingBee's fetch-and-render job on your own server, loading each page in a real Chromium browser with no per-request fee, and adds clean Markdown output and AI extraction. ScrapingBee's rotating proxies and bot-protection handling are not included: requests come from your server's address, and you add proxies of your own when you need them."
    import: no
  firecrawl:
    fit: "Fetches pages in a bundled Chromium browser on your own server and returns them as clean Markdown, HTML or a list of links, and can crawl or map a whole site as one job, with no per-request credits. Like Crawl4AI it has no rotating proxies or anti-bot handling when self-hosted, it has no screenshots, and it has no web screen: you use it through its API, SDKs, CLI or MCP server."
    import: no
moving: |
  There is nothing to import: ScrapingBee is an API, so you rewrite your requests for the new app. In Crawl4AI, build each request in its playground, copy the Python or cURL version into your code, and send Crawl4AI's API token with it. In Firecrawl, call its scrape or crawl endpoint through one of its SDKs, with your app's address as the API URL and the API key Cloudgate created. Test the sites you scrape most first, since requests now come from your server's address without ScrapingBee's proxies, and keep a small ScrapingBee plan only for sites that block your server.
faq:
  - q: "Do Crawl4AI and Firecrawl include proxies like ScrapingBee?"
    a: "No. Self-hosted Crawl4AI and Firecrawl have no proxy network, so requests come from your server's address and some sites block or challenge them. You can add proxies of your own."
  - q: "Is there a request limit in Crawl4AI or Firecrawl?"
    a: "No. Unlike ScrapingBee's monthly credits, neither has a per-request fee or quota when self-hosted; how much they fetch depends on your server, which needs at least 4 GB of memory because pages load in a real browser."
  - q: "Can I self-host ScrapingBee?"
    a: "No. ScrapingBee is a hosted API only, sold as monthly plans of credits. Crawl4AI and Firecrawl are self-hosted options: they fetch and render pages in a real Chromium browser on your own server and return clean Markdown."
developer: "Yes. Crawl4AI and Firecrawl are used through an API, an SDK or an AI assistant, so someone needs to connect them to your code or workflow tool. Cloudgate installs the app, gives it a secure web address and creates its API key; Crawl4AI also has a playground in the browser that helps you build the requests."
---

ScrapingBee is a hosted web-scraping API: you send it a link and it fetches the page with headless browsers and rotating proxies, then returns the page or the data you asked for. It is sold as monthly plans of credits and cannot be self-hosted.

Developers look for an alternative because credits run out as volume grows, and some would rather fetch pages from their own server. Crawl4AI does the fetching and rendering on your server with no per-request fee, and Firecrawl's self-hosted edition does the same through Firecrawl's API and SDKs; with either, you bring your own proxies for sites that block it.
