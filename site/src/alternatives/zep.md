---
apps:
  honcho:
    fit: "Gives your AI agents memory of each user across sessions on your own server: your app sends conversations, an AI model draws conclusions about each person in the background, and your app asks for prompt-ready context, searches past messages or asks a question in plain words. Zep builds a knowledge graph that tracks how facts change over time; Honcho builds a model of each user and agent instead. Self-hosted Honcho has no dashboard, and its background reasoning spends tokens on your OpenAI key."
    import: no
moving: |
  There is no import from Zep, so Honcho starts with an empty memory. Copy the admin token from the honcho-admin-token container's logs in Cloudgate, install Honcho's Python or TypeScript SDK and point it at your Honcho address. Change your app to send each conversation's messages to Honcho, with users and your agent as participants, and to ask Honcho for context where it asked Zep. To give Honcho some history, replay past conversations you still have into it; Honcho learns from them in the background. Run both side by side on a few users before switching over.
faq:
  - q: "Is Zep still open source?"
    a: "Partly. Zep's self-hostable Community Edition is deprecated and no longer maintained, and Zep now points developers to Zep Cloud or to Graphiti, its open-source knowledge graph engine, which you build your own memory on."
  - q: "Does Honcho build a knowledge graph like Zep?"
    a: "No. Honcho keeps a picture of each user and agent, drawn up by background reasoning, plus conversation summaries and search across past messages; its graph features are still experimental."
  - q: "Does Honcho work with OpenAI and Anthropic models?"
    a: "Yes. Honcho returns conversation context in the message format OpenAI or Anthropic models expect, whichever model your app chats with; this template runs Honcho's own reasoning on OpenAI."
cost: "Yes, Honcho is free and open source under the AGPL-3.0 licence, with no usage fee to a memory provider. You pay for your server and for the OpenAI usage its background reasoning takes on every message."
developer: "Yes. Honcho is an API with no web screen, so a developer connects it to your app's code through its Python or TypeScript SDK. Cloudgate installs it with its database and creates the admin token."
---

Zep is a hosted memory service for AI agents: your app sends it chat messages and business data, and Zep builds a knowledge graph that tracks facts and how they change over time, then returns relevant context for each prompt. It has a free plan, and paid plans are billed in credits for the data you send it. Zep's self-hostable Community Edition is no longer maintained, and running Zep inside your own cloud is offered on its Enterprise plan.

Developers look for an alternative when they want agent memory on their own server, or when credit use grows with every message. Self-hosted Honcho gives your agents memory of each user with no usage fee to a memory provider, keeping conversations and what it learns in your own database. It has no web dashboard, and its background reasoning uses your own AI provider's tokens.
