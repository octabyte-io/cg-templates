---
apps:
  chatwoot:
    fit: "Covers the core of Intercom: a chat widget for your website, a shared inbox for chat, email and social messages, canned replies, labels, team assignment and a help centre. It has fewer automation and AI features."
    import: partly
  tiledesk:
    fit: "Chatbot-first rather than inbox-first: a chat bubble on your website, no-code chatbots drawn in a visual Design Studio that answer first and hand the chat to your team, departments, canned responses, and the same chatbot on WhatsApp, Messenger and Telegram, with no fee per agent. In this setup it does not answer from your own documents like Intercom's Fin; AI replies come only from OpenAI with your own key. It is less polished, sends no email until you add email settings, and needs a large server."
    import: no
  chattermate:
    fit: "Covers Intercom with Fin: a chat widget for your website whose AI agent answers from your own pages, PDFs and docs and hands the chat to your team in a shared inbox, plus an AI-written help centre, tickets and lead capture, across website chat, WhatsApp, Instagram, Messenger, email and more. You connect your own AI provider key, saved replies and snooze are only in its paid hosted service, it has no product tours or Intercom importer, and it is a young project whose makers recommend a server with 8 GB of memory."
    import: no
  rocketchat:
    fit: "Team chat first, with customer chat built in: switch on Omnichannel in the settings and it adds a live-chat box to your website, with departments and agents who answer visitors from the same app your team chats in. It has no help centre, product tours or AI agent like Fin, and WhatsApp, SMS and Telegram need extra apps. It suits a team that wants internal chat and website chat in one place; it is open core, and the free Starter plan stops at 50 users."
    import: no
moving: |
  Export your contacts from Intercom as a CSV file and import them into Chatwoot. Past conversations cannot be imported, so keep Intercom read-only for a while. Replace the Intercom chat snippet on your website with Chatwoot's, connect your support email address and social accounts, and recreate your saved replies. Tiledesk has no Intercom importer at all: keep Intercom read-only for past conversations, build your chatbot in Tiledesk's Design Studio, and replace the Intercom snippet with Tiledesk's chat widget snippet. ChatterMate has no Intercom importer: keep Intercom read-only for past conversations, add your AI provider's API key, give the agent your website, help pages and PDFs as its knowledge, set your business hours and invite your team, then replace the Intercom snippet with ChatterMate's widget snippet. Rocket.Chat has no Intercom importer either: keep Intercom read-only for past conversations, switch on Omnichannel in Rocket.Chat's settings, add your agents and departments, and replace the Intercom snippet with Rocket.Chat's live-chat widget code.
faq:
  - q: "Does Chatwoot have a chat widget for my website?"
    a: "Yes. You paste a short snippet into your site and a chat bubble appears, with your colours and greeting."
  - q: "Is there an open-source alternative to Intercom Fin?"
    a: "Yes, ChatterMate. Its AI agent answers customers from your own website, help pages and PDFs, like Fin, and hands the chat to your team when it should not answer, with no fee per resolution; you pay the AI provider you connect for what is used. Chatwoot’s automation is simpler than Intercom’s, and most teams use it for support led by people. Tiledesk's chatbots can call OpenAI with your own key, but in this setup Tiledesk does not answer from your own documents. Rocket.Chat has no AI agent like Fin built in."
  - q: "Should I choose Chatwoot, ChatterMate, Tiledesk or Rocket.Chat?"
    a: "Chatwoot if your team answers most conversations itself across chat, email and social messages. ChatterMate if you want an AI agent like Fin to answer first from your own content and pass the rest to your team, and can give it a server with 8 GB of memory, as its makers recommend. Tiledesk if you want chatbots to answer website chat first and hand over to a person, and can give it a large server. Rocket.Chat if your team also wants Slack-style internal chat and answers website visitors from the same app."
---

Intercom is a customer messaging platform: a chat widget for your website, a shared inbox, a help centre and an AI agent called Fin that answers customers.

Businesses look for an alternative because of cost. Intercom charges per support seat, and Fin charges for each conversation it resolves, so the bill grows with both your team and your customers. Smaller teams often use only the chat widget and inbox. A self-hosted app such as Chatwoot covers those with no price per agent, and keeps customer conversations on your own server. ChatterMate suits teams that want an AI agent like Fin to answer from their own content first, without a fee per resolution. Tiledesk suits teams that want chatbots to answer website chat first and pass the rest to a person, and Rocket.Chat suits teams that want their internal chat and website chat in one app.
