---
app: fess
vs: glean
vsUrl: https://www.glean.com
title: "Fess vs Glean: price, search and hosting"
description: "Fess vs Glean: Fess is free, open-source search on your own server; Glean is a managed AI assistant sold by quote. Compare price, connectors and AI."
lede: "Fess or Glean comes down to cost and the kind of search you need: Fess is a free, open-source search engine that runs on your own server, while Glean is a managed AI assistant sold by quote after a demo. Fess suits offices that want one search page for their websites, intranet and shared drives, with AI answers as an option. Glean suits larger companies that want AI answers across hundreds of cloud apps, phone apps and a vendor that runs it all."
checked: 2026-12
glance:
  - label: Price
    app: "Free, with no paid edition and no price per user; you pay only for the server"
    vs: "No public prices; Glean is sold by quote after a demo"
  - label: Hosting
    app: "On your own server; its makers sell optional support"
    vs: "Glean's cloud, or a Glean-managed tenant in your own Google Cloud or AWS account"
  - label: Source code
    app: "Open source, Apache-2.0"
    vs: "Proprietary"
  - label: What it searches
    app: "Websites, intranets, Windows shared folders, file systems and databases it crawls on a schedule"
    vs: "Your company's cloud apps, through more than 275 ready-made connectors"
  - label: Cloud app connectors
    app: "Plugins for Slack, Google Workspace, Office 365, SharePoint, Confluence, Jira, Box, Dropbox and Salesforce"
    vs: "More than 275 connectors, with each app's permissions inherited"
  - label: AI answers
    app: "Optional AI search mode, off by default; connect OpenAI, Gemini, Amazon Bedrock or a local Ollama model"
    vs: "AI assistant at the core, with models from Anthropic, OpenAI, Google and Amazon, or your own key"
  - label: Search on your public website
    app: "Yes, a search box you embed in your own site, with no ads"
    vs: "Not what Glean is for; it searches your company's own work apps"
  - label: Mobile apps
    app: "None; the search page works in a phone's browser"
    vs: "iPhone and Android apps"
chooseApp:
  - "You want no licence fee and no price per user: Fess is free for personal and commercial use."
  - "Your documents sit on websites, an intranet, Windows shared folders or databases, which Fess crawls directly."
  - "You want your index, files and search history on your own server."
  - "You want search that works without AI, and AI answers only when you choose a provider."
  - "You also want a search box on your public website in place of Google's site search."
chooseVs:
  - "Your knowledge lives across many cloud apps: Glean lists more than 275 connectors, where Fess has plugins for about a dozen services, each set up with that service's credentials."
  - "You want answers that inherit each app's sharing settings out of the box."
  - "You want an AI assistant first, not a search engine with an AI option."
  - "Your staff ask from their phones: Glean has iPhone and Android apps."
  - "You want a managed service that Glean sets up, upgrades and monitors, even when it runs in your own cloud account."
moving: "Nothing is exported from Glean; Fess builds its own index from your sources. Sign in to the Fess admin console with the admin password Cloudgate created, add your websites under Crawler, then Web, and your shared folders under File System, then start the Default Crawler from System, then Scheduler. Nothing is searchable until the first crawl has run. For cloud apps such as Slack, Confluence or Google Workspace, install the connector plugin from the Plugin page and give it that service's credentials. Set up sign-in through LDAP, Active Directory or single sign-on so results follow who is signed in. Turn on AI answers only once you have chosen a provider. Glean's agents, saved answers and usage history do not carry over."
faq:
  - q: Is Fess better than Glean?
    a: "Fess is better than Glean for offices that want free, self-hosted search over their websites, intranet, shared drives and databases, with AI answers as an option. Glean is better for companies that want an AI assistant across hundreds of cloud apps, with permissions inherited, phone apps and a fully managed service."
  - q: Is Fess free?
    a: "Yes. Fess is free and open source under the Apache 2.0 licence, for personal and commercial use, with no paid edition and no price per user, while Glean is sold by quote. To run Fess you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Glean cost compared with Fess?
    a: "As of December 2026, Glean shows no prices on its pricing page and asks you to book a demo. Fess has no licence fee at any team size; you pay for the server it runs on and, if you turn on AI answers, your AI provider."
  - q: Does Fess have AI answers like Glean?
    a: "Yes, Fess has AI answers, but unlike Glean they are optional. Fess has an AI search mode that answers questions in plain language with links to its sources; it is off by default until an admin connects OpenAI, Google Gemini, Amazon Bedrock or a local Ollama model. Glean is built around its AI assistant."
  - q: Can I move my Glean data to Fess?
    a: "There is nothing to export from Glean into Fess. Fess crawls your websites, shared folders and databases itself, and its connector plugins reach apps such as Slack, Confluence and Google Workspace, so you set up each source again in Fess."
  - q: Can I self-host Glean like Fess?
    a: "Not in the way you self-host Fess. Glean runs in its own cloud, or as a Glean-managed tenant inside a company's own Google Cloud or AWS account, which Glean still upgrades and monitors. Fess is software you install and run on any server yourself."
sources:
  - title: Glean pricing
    url: https://www.glean.com/pricing
  - title: Glean connectors
    url: https://www.glean.com/platform/connectors
  - title: Glean deployment models
    url: https://docs.glean.com/get-started/build/about-deployment
  - title: Glean mobile apps
    url: https://docs.glean.com/administration/management/features/mobile
  - title: Glean bring your own key
    url: https://docs.glean.com/administration/assistant/configuration/byok
  - title: Fess
    url: https://fess.codelibs.org/
  - title: Fess on GitHub
    url: https://github.com/codelibs/fess
  - title: Fess AI search (RAG) configuration
    url: https://fess.codelibs.org/stable/config/rag-chat.html
  - title: Fess prerequisites
    url: https://fess.codelibs.org/stable/install/prerequisites.html
---

### Fess and Glean pricing

As of December 2026, Glean's pricing page shows no plans or prices. It asks you to book a demo, and Glean sells to businesses by quote.

Fess is free under the Apache 2.0 licence, for personal and commercial use. There is no paid edition and nothing is locked. Its makers sell optional commercial support for setup, customization and tuning. Your costs are:

- **The server.** Fess runs two Java services, Fess itself and the OpenSearch index under it. Its makers ask for at least 2 CPU cores, 4 GB of memory and 10 GB of disk, and suggest 4 cores and 8 GB of memory or more for production.
- **An AI provider, only if you want AI answers.** OpenAI, Gemini and Amazon Bedrock bill you for what you use; a local Ollama model needs a server that can run it.

### Hosting: your own server or Glean's cloud

Glean runs in its own cloud by default. Large customers can have Glean run a single-tenant copy inside their own Google Cloud or AWS account, still upgraded, patched and monitored by Glean.

Fess runs on a server you choose, so the index, your files' text and the search logs stay with you. The trade-off is that you look after the server, its updates and its backups. A hosted server also needs network access to any shared folder you want it to crawl, such as an office file server.

### Search engine or AI assistant

The two tools start from different places. Glean is an AI assistant first: people ask questions, and it answers from their company's apps with links to the sources.

Fess is a search engine first. Its crawler visits your websites, intranet, Windows shared folders, file systems and databases on a schedule, reads the text inside PDF, Word, Excel, PowerPoint and ZIP files, and gives your team a search page with suggestions, highlighted matches and filters by date, size and file type. Its optional AI search mode adds plain-language answers with numbered source links, using the same search results and access rules.

Fess can also put a search box on your public website, a free replacement for Google's site search with no ads.

### Connectors and permissions

Glean lists more than 275 ready-made connectors and inherits each app's permissions, so people see only what they may open.

Fess reaches cloud apps through connector plugins: Slack, Google Workspace, Office 365, SharePoint, Confluence and Jira, Box, Dropbox, Salesforce, Amazon S3 and Git. You install each from the admin console and set it up with that service's credentials. Fess filters results by role and by who is signed in, with single sign-on through LDAP, Active Directory, SAML, OpenID Connect, SPNEGO or Microsoft Entra ID.

### Where people search

Glean has a web app and iPhone and Android apps. Fess has a web search page that also works in a phone's browser, a REST API for other systems, and search logs that show the top searches and the ones that found nothing.
