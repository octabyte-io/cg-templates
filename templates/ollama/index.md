---
tagline: Self-host open AI models behind a private, OpenAI-style API.
category: ai
alternativeTo: [openai-api]
ease: some-setup
easeNote: Ollama starts with no model and no web page, so you download a model through its API with your API key, then connect a chat app or your own code to it.
license: MIT
goodFor: Teams wanting a private AI model their chat apps, automations and code can call
features:
  - title: Run open AI models yourself
    text: Download models such as Gemma, Llama, Qwen, Mistral or DeepSeek from the Ollama library and run them on your own server.
  - title: Use the OpenAI-style API
    text: Apps and code written for OpenAI's API can switch to Ollama by changing the web address and key.
  - title: Plug in your favourite chat app
    text: Open WebUI, LibreChat, LobeHub and AnythingLLM can use Ollama as their AI model.
  - title: Let models use tools and read images
    text: Models that support it can call your functions, return answers in a fixed JSON shape, and describe images.
  - title: Power search over your documents
    text: Embedding models turn text into vectors for search by meaning and for chat over your own files.
  - title: Make your own model variants
    text: Save a model with your own instructions and settings, or import model files you already have.
  - title: Keep it private with a key
    text: Every request needs your API key, so only your apps and people you give the key can use it.
switching:
  gain:
    - No bill per token; you pay only for the server
    - Prompts and answers stay on your own server
    - The same OpenAI-style requests most apps and code libraries already send
    - Choose and swap open models yourself, with no account at an AI company
  different:
    - The models a server without a graphics card can run are much smaller than OpenAI's GPT models
    - Answers come more slowly, especially from larger models
    - OpenAI's API compatibility is partial, and some features such as image generation are missing
    - There is no chat window of its own; you connect a chat app or your own code
faq:
  - q: Is Ollama free?
    a: Yes, Ollama is free and open source under the MIT licence, and models you run on your own server have no usage fee. You pay only for the server. Ollama's paid plans are for its separate cloud models, which this setup does not use.
  - q: Is Ollama a good alternative to the OpenAI API?
    a: Yes, for private, low-cost work such as drafting, summaries, tagging and search over your own documents. Ollama answers the same OpenAI-style requests, so most apps only need a new address and key, but the open models a small server runs are less capable and slower than OpenAI's GPT models.
  - q: Does Ollama have a web chat page?
    a: No, Ollama is a model server with an API, and its web address only says "Ollama is running". For a ChatGPT-style chat, connect a chat app such as Open WebUI, LibreChat, LobeHub or AnythingLLM to it with your Ollama address and API key.
  - q: How do I start using Ollama the first time?
    a: "You use the API key Cloudgate creates for it, shown on the app's Variables page; there is no admin account, and every request sends the key as a Bearer token. Ollama starts with no model, so first download one through the API, for example a small model such as gemma3:1b, then point your chat app or code at the address. The ollama command-line tool can't send the key, so use the API or an app."
  - q: Do I need a graphics card to run Ollama?
    a: No, this setup runs models on the server's processor, with no graphics card. A model needs roughly its download size in memory, so the 4 GB size fits small models of 1 to 4 billion parameters, and 7 to 8 billion parameter models want 8 GB. Answers are fine for small models and background jobs but slow for big ones.
  - q: Does Ollama send my prompts anywhere?
    a: No, models you run locally keep prompts and answers on your server; Ollama's own FAQ says it does not see your prompts or data when you run locally. Only its optional cloud models, which need an ollama.com account and are not set up here, send requests to Ollama's servers.
  - q: How do I back up self-hosted Ollama?
    a: "Back up its one volume (ollama-data), which holds the models you downloaded and any you made, and keep a copy of the API_KEY variable; models from the library can also be downloaded again. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots: []
---

Self-hosted Ollama runs open AI models, such as Gemma, Llama, Qwen and Mistral, on your own server and answers through a private API, so it can stand in for the OpenAI API in the apps and code you already use. There is no bill per request, and prompts and answers stay on your server.

Ollama is a model server, not a chat app: it has no web page of its own. You download the models you want, then connect anything that speaks the OpenAI-style API. A small accounting firm, for example, could connect Ollama to Open WebUI for a private staff chat, and to an n8n workflow that sorts incoming emails, without sending client details to an AI company.

It works with Open WebUI, LibreChat, LobeHub, AnythingLLM, n8n, OpenAI's code libraries and Ollama's own libraries for Python and JavaScript, and it also offers embeddings for search over your documents. For AI character chat and roleplay with your local models, pair it with [SillyTavern](/templates/sillytavern/).

Cloudgate installs Ollama on a server Cloudgate provides or one you connect, gives it a secure web address, and puts an API key in front of it, because Ollama has no sign-in of its own. It runs on the processor, with no graphics card, so it suits small and mid-sized open models.
