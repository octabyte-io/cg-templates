---
tagline: AI character chat and roleplay with the AI provider you choose.
category: ai
alternativeTo: [character-ai]
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate creates, pick your display name, then connect an AI provider with your own API key or point SillyTavern at a model server such as Ollama.
license: AGPL-3.0-only
goodFor: AI hobbyists and writers who want character roleplay and stories with their own AI provider
features:
  - title: Use the AI you choose
    text: Connect OpenAI, Claude, Google, DeepSeek, Mistral, OpenRouter, NovelAI and many more with your own key, or models on your own machine through Ollama, KoboldCpp or llama.cpp.
  - title: Create and collect characters
    text: Write characters with a description, personality and opening message, or import character cards from a file or from sites such as Chub and JanitorAI.
  - title: Run group chats
    text: Put several characters in one conversation and choose how they take turns to reply.
  - title: Keep a story's world in order
    text: Lorebooks add facts about places, people and rules to the AI's prompt only when they come up in the chat.
  - title: Speak as different personas
    text: Switch between your own names, pictures and descriptions for different stories.
  - title: Give the AI your documents
    text: Attach PDFs, e-books, web pages and notes for the AI to draw on in one chat, for one character or everywhere.
  - title: Add pictures, voices and translation
    text: Built-in extensions make images, read replies aloud, translate chats and summarize long ones, and more can be installed from the app.
switching:
  gain:
    - Pick any AI provider or your own model, and change it at any time
    - Your characters, chats and lorebooks are kept on your own server
    - Fine control over every prompt and setting, with no limits on characters
    - Free and open source, with no subscription for the app itself
  different:
    - You bring your own API key or model server, and pay that provider for use
    - Many settings and a steep learning curve; it is made for enthusiasts
    - No phone app, though the layout works in a phone's browser
    - One shared sign-in in this setup, not separate accounts
faq:
  - q: Is SillyTavern free?
    a: Yes, SillyTavern is free and open source under the AGPL-3.0 licence, with no paid edition. It has no AI model of its own, so you pay the AI provider you connect for what you use, or nothing if you run a model on your own hardware.
  - q: Is SillyTavern a good alternative to Character.AI?
    a: Yes, if you want more control and don't mind some setup. SillyTavern gives you characters, group chats, lorebooks and personas with the AI model you choose, and keeps your chats on your own server. Unlike Character.AI it has no built-in model or phone app, and it takes time to learn.
  - q: Do I need an API key to use SillyTavern?
    a: Usually, yes. You add a key from a provider such as OpenAI, Anthropic, Google or OpenRouter, or point SillyTavern at a model server you run, such as Ollama. The free, volunteer-run AI Horde works without a key, but it is slower and the app warns not to send it anything sensitive.
  - q: How do I sign in to SillyTavern the first time?
    a: Your browser asks for a username and password before the app opens. Use the username admin and the password Cloudgate creates, shown on the app's variables page. SillyTavern then asks for the name you want to use in chats.
  - q: Can I import my Character.AI chats or characters into SillyTavern?
    a: Partly. SillyTavern can import Character.AI chats saved with the CAI Tools browser extension, and character cards from Chub, JanitorAI, Pygmalion, RisuAI and other sites by pasting their link. Characters can't be copied from Character.AI itself, so you recreate them.
  - q: Can several people share one SillyTavern?
    a: No, not with separate accounts in this setup. Everyone uses the same SillyTavern sign-in and sees the same characters and chats. SillyTavern's own documentation says it is meant for personal use or people you trust, because chats and API keys are stored as plain files on the server.
  - q: How do I back up self-hosted SillyTavern?
    a: "Back up the data volume (sillytavern-data), which holds your characters, chats, lorebooks, settings and saved API keys, and the config volume (sillytavern-config); the plugins and extensions volumes hold add-ons you installed. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. See also [backup and restore](/guides/backup-and-restore/)."
  - q: What server size do I need for SillyTavern?
    a: A small server is enough, because SillyTavern is a light web app with no database and the AI itself runs at your provider or on a separate model server. Running a model yourself needs a much bigger machine, usually with a graphics card.
screenshots:
  - src: screenshots/chat.webp
    alt: "A SillyTavern chat with the built-in demo character Seraphina: the user Alex asks where they are, Seraphina replies that they are in her cottage in the Eldwood and offers to show the safe trail back to the village, with narration in grey italics and spoken lines in orange, and the message bar at the bottom"
    caption: "A story chat with a character: narration and dialogue, with your persona's messages in between."
  - src: screenshots/lorebook.webp
    alt: "The SillyTavern Worlds/Lorebooks panel with the demo lorebook Eldoria open, showing the eldoria entry expanded with its keywords eldoria, wood, forest and magical forest, its text and options, and the shadowfang, glade and power entries listed below"
    caption: "A lorebook: each entry is added to the AI's prompt when its keywords come up."
  - src: screenshots/api-connections.webp
    alt: "The SillyTavern API Connections panel with Chat Completion and OpenAI selected, an empty API key field marked Missing key, a model picker, and Connect and Test Message buttons"
    caption: "API Connections, where you add your provider's key or a model server address."
---

SillyTavern is a free, open-source app for chatting and writing interactive stories with AI characters, and a self-hosted alternative to Character.AI that works with the AI provider you choose. It has no model of its own: you connect OpenAI, Claude, Google, OpenRouter, NovelAI or a model running on your own machine, and SillyTavern handles the characters, the story and the prompt.

You create characters or import ready-made character cards, put several of them in a group chat, and keep a story's places and rules in lorebooks, so the AI remembers them only when they matter. Personas, document attachments, image making, voices and translation are built in, and extensions add more. A fantasy writer, for example, could set up a lorebook for their world, chat with three of their characters at once to test a scene, and switch to a cheaper model for drafts.

It is made for enthusiasts, with a lot of settings and a learning curve to match. It works in any browser, including on a phone, and stores characters and chats as files on your server. If you run local models, it pairs well with [Ollama](/templates/ollama/).

Cloudgate installs SillyTavern on a server Cloudgate provides or one you connect and gives it a secure web address behind a password. Sign in as admin with the password Cloudgate shows you, then connect your AI provider.
