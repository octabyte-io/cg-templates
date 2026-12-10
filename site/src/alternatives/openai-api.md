---
apps:
  localai:
    fit: "Covers the most of OpenAI's API: chat, image generation, speech to text, text to speech and embeddings, in OpenAI's format, so code written with OpenAI's libraries works after changing the base address and key. It adds a web interface with a ChatGPT-style chat, a gallery that installs models in one click and shows whether each fits your server's memory, and accounts where each person makes their own API keys. Open models running on the processor are slower and less capable than OpenAI's GPT models, and it has more settings to learn than Ollama."
    import: no
  ollama:
    fit: "The simplest model server here: it runs open models such as Gemma, Llama, Qwen, Mistral and DeepSeek and answers OpenAI-style requests for chat, embeddings, tool calls and images as input, and works with Open WebUI, LibreChat, n8n and OpenAI's code libraries. It has no web page, accounts or image generation; you download models through its API with the one key Cloudgate puts in front of it. The models a server without a graphics card can run are much smaller and slower than OpenAI's GPT models."
    import: no
moving: |
  There is nothing to import: moving from the OpenAI API means pointing your apps at a new address. Start by choosing an open model small enough for your server, since a model needs roughly its download size in memory. In LocalAI, register the first account, which becomes the admin, install a model from the Models page, then create an API key under your account. In Ollama, download a model through its API, sending the API key Cloudgate shows on the app's Variables page as a Bearer token. Then, in each app or script, change the OpenAI base address to your server's address ending in /v1, replace the OpenAI key with your new one, and change the model name to the one you installed. Try a few real requests and compare the answers before you switch everything, and keep OpenAI for the tasks where a larger model is clearly better.
faq:
  - q: "Can I use OpenAI's code libraries with LocalAI or Ollama?"
    a: "Yes. Both answer OpenAI-style requests, so OpenAI's Python and JavaScript libraries, and apps that let you set an OpenAI base address, work after you change the address to your server's /v1 address, the key and the model name."
  - q: "Should I choose LocalAI or Ollama?"
    a: "Choose LocalAI if you want more of OpenAI's API, including image generation and speech, plus a web chat and accounts with an API key per person. Choose Ollama if you only need chat and embeddings from one simple, widely supported model server, and will connect a chat app such as Open WebUI to it."
  - q: "Are open models as good as OpenAI's GPT models?"
    a: "Not on a small server. The open models a server without a graphics card can run are smaller, slower and less capable than OpenAI's GPT models, though they handle drafting, summaries, tagging and search over your own documents well."
  - q: "Do I need a graphics card to replace the OpenAI API?"
    a: "No. Cloudgate runs LocalAI and Ollama on the server's processor. Small models of 1 to 4 billion parameters fit a 4 GB server, and larger models need more memory and answer more slowly."
developer: "Yes, a little. Cloudgate installs the app and gives it a secure web address, but someone has to change the base address, key and model name in each app or script that calls OpenAI today. Apps with a settings field for an OpenAI-compatible address need no code at all."
---

The OpenAI API is how developers use OpenAI's models from their own apps and scripts: chat and text generation, image generation, speech to text, text to speech and embeddings for search. It is billed by usage, mostly per token of text sent and received.

Teams look for an alternative when that bill grows with every request, or when they would rather not send customer data, documents or code to an outside AI company. Some also want a model that stays the same until they choose to change it. A self-hosted model server such as LocalAI or Ollama runs open models on your own server behind an OpenAI-compatible API, so the apps you already have keep working with a new address, there is no per-token bill, and prompts never leave your server.
