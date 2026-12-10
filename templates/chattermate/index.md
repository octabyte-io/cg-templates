---
tagline: An AI support chatbot that answers customers, then hands off to you.
category: help-desk
alternativeTo: [intercom, chatbase, tidio, voiceflow]
ease: some-setup
easeNote: You create your organization and admin account on the setup page, add your own AI provider key, then add your website or documents and paste the chat widget onto your site.
license: Apache-2.0
goodFor: Small businesses and online stores that want AI to answer first, with people taking over
features:
  - title: Answer from your own knowledge
    text: The AI agent learns from your website pages, PDFs and documents and answers customers from them, with the sources shown if you want.
  - title: Hand chats to your team
    text: When a customer asks for a person or gets frustrated, the chat moves to a shared inbox, taking business hours and who is online into account.
  - title: Chat on every channel
    text: Answer your website chat, email, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack and SMS from one place.
  - title: Build conversations visually
    text: Drag and drop steps such as messages, questions, forms, conditions and a hand-over to a person to shape a flow, then publish it.
  - title: Capture leads
    text: The chatbot asks for a name, email and company during the chat and can send each lead to HubSpot or Pipedrive.
  - title: Publish a help center
    text: Turn your knowledge into FAQ articles, review them and publish a public help center that customers can search.
  - title: Choose your AI model
    text: Use OpenAI, Anthropic, Google Gemini, Mistral, xAI, DeepSeek, Groq or a model you run yourself, such as one in Ollama.
  - title: See how the AI is doing
    text: Track conversations, chats the AI closed against those passed to people, ratings and customer sentiment.
switching:
  gain:
    - No fee per agent or per AI answer; you pay your AI provider directly
    - Chats, leads and your knowledge base stay on your own server
    - AI answers, human hand-over, lead capture and a help center in one app
    - Your choice of AI model, including one you run yourself
  different:
    - You bring and pay for your own AI provider key, or run your own model
    - Snooze, saved replies, saved views and AI-drafted replies are only in the hosted service
    - WhatsApp, Instagram, Messenger, Slack and CRM links need your own developer app for each
    - There is no import of past Intercom, Zendesk or Chatbase conversations
faq:
  - q: Is ChatterMate free?
    a: Yes, self-hosted ChatterMate is free and open source under the Apache-2.0 licence, with no plan limits or message caps. You pay for your server and for the AI provider you connect. A few extras, such as snooze, saved replies and AI-drafted replies in the inbox, come only with ChatterMate's hosted service.
  - q: Is ChatterMate a good alternative to Intercom or Chatbase?
    a: Yes, if you want an AI chatbot that answers from your own documents, like Intercom's Fin or Chatbase, and passes hard chats to your team in a shared inbox. It has no per-agent or per-answer fee, but it is a young project with fewer integrations than Intercom and no product tours.
  - q: How do I sign in to ChatterMate the first time?
    a: ChatterMate has no default login; you create the admin account yourself. Open your ChatterMate address and it takes you to the setup page, where you enter your organization's name, website, time zone and business hours and create the admin account with your own email and password. Only one organization can be created; after that everyone signs in on the login page.
  - q: Which AI models does ChatterMate work with?
    a: ChatterMate works with OpenAI, Anthropic, Google Gemini, Mistral, xAI, DeepSeek and Groq, or any OpenAI-compatible model you run yourself, such as one in Ollama. You add your own key in the dashboard after setup; the chatbot answers no one until you do. Customer messages are sent to the provider you choose.
  - q: Can I import my conversations from Intercom, Zendesk or Chatbase?
    a: No, ChatterMate has no import for past conversations from other tools. You can import an existing help center's articles, and you train the AI agent by adding your website and documents.
  - q: What server size do I need for ChatterMate?
    a: ChatterMate recommends at least 2 CPU cores and 8 GB of memory. It uses about 1.5 GB when idle, but reading a large website or many documents into its knowledge base needs more, and on a smaller server that can fail partway through.
  - q: How do I back up self-hosted ChatterMate?
    a: "Back up the database volume (chattermate-db-data), which holds your chats, leads, knowledge base and settings, and the uploads volume (chattermate-uploads), and keep a copy of the DB_PASSWORD, JWT_SECRET_KEY, CONVERSATION_SECRET_KEY and ENCRYPTION_SECRET variables: without ENCRYPTION_SECRET your stored chats and AI keys can't be read. The other volumes hold temporary files, the AI model download and Redis working data. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/chat-widget.webp
    alt: "The ChatterMate chat widget open on a demo outdoor gear store's website: a customer asks where order TS-48213 is, and the store's assistant replies that it shipped yesterday with UPS and is due Thursday, with a track package link"
    caption: "The chat widget on a store's website, answering an order question on its own."
    credit: { text: "ChatterMate · Apache-2.0", url: "https://github.com/chattermate/chattermate.chat/blob/v1.0.42/.github/images/widget.webp" }
  - src: screenshots/workflow-builder.webp
    alt: "The ChatterMate workflow builder editing a Returns and exchanges flow: a welcome message, a question asking for the order number, a Within 30 days check that leads either to drafting a return label or handing the chat to customer care, with a palette of steps on the left"
    caption: "The visual workflow builder, with a returns flow that hands older orders to a person."
    credit: { text: "ChatterMate · Apache-2.0", url: "https://github.com/chattermate/chattermate.chat/blob/v1.0.42/.github/images/workflow-light.webp" }
  - src: screenshots/help-center-faqs.webp
    alt: "The ChatterMate help center page in the dashboard: FAQs ready to publish, grouped by topic such as Account and Gear and sizing, each answer linked to its source page or PDF, with Import, Add FAQ and Regenerate buttons"
    caption: "FAQ articles written from your knowledge, ready to review and publish as a help center."
    credit: { text: "ChatterMate · Apache-2.0", url: "https://github.com/chattermate/chattermate.chat/blob/v1.0.42/.github/images/faq-light.webp" }
  - src: screenshots/analytics.webp
    alt: "The ChatterMate analytics overview for the last 30 days, with total conversations, chats the AI closed, transfers to people and ratings for the AI and for people, above charts of conversations over time"
    caption: "Analytics showing how many chats the AI closed and how many went to your team."
    credit: { text: "ChatterMate · Apache-2.0", url: "https://github.com/chattermate/chattermate.chat/blob/v1.0.42/.github/images/analytics-light.webp" }
---

ChatterMate is an open-source AI customer support chatbot, a self-hosted alternative to Intercom's Fin, Chatbase and Tidio. It answers customers on your website chat from your own pages and documents, and passes the conversation to someone on your team when it shouldn't answer.

You add your website, help pages or PDFs, and the AI agent answers from them. When a customer asks for a person, or the chat isn't going well, it moves to a shared inbox, where your team picks it up. The same inbox takes email, WhatsApp, Instagram, Messenger, Telegram, LINE, Slack and SMS. An online shop, for example, could let the chatbot answer "where is my order?" and returns questions all evening, and find only the tricky cases waiting for a person in the morning.

ChatterMate also collects leads during a chat and sends them to HubSpot or Pipedrive, writes FAQ articles for a public help center, and works with WordPress, WooCommerce and Shopify. You bring your own AI provider key, or a model you run yourself; nothing answers customers until one is set.

Cloudgate installs ChatterMate on a server Cloudgate provides or one you connect and gives it a secure web address. Open it, create your organization and admin account, add your AI key and paste the chat widget onto your website.
