---
tagline: A self-hosted AI workspace for chat, research, email and notes.
category: ai
alternativeTo: [chatgpt, chatgpt-plus, chatgpt-deep-research]
ease: some-setup
easeNote: You sign in as admin with the password Cloudgate generated, then add an AI provider, such as an API key or an Ollama address, in Settings.
license: AGPL-3.0-or-later
goodFor: People and small teams wanting one private AI workspace for chat, research, email and notes
features:
  - title: Chat and let agents do the work
    text: Chat with the AI model you choose, or switch to agent mode so it plans, uses tools and works through a task step by step.
  - title: Research with cited reports
    text: Deep Research searches the web privately, reads the sources and writes a report that cites them.
  - title: Write documents with AI help
    text: A document editor where you write first and ask the AI for edits and suggestions when you want them.
  - title: Sort your email
    text: Connect a mailbox over IMAP and SMTP to get summaries, tags, spam triage and reply drafts in your own style.
  - title: Keep notes, tasks and a calendar
    text: Notes, to-dos and reminders, a calendar that syncs over CalDAV, and agent tasks that run on a schedule.
  - title: Compare AI models side by side
    text: Send one prompt to several models, compare the answers blind and vote for the best one.
  - title: An assistant that remembers
    text: The assistant keeps a memory of facts and preferences and uses it across all your conversations.
  - title: Use the AI you prefer
    text: Connect an OpenAI-compatible API, another API provider, or local models through Ollama.
switching:
  gain:
    - Chat, deep research, documents, email, notes and calendar in one app
    - Your conversations, documents and memory stay on your own server
    - Choose any AI provider, or local models, instead of one company's
    - No subscription for the app itself
  different:
    - You add your own AI provider and pay it for what you use
    - A young project with no numbered releases yet; updates arrive as frequent builds
    - No phone apps; use it in your phone's browser
    - No documented way to bring over your ChatGPT chat history
faq:
  - q: Is Odysseus free?
    a: Yes, Odysseus is free and open source under the AGPL-3.0 licence, with no paid edition. You pay only for your server and for the AI provider you connect, if you use a paid one.
  - q: Is Odysseus a good alternative to ChatGPT?
    a: Yes, if you want one private workspace on your own server that adds deep research, documents, an email inbox, notes and a calendar to an AI chat, with the AI provider you choose. ChatGPT's own apps are more polished, have phone apps and need no setup, and Odysseus answers only as well as the model you connect.
  - q: How do I sign in to Odysseus the first time?
    a: Sign in to Odysseus with the username admin and the password Cloudgate generated, shown with the app's sign-in details. Then open Settings and add an AI provider, such as an OpenAI-compatible API key or the address of an Ollama server, before you start chatting.
  - q: Can Odysseus use local AI models such as Ollama?
    a: Yes, Odysseus works with Ollama and other OpenAI-compatible model servers, and its Cookbook can download and serve models itself. Local models need a machine with much more memory, and ideally a graphics card, than Odysseus alone, so they usually run on a separate computer you point Odysseus at.
  - q: Does Odysseus need a GPU, and what server size do I need?
    a: No, Odysseus needs no graphics card when the AI runs at an API provider. Cloudgate sets it up on a medium server with about 2 GB of memory, together with its private search engine and memory store.
  - q: How do I back up self-hosted Odysseus?
    a: "Back up Odysseus's data volume (odysseus-data), which holds your chats, documents, notes, uploads and accounts, and its memory volume (chromadb-data); the other volumes hold logs, downloaded models and search settings. Keep a copy of the ODYSSEUS_ADMIN_PASSWORD and SEARXNG_SECRET variables. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/chat.webp
    alt: "An Odysseus chat in dark mode: a sidebar with search and a list of chats, a question asking what Odysseus can do, and the AI's answer listing its features under headings such as AI Chat & Assistant and Email, with a model picker and an Agent or Chat switch in the message box"
    caption: "A chat: ask in plain words, or switch to agent mode and let it use tools."
    credit:
      text: "Odysseus · AGPL-3.0"
      url: https://github.com/odysseus-dev/odysseus/blob/9d0d372/website/chat.webm
  - src: screenshots/documents.webp
    alt: "Odysseus with a chat on the left asking for a drawing of a dog, and the document panel on the right previewing the cartoon dog the AI created"
    caption: "Documents open beside the chat, where you edit them yourself or with the AI."
    credit:
      text: "Odysseus · AGPL-3.0"
      url: https://github.com/odysseus-dev/odysseus/blob/9d0d372/website/document.webm
  - src: screenshots/compare.webp
    alt: "The Odysseus blind model comparison, with Model A and Model B answering the same question about how a black hole forms side by side, and Vote A, Vote B, Tie and Reveal buttons below"
    caption: "Compare: two models answer the same prompt, and you vote before you see which is which."
    credit:
      text: "Odysseus · AGPL-3.0"
      url: https://github.com/odysseus-dev/odysseus/blob/9d0d372/website/compare.webm
  - src: screenshots/home.webp
    alt: "The Odysseus home screen in dark mode, with a sidebar listing New Chat, Search, Chats, Email and tools such as Calendar, Compare, Cookbook, Deep Research, Gallery, Library, Notes, Tasks and Theme, and an empty message box in the centre"
    caption: "Every tool is one click away in the sidebar."
    credit:
      text: "Odysseus · AGPL-3.0"
      url: https://github.com/odysseus-dev/odysseus/blob/9d0d372/assets/branding/odysseus-browser.jpg
---

Odysseus is a free, open-source, self-hosted AI workspace: one app for AI chat, agents, deep research, documents, email, notes and a calendar, and an alternative to ChatGPT Business, ChatGPT Plus and ChatGPT deep research. You choose the AI behind it, a provider's API or local models through Ollama, and your conversations, documents and the assistant's memory stay on your own server.

Besides chatting, you can let agents plan and use tools to finish a task, run a research question that ends in a report with its sources, write documents with AI suggestions, and connect a mailbox to get summaries, tags and reply drafts. Notes, to-dos, reminders and a calendar that syncs over CalDAV sit in the same sidebar. A small consultancy, for example, could research a new market overnight, turn the report into a client proposal in the editor, and let Odysseus draft the follow-up emails.

Odysseus works in any browser, including on a phone, though there is no phone app. It is a young project that changes quickly, and its built-in tools are powerful, so give accounts only to people you trust.

Cloudgate installs Odysseus with its private search engine and memory store, gives it a secure web address and creates the admin password. Sign in, add your AI provider in Settings and start chatting.
