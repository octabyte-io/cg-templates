---
apps:
  sillytavern:
    fit: "Does Character.AI's main job, chatting with AI characters, with far more control: you write or import character cards, put several characters in one group chat, give stories lorebooks the AI remembers, and pick the model from OpenAI, Claude, Google, OpenRouter, DeepSeek, Ollama and many other providers and model servers. It has no model of its own, so you pay the provider you connect or run a model yourself, and it is made for advanced users, with many settings, a steeper start and no phone app; it works in a phone's browser."
    import: partly
moving: |
  Character.AI lets you request an export of your account data, but SillyTavern doesn't read that format, so plan to bring characters across by hand. In SillyTavern, create each character you used, with its name, description and first message, or import a ready-made character card from a file or by URL from sites such as Chub. Chats exported from Character.AI with the third-party CAI Tools browser extension can be imported into SillyTavern; without it, old chats stay on Character.AI.

  Before your first chat, sign in with the username admin and the password Cloudgate shows, choose your display name, and connect an AI provider under API Connections with your own API key, or point SillyTavern at a model server such as Ollama. Nothing answers until a provider is connected. Keep your Character.AI account until the characters you care about work the way you want.
faq:
  - q: "Can I use SillyTavern without paying for an AI model?"
    a: "Partly. SillyTavern itself is free, and it can use AI Horde, a free crowdsourced service that is slower and not meant for private chats, or a model you run yourself on a computer with a suitable graphics card. Most people connect a paid provider such as OpenAI, Claude or OpenRouter and pay it for what they use."
  - q: "Can I import my Character.AI characters and chats into SillyTavern?"
    a: "Chats, yes, if you export them with the third-party CAI Tools browser extension; SillyTavern imports that format. Characters cannot be imported from Character.AI directly, so you recreate them or import character cards from other sites by URL."
  - q: "Is SillyTavern harder to use than Character.AI?"
    a: "Yes. SillyTavern says itself that it is aimed at advanced users: you choose and connect a model, and there are many settings for prompts, characters and lore. In return you control the model, the prompts and where your chats are kept."
  - q: "Is there a SillyTavern phone app?"
    a: "No. SillyTavern has no official phone app, but its layout works in a phone's browser, so you open your SillyTavern address on your phone."
  - q: "Can several people share one SillyTavern?"
    a: "Not as set up here. This template runs SillyTavern for one person behind a password, and SillyTavern's own docs say not to use it with untrusted users, since chats and API keys are stored on the server in plain text. Keep it to yourself or people you trust."
---

Character.AI is a hosted app for chatting with AI characters, made by others or by you, powered by its own language models. Messaging is free, and an optional c.ai+ subscription adds faster replies, skipped waiting rooms and early access to new features.

People look for a Character.AI alternative when they want to choose the AI model behind their characters, control the prompts and lore in detail, or keep their chats on a server of their own rather than in someone else's app. Self-hosted SillyTavern is a free, open-source interface for exactly that: character cards, group chats, lorebooks and personas, connected to the AI provider or model server you pick. It takes more setup than Character.AI and you pay your AI provider directly, so it suits hobbyists and writers who want control more than a ready-made app.
