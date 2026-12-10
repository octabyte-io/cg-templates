---
apps:
  chattermate:
    fit: "Does Tidio's job with an AI agent like Lyro: a chat widget for your website that answers from your own pages, PDFs and docs, hands the chat to your team in a shared inbox, and captures leads, with the same agent on WhatsApp, Instagram, Messenger, Telegram, email and more. You connect your own AI provider key, saved replies and snooze are only in its paid hosted service, and it is a young project whose makers recommend a server with 8 GB of memory."
    import: no
  tiledesk:
    fit: "Does Tidio's core job: a chat bubble on your website, chatbots you draw without code that answer common questions and pass the chat to your team, canned responses, triggers that react to what visitors do, and WhatsApp, Messenger and Telegram connections. Lyro-style answers from your own help pages are not part of this setup, though a chatbot can ask OpenAI with your own key. It is less polished than Tidio and needs a large server."
    import: no
moving: |
  Neither app imports from Tidio, so keep Tidio until you no longer need its past conversations.

  In ChatterMate, create your organization and admin account on the first visit, add your AI provider's API key, then give the agent your website, help pages and PDFs as its knowledge. Set your business hours and invite your team so the agent knows when it can hand a chat to a person. Connect WhatsApp, Messenger or Instagram with your own Meta developer app if you used them in Tidio, then replace Tidio's snippet on your website with ChatterMate's widget snippet.

  In Tiledesk, rebuild your chatbot flows in its Design Studio, recreate your canned responses and departments, then replace Tidio's snippet on your website with Tiledesk's chat widget snippet. Connect WhatsApp Business, Messenger or Telegram with your own accounts if you used them in Tidio. Invitation and password-reset emails are not sent until you add Tiledesk's email settings, so add those before you invite your team.
faq:
  - q: "Is there an open-source alternative to Tidio's Lyro AI agent?"
    a: "Yes, ChatterMate. Its AI agent answers customers from your website, help pages and PDFs, like Lyro, and hands the chat to a person when it should not answer. You connect your own AI provider, such as OpenAI, Anthropic or Google Gemini, or a model you run yourself with Ollama."
  - q: "Can Tiledesk answer like Tidio's Lyro AI agent?"
    a: "Not in this setup. Lyro answers from your own help content, and Tiledesk's answers from your documents need its separate AI services, which this setup leaves out. A chatbot can still send a visitor's question to OpenAI with your own key through a GPT Task step."
  - q: "Do these Tidio alternatives work with WhatsApp and Messenger?"
    a: "Yes, both do, with your own accounts. ChatterMate answers on WhatsApp, Instagram, Messenger, Telegram, LINE, Slack, SMS and email with your own developer app for Meta channels and Slack, and a token for the others; Tiledesk connects to WhatsApp Business, Facebook Messenger and Telegram."
  - q: "Is there a fee per agent?"
    a: "No. Neither ChatterMate nor Tiledesk charges per agent or per chat when you host it yourself; you pay for your server and for the AI provider you connect, for what is used."
  - q: "Should I choose ChatterMate or Tiledesk?"
    a: "ChatterMate if you want an AI agent to answer from your own help content first and pass the rest to your team, like Tidio with Lyro. Tiledesk if you would rather draw your chatbot's steps yourself and have canned responses for your team."
---

Tidio is a live chat and chatbot service for small businesses and online shops: a chat widget for your website, chatbot flows, a shared inbox and Lyro, an AI agent that answers from your help content.

Businesses look for an alternative because Tidio is a monthly subscription and their customer chats are stored on its servers. A self-hosted ChatterMate gives you the chat widget, an AI agent that answers from your own content and handover to your team, with no fee per agent, on your own server. Tiledesk suits teams that prefer chatbots they design step by step, with canned responses.
