---
tagline: Self-hosted memory for AI agents that remember each user.
category: ai
alternativeTo: [zep]
ease: some-setup
easeNote: There is no web screen; copy the admin token from the honcho-admin-token container's logs in Cloudgate and use it with Honcho's Python or TypeScript SDK.
license: AGPL-3.0-only
goodFor: Developers building AI agents and chatbots that should remember each user across conversations
features:
  - title: Remember people across conversations
    text: Your app sends Honcho its conversations, and Honcho keeps an up-to-date picture of each user so no new chat starts from nothing.
  - title: Learn in the background
    text: An AI model reads new messages after they arrive and draws conclusions about each person, such as what they prefer, then tidies its memory over time.
  - title: Ask what it knows
    text: Ask in plain words, such as "what does this customer prefer?", and get an answer drawn from everything Honcho has learned.
  - title: Get context ready for a prompt
    text: Fetch a conversation's recent messages and summary in the format OpenAI or Anthropic models expect, within a size limit you set.
  - title: Search past conversations
    text: Find earlier messages across users and sessions by meaning and by keyword together.
  - title: Model users and agents alike
    text: Users, agents and groups are all participants, so Honcho can also keep track of what one participant knows about another.
  - title: Keep apps apart
    text: Separate workspaces keep each app's memory on its own, and access tokens can be limited to one workspace, user or session.
switching:
  gain:
    - No usage fee to Honcho's makers; you pay only your server and your OpenAI usage
    - Conversations and what Honcho learns about your users stay in your own database
    - Open-source code under AGPL-3.0 that you can read and keep running
    - The same API as the hosted Honcho, so the official SDKs work with your server's address
  different:
    - No web dashboard; the hosted service's dashboard and playground are not part of the server
    - Needs your own OpenAI API key, and the background reasoning spends tokens on every message
    - New messages take a moment to show up in what Honcho knows, because it learns in the background
    - Someone has to connect it to your app's code
faq:
  - q: Is Honcho free and open source?
    a: Yes, Honcho is free and open source under the AGPL-3.0 licence, and no feature of the server is held back for a paid plan. You pay for your server and for the OpenAI usage its background reasoning takes. Plastic Labs, its maker, also sells a hosted Honcho service.
  - q: What is the difference between self-hosted Honcho and the hosted service?
    a: Self-hosted Honcho is the same memory API on your own server, using your own OpenAI key, with no usage fee to Plastic Labs. The hosted service adds a web dashboard, an API playground, analytics, team members and its own reasoning models; none of those come with the self-hosted server.
  - q: How do I connect to self-hosted Honcho the first time?
    a: "Honcho has no sign-in screen, because it is an API. Open the logs of the honcho-admin-token container in Cloudgate ([how](https://cloudgate.octabyte.io/docs/guide/compose-stacks#read-a-containers-logs-and-open-a-shell)), copy the admin token it prints, and pass it with your app's web address to Honcho's Python or TypeScript SDK. Every request needs a token, so strangers can't read your users' memory; treat the admin token like a password."
  - q: Do I need an OpenAI API key for Honcho?
    a: Yes, Cloudgate asks for an OpenAI API key during setup, because Honcho uses OpenAI models to read conversations, build its memory of each user and answer questions about them. The project also supports other providers such as Anthropic, Gemini or OpenRouter, but this template sets up OpenAI only.
  - q: Is Honcho a good alternative to Mem0 or Zep?
    a: Yes, if you want agent memory on your own server with no usage fee to a memory provider. Honcho keeps a model of each user and agent, built by background reasoning, and answers questions about them in plain words; Mem0's platform and Zep Cloud are hosted services. Compare them with your own conversations, since each project publishes its own benchmark results.
  - q: What can I build with Honcho?
    a: Anything where an AI should remember people, such as chatbots, tutors, companions or coding agents. Its makers publish SDKs for Python and TypeScript, a command-line tool and memory plugins for coding agents such as Claude Code, Codex and Cursor.
  - q: What server size do I need for Honcho?
    a: Cloudgate gives Honcho a medium server with 2 GB of memory, enough for its API, its background worker, a PostgreSQL database and a cache. The project publishes no minimum size, and most of the heavy work happens at OpenAI.
  - q: How do I back up self-hosted Honcho?
    a: "Back up Honcho's PostgreSQL volume (honcho-db-data), which holds every workspace, conversation and what Honcho has learned; the Redis volume (honcho-redis-data) holds only a cache. Keep a copy of the DB_PASSWORD and AUTH_JWT_SECRET variables, since a new secret makes every existing token stop working. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back."
screenshots: []
---

Self-hosted Honcho is an open-source memory server for AI agents and chatbots, made by Plastic Labs, and a free alternative to hosted memory services such as Mem0 and Zep: your app sends it conversations, and Honcho learns about each user so your agents remember people from one session to the next.

It works in the background. After each message arrives, an AI model reads it, draws conclusions about the person, such as their preferences, and keeps a summary of each conversation. Your app then asks Honcho for prompt-ready context or asks it a question in plain words. A small online tutoring business, for example, could have its homework helper remember which topics each pupil struggled with last week and pick up where they left off.

There is no web interface: developers use it from code through Honcho's Python and TypeScript SDKs, which point at your server's address. Its makers also publish memory plugins for coding agents such as Claude Code, Codex and Cursor. It needs an OpenAI API key, and its background reasoning spends tokens on every message.

Cloudgate installs Honcho on a server Cloudgate provides or one you connect, with its database, gives it a secure web address, turns on token sign-in and prints the admin token in the honcho-admin-token container's logs.
