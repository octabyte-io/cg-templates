---
apps:
  blinko:
    fit: "Gives you quick capture and Markdown notes on a timeline, with tags, to-dos, attachments and voice notes, plus optional AI that searches and chats over your notes, adds tags and helps you write. The AI uses the provider or local model you connect, so without a key it is a plain notes app. It has Android and desktop apps but no iPhone app, and no importer from Mem."
    import: no
moving: |
  Blinko has no Mem importer. If you can export your Mem notes as Markdown files, Blinko imports Markdown, one file at a time or as a .zip; otherwise copy the notes you still need across by hand. Before you start, add your AI provider and its API key in Blinko's settings, such as OpenAI, Anthropic or Gemini, or a local model server such as [Ollama](../../templates/ollama/), so AI search covers your notes. Then install the desktop or Android app, point it at your Blinko address, and use the quick-note shortcut to capture new thoughts.
faq:
  - q: "Does Blinko have AI search like Mem?"
    a: "Yes, once you connect an AI provider. Blinko can search your notes in plain language, answer questions from them in a chat, suggest tags and help you write. Your notes stay on your server, and what the AI reads is sent to the provider you chose, unless you run the model yourself."
  - q: "Can I use Blinko without an AI subscription?"
    a: "Yes. Without an AI key, Blinko is a quick-capture notes app with Markdown, tags, to-dos and search. The AI features are optional."
  - q: "Is there a Blinko app for iPhone?"
    a: "No. Blinko has apps for Android, macOS, Windows and Linux, and works in any phone's browser, but there is no iPhone app."
---

Mem is an AI note-taking app: you write or paste notes, and its AI organises them, finds related notes and answers questions from everything you have saved. It runs only in Mem's cloud, with paid plans.

People look for an alternative because their notes, often personal or about work, sit on Mem's servers and are read by its AI there, and because a cloud-only app can change its plans or features at any time. Blinko gives you quick notes with optional AI search and chat on your own server, using the AI provider or local model you choose.
