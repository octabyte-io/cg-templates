---
tagline: Self-hosted Firecrawl turns websites into clean Markdown for AI.
title: "Self-hosted Firecrawl: web scraping API for AI"
category: ai
alternativeTo: [firecrawl, scrapingbee, apify]
ease: some-setup
easeNote: There is no web screen; copy the API key Cloudgate creates and point your code, Firecrawl's SDKs, CLI or MCP server at the app's address.
license: AGPL-3.0-only
goodFor: Developers and AI teams who want Firecrawl's scrape, crawl and map API on their own server, with no credits
features:
  - title: Turn any page into clean Markdown
    text: Send a link and get the page back as tidy Markdown, HTML or a list of its links, ready for an AI model to read.
  - title: Crawl a whole website
    text: Start from one address and Firecrawl follows the site's links, returning the content of every page it reaches.
  - title: Map every page on a site
    text: Get a list of all the web addresses on a website in one call, to choose what to fetch next.
  - title: Fetch many pages at once
    text: Send a batch of links as one job and collect the results when it finishes.
  - title: Read pages that need JavaScript
    text: Pages load in a real Chromium browser, with a simple fetch as a fallback for plain pages.
  - title: Extract data with AI
    text: Add an OpenAI key and ask for the exact fields you want, such as product names and prices, as structured JSON.
  - title: Keep your Firecrawl code
    text: It speaks the same API as Firecrawl Cloud, so the official SDKs, CLI and MCP server work once you change the API address.
switching:
  gain:
    - No credits or per-page fee, only the cost of your server
    - The pages you fetch and the results stay on your own server
    - The same API, so existing Firecrawl code moves by changing the address and key
    - Open-source code under AGPL-3.0 that you can read and keep running
  different:
    - No dashboard, playground or accounts; you use it only through the API
    - No Fire-engine, proxies or anti-bot handling, so heavily protected sites may block your server
    - Agent, Interact, Browser, screenshots, page actions and Alexandria stay in Firecrawl Cloud
    - AI extraction needs your own OpenAI key
faq:
  - q: Is self-hosted Firecrawl free?
    a: Yes, self-hosted Firecrawl is free and open source under the AGPL-3.0 licence, with no credits or page limits. You pay only for your server, plus your AI provider if you use AI extraction. Firecrawl Cloud, the hosted service, is the paid version, priced in monthly credits.
  - q: What is the difference between self-hosted Firecrawl and Firecrawl Cloud?
    a: Self-hosted Firecrawl gives you the core API, scrape, crawl, map and batch scrape, on your own server. Firecrawl Cloud adds Fire-engine for blocked sites and proxies, screenshots and page actions, Agent, Interact, Browser, Alexandria data providers and a dashboard; none of those are in the self-hosted server.
  - q: How do I use self-hosted Firecrawl the first time?
    a: "Self-hosted Firecrawl has no sign-in or admin account, because it is an API without a web screen. Copy the API key Cloudgate shows on the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file), then send it as a bearer token with every request to the app's web address. Requests without the key are refused, so strangers can't use your server."
  - q: Can I use Firecrawl's SDKs, CLI and MCP server with my own server?
    a: Yes. Firecrawl's official SDKs, including Python and Node, its command-line tool and its MCP server for AI assistants such as Claude Code all let you set the API address. Point them at your Firecrawl's web address and use your Cloudgate API key.
  - q: Do I need an OpenAI key to use self-hosted Firecrawl?
    a: No. Scraping pages to Markdown, crawling and mapping sites work without any AI key. You add an OpenAI key in the setup only if you want AI features such as structured JSON extraction and summaries.
  - q: Can self-hosted Firecrawl get past bot protection?
    a: Not on its own. Self-hosted Firecrawl has no Fire-engine, the anti-bot and proxy service in Firecrawl Cloud, and requests come from your server's address, so sites with strong bot protection may block them. Ordinary pages, including ones that need JavaScript, load normally.
  - q: What server size does self-hosted Firecrawl need?
    a: Cloudgate gives Firecrawl a large server with 4 GB of memory, because it runs a browser, a database and a job queue next to the API. Firecrawl publishes no minimum size; crawling many pages at once may need a bigger server.
  - q: "How do I switch from Firecrawl Cloud to self-hosted Firecrawl?"
    a: "There is no account data to move, because Firecrawl is an API: only your code changes. Point Firecrawl's SDK, CLI or MCP server at your app's web address with the API key Cloudgate created, and add an OpenAI key in the setup if you use AI extraction. Test the sites you scrape most first, since pages Firecrawl Cloud reached through its proxies may be blocked from your server's address."
  - q: "Do I need to be a developer to use self-hosted Firecrawl?"
    a: "Someone needs to connect it to your code, an AI assistant or a workflow tool, because it has no web screen: you use it through its API, SDKs, CLI or MCP server. Cloudgate does the server side for you: it installs Firecrawl, gives it a secure web address and creates its API key."
screenshots: []
---

Self-hosted Firecrawl is the open-source edition of Firecrawl, the web scraping API that turns websites into clean Markdown and structured data for AI apps, run on your own server instead of Firecrawl Cloud. You send it a link and it returns the page without menus and clutter, or you point it at a whole site and it crawls every page it can reach.

It suits teams building their own chatbots, search or data tools that need fresh web content. A small travel agency, for example, could have its developer crawl its own website and its suppliers' public pages every week and feed the text into a customer support assistant, with no per-page credits to watch.

There is no web interface: you use Firecrawl from code, through its official SDKs for Python, Node and other languages, its command-line tool or its MCP server for AI assistants. Because it answers the same API as Firecrawl Cloud, existing code only needs a new address and key. AI extraction works with your own OpenAI key and is optional. Fire-engine, the dashboard and other Cloud features are not included.

Cloudgate installs self-hosted Firecrawl on a server Cloudgate provides or one you connect, gives it a secure web address and creates the API key that keeps it private.
