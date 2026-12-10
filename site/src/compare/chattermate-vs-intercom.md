---
app: chattermate
vs: intercom
vsUrl: https://www.intercom.com
title: "ChatterMate vs Intercom: AI, price and hosting"
description: "ChatterMate vs Intercom: ChatterMate is a free, open-source AI support chatbot on your server; Intercom charges per seat plus $0.99 per Fin outcome."
lede: "ChatterMate or Intercom comes down to who runs the AI and how you pay: self-hosted ChatterMate is a free, open-source AI chatbot that answers from your own documents with your own AI key, while Intercom charges per seat and $0.99 for each conversation its Fin AI agent resolves. ChatterMate suits small businesses and online stores that want AI to answer first on their own server. Intercom suits teams that want a polished, fully managed service."
checked: 2026-12
glance:
  - label: Price
    app: "Free with no plan limits or message caps; you pay for the server and your AI provider"
    vs: "From $29 a seat a month billed yearly ($19 for new customers), plus $0.99 per Fin outcome"
  - label: Hosting
    app: "On your own server; ChatterMate also sells a hosted service, free for 50 AI replies a month or from $4.99"
    vs: "Intercom's cloud only, hosted in the US, EU or Australia"
  - label: Source code
    app: "Open source, Apache-2.0; some extras are only in the hosted service"
    vs: "Proprietary"
  - label: AI agent
    app: "Answers from your website, PDFs and documents, then hands over to your team"
    vs: "Fin answers from your support content and policies, then hands over to your team"
  - label: AI model
    app: "Your own key for OpenAI, Anthropic, Gemini, Mistral, xAI, DeepSeek or Groq, or a model you run"
    vs: "Intercom's own Fin; you don't choose the model"
  - label: Channels
    app: "Website chat, email, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack and SMS"
    vs: "Chat and email included; WhatsApp, SMS and phone charged per use"
  - label: Help centre
    app: "Included, with FAQ articles written by AI from your knowledge for you to review"
    vs: "Public help centre on Essential; private and multilingual from Advanced"
  - label: Mobile apps
    app: "No phone app; use the dashboard in a phone's browser"
    vs: "Intercom Conversations app for iPhone and Android"
chooseApp:
  - "You want an AI agent that answers first without a fee per seat or per resolved conversation."
  - "You want to choose your AI model, including one you run yourself, such as in Ollama."
  - "You want chats, leads and your knowledge base on your own server, under an open-source licence (Apache-2.0)."
  - "You want lead capture with HubSpot or Pipedrive sync, a help centre and a visual workflow builder in one free app."
chooseVs:
  - "You want a managed service with no server to run and no AI key to manage."
  - "You need certifications or compliance: Intercom has HIPAA support on Expert, while ChatterMate has no SOC 2, ISO or HIPAA certification."
  - "You need product tours or multibrand help centres on a mature platform."
  - "Your team answers from phones: Intercom has iPhone and Android apps, ChatterMate does not."
  - "You want a long-established product with a large integration list, where ChatterMate is a young project."
moving: "ChatterMate has no import for past Intercom conversations, so keep Intercom read-only for a while for your history. In ChatterMate, create your organization and admin account on the setup page, add your AI provider key, then add your website, help pages and PDFs so the AI agent can answer from them. To bring over your help centre, paste the address of your public Intercom help centre into ChatterMate's help centre import and review the articles it brings in. Rebuild the flows you need in ChatterMate's workflow builder, connect your support email and any WhatsApp, Instagram or Messenger accounts (these need your own Meta developer app), then replace the Intercom Messenger snippet on your website with ChatterMate's chat widget snippet. Intercom workflows, Fin's settings and reports do not carry over."
faq:
  - q: Is ChatterMate better than Intercom?
    a: "ChatterMate is better than Intercom for small businesses and online stores that want an AI agent to answer customers from their own documents, with no fee per seat or per resolution, on their own server. Intercom is better for teams that want a managed service, phone apps, compliance features such as HIPAA support, and a mature platform."
  - q: Is ChatterMate free?
    a: "Yes. Self-hosted ChatterMate is free and open source under the Apache-2.0 licence, with no plan limits or message caps, while Intercom charges for every seat. You pay your AI provider directly. To run ChatterMate you need Cloudgate and a server, which hosted Cloudgate can provide."
  - q: How much does Intercom cost compared with ChatterMate?
    a: "As of December 2026, Intercom costs $29 a seat a month on Essential ($19 for new customers), $85 on Advanced and $132 on Expert, billed yearly, plus $0.99 for each Fin outcome. Self-hosted ChatterMate has no licence fee; you pay for the server and the AI provider you connect."
  - q: Does ChatterMate have an AI agent like Intercom Fin?
    a: "Yes. ChatterMate's AI agent answers customers from your website pages, PDFs and documents and passes the chat to your team in a shared inbox when a person is needed, much like Intercom's Fin. The difference is that ChatterMate uses your own AI key or your own model, where Fin is Intercom's model, charged at $0.99 per outcome."
  - q: Can I import my Intercom data into ChatterMate?
    a: "Partly. ChatterMate can import the articles of a public help centre, such as an Intercom help centre, from its web address, but it has no import for past Intercom conversations. Keep Intercom read-only for your history."
  - q: Do I need an AI key to use ChatterMate instead of Intercom?
    a: "Yes. Self-hosted ChatterMate answers no one until you add a key for OpenAI, Anthropic, Google Gemini, Mistral, xAI, DeepSeek or Groq, or point it at a model you run yourself. Customer messages go to that provider. Intercom includes its Fin AI agent, so there is no key to manage."
sources:
  - title: Intercom pricing
    url: https://www.intercom.com/pricing
  - title: Fin AI agent
    url: https://fin.ai/
  - title: Intercom regional data hosting
    url: https://www.intercom.com/help/en/articles/6124430-regional-data-hosting
  - title: Intercom Conversations app
    url: https://apps.apple.com/app/intercom-conversations/id739927601
  - title: ChatterMate open source
    url: https://chattermate.chat/open-source/
  - title: ChatterMate pricing
    url: https://chattermate.chat/pricing
  - title: ChatterMate self-hosting
    url: https://chattermate.chat/self-hosted/
  - title: ChatterMate README
    url: https://github.com/chattermate/chattermate.chat/blob/v1.0.42/README.md
---

### ChatterMate and Intercom pricing

As of December 2026, Intercom has three plans, priced in US dollars per seat a month and billed yearly:

- **Essential**: $29 a seat, shown at $19 for new customers (35% off). The Messenger chat, a shared inbox with ticketing, reports and a public help centre.
- **Advanced**: $85 a seat. Adds the workflow builder, multiple team inboxes, round-robin assignment, a private and multilingual help centre and 20 free Lite seats.
- **Expert**: $132 a seat. Adds single sign-on, HIPAA support, SLAs and multibrand help centres.

On top of seats, Fin costs $0.99 per outcome, at most once per conversation, and nothing when it can't answer or the customer asks for a person. WhatsApp, SMS and phone are charged per use. Copilot, an AI assistant for your agents, is $29 a seat a month billed yearly or $35 monthly. There is a 14-day free trial.

Self-hosted ChatterMate has no licence fee, no seat count and no message cap. Your costs are the server and the AI provider you connect. ChatterMate recommends 2 CPU cores and 8 GB of memory to start. ChatterMate also sells a hosted service: free for 50 AI replies a month, then Starter at $4.99, Growth at $9.99 and Pro at $24.99 a month.

### Hosting, data and your AI model

Intercom runs only in its own cloud, in the US, the EU or Australia; EU and Australian hosting is for new workspaces on Advanced and Expert contracts. Fin is Intercom's own AI agent.

ChatterMate runs on a server you choose, so chats, leads and your knowledge base stay with you. It works with OpenAI, Anthropic, Google Gemini, Mistral, xAI, DeepSeek and Groq through your own key, or any OpenAI-compatible model you run yourself, such as in [Ollama](../../templates/ollama/). Customer messages still go to the AI provider you pick, and you look after the server's updates and backups.

### AI agent and handover

Both put an AI agent in front of your team. Intercom's Fin learns your support content and policies, answers in dozens of languages across chat, email, voice and social channels, can take actions such as refunds, and hands over to a person with the conversation's context.

ChatterMate's AI agent answers from your website pages, PDFs and documents, can show its sources, and can call your own tools over MCP, for example to look up an order. When a customer asks for a person or gets frustrated, it hands the chat to your team, taking business hours and who is online into account. A visual workflow builder lets you draw flows with questions, forms, conditions and a hand-over step.

### Inbox, channels and help centre

ChatterMate's shared inbox takes website chat, email, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack and SMS, with internal notes and @mentions. Meta channels and Slack need your own developer app. Snooze, saved replies, saved views and AI-drafted replies are only in the hosted service. It also captures leads in the chat, sends them to HubSpot or Pipedrive, and writes FAQ articles for a public help centre.

Intercom includes live chat, support email and ticketing on every plan, a help centre, and paid WhatsApp, SMS and phone.

### What Intercom does better

- **Managed service.** No server, no AI key, and regional data hosting.
- **Compliance.** HIPAA support on Expert; ChatterMate has no SOC 2, ISO or HIPAA certification and no phone support.
- **Phone apps.** The Intercom Conversations app for iPhone and Android.
- **Maturity.** A long-established product, where ChatterMate is a young project with a smaller community.
