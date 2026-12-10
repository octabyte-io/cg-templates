---
tagline: Self-hosted AI models and an OpenAI-style API, no GPU needed.
category: ai
alternativeTo: [openai-api, chatgpt, openai-tts]
ease: some-setup
easeNote: Register the first account, which becomes the admin, then install an AI model from the Models page before your first chat.
license: MIT
goodFor: Teams that want private AI models and an OpenAI-style API on their own server, with no per-token bill
features:
  - title: Use apps built for OpenAI
    text: Apps and tools that let you change the OpenAI address can send their requests to your own server instead.
  - title: Chat in your browser
    text: A ChatGPT-style chat keeps your conversations on the server, with projects, files and saved agents that use tools.
  - title: Install models in one click
    text: Search a gallery of open models, see whether each fits your server's memory, and press Install.
  - title: More than text
    text: Run models for speech to text, text to speech, image creation, embeddings for search, and more.
  - title: No graphics card needed
    text: Models run on an ordinary server processor, so any server with enough memory will do.
  - title: Accounts for your team
    text: The admin approves new sign-ups, and each person creates their own API keys for the apps they connect.
  - title: Keep an eye on it
    text: An admin area shows loaded models, memory use, activity, logs and users.
switching:
  gain:
    - No per-token or per-seat bill, however much you use it
    - Prompts, files and answers never leave your server
    - Apps written for OpenAI's API work with a change of address
    - Open source under the MIT licence, with no paid edition
  different:
    - Open models are smaller and less capable than OpenAI's GPT models
    - Without a graphics card, answers come more slowly
    - It starts with no models, and each one is a large download
    - Bigger models need a server with more memory
faq:
  - q: Is LocalAI free?
    a: Yes, LocalAI is free and open source under the MIT licence, with no paid edition and no usage limits. You pay only for your server, and the open models you install from its gallery cost nothing to use.
  - q: Is LocalAI a good alternative to the OpenAI API?
    a: Yes, if privacy and a fixed cost matter more than having the strongest model. LocalAI answers in the same format as OpenAI's API, so apps built for OpenAI can switch by changing one address, and nothing leaves your server. The open models it runs are smaller than OpenAI's, and on a server without a graphics card they answer more slowly.
  - q: Does LocalAI need a GPU?
    a: No, LocalAI runs models on an ordinary server processor, and Cloudgate installs it that way. Answers come more slowly than on a server with a graphics card, so small models suit it best.
  - q: How do I sign in to LocalAI the first time?
    a: You register on your LocalAI web address, and the first account to register becomes the admin. Anyone who registers after that waits until the admin approves them. There is no default password.
  - q: How do I add an AI model to LocalAI?
    a: "You install models from LocalAI's built-in gallery: open the Models page, search, check that the model fits your server's memory, and press Install. LocalAI starts with no models, and each one is a download of hundreds of megabytes to many gigabytes."
  - q: What server size do I need for LocalAI?
    a: A server with 4 GB of memory runs small models, because a model needs about as much memory as its download size. Models with 7 to 13 billion parameters need 4 to 8 GB for the model alone, so choose a bigger server for them.
  - q: How do I back up self-hosted LocalAI?
    a: "Back up LocalAI's four volumes: localai-data (accounts, chats and files), localai-models (the models you installed), localai-backends and localai-configuration, and keep a copy of the LOCALAI_AUTH_HMAC_SECRET variable, without which your team's API keys stop working. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together."
screenshots:
  - src: screenshots/chat.webp
    alt: "A LocalAI chat in which a bakery owner asks the qwen3-0.6b model for a short window note about gluten-free sourdough on Fridays, and the model's reply below a 'Thought for 49 s' line, with the message box, tools, skills and effort settings at the bottom"
    caption: "A chat with an open model running on the server's own processor."
  - src: screenshots/home.webp
    alt: "The LocalAI home screen with a message box for the qwen3-0.6b model, shortcut buttons, recent chats, a card showing one loaded model and its memory use, and a sidebar with Projects, Files, Knowledge, Agents, Skills, Models and Administration"
    caption: "The home screen: start a chat, pick up recent ones and see which models are loaded."
  - src: screenshots/model-gallery.webp
    alt: "The LocalAI Models page searched for Gemma models, listing each model's download size, a bar showing whether it fits the server's memory in green or overruns it in red, and an Install button"
    caption: "The model gallery shows which models fit your server before you install them."
  - src: screenshots/administration.webp
    alt: "The LocalAI administration overview showing one loaded model and memory use, traffic for the last 24 hours, and one user who is the admin, with links to backends, logs, users, API keys and settings"
    caption: "The admin overview of models, memory, traffic and users."
---

LocalAI is a free, open-source, self-hosted alternative to the OpenAI API: it runs open AI models on your own server and answers in the same format as OpenAI, so apps built for OpenAI can use it instead. It needs no graphics card, and your prompts and files stay on your server.

It also has its own web interface. Your team gets a ChatGPT-style chat with projects, files and saved agents, a gallery for installing models, and an admin area with accounts, API keys and memory use. Besides chat, it runs models that turn speech into text, read text aloud, create images and power search over your documents.

A bakery could install a small model, let staff draft product descriptions and window notes in the chat, and connect its order-taking app to the same server instead of paying OpenAI per request. Open models on a processor are slower and less capable than GPT models, so small, everyday tasks suit it best.

LocalAI works with any app or tool that lets you change its OpenAI address, and it also understands requests in the Anthropic and Ollama formats. Cloudgate installs LocalAI on a server Cloudgate provides or one you connect and gives it a secure web address; register the first account, which becomes the admin, then install your first model.
