---
tagline: Self-hosted AI app builder that writes and runs web apps from chat.
category: developer-tools
alternativeTo: [bolt-new, lovable, v0]
ease: some-setup
easeNote: Sign in as admin with the password Cloudgate creates, then pick an AI provider in the app and paste your API key; that provider bills your usage.
license: MIT
goodFor: Developers and small teams prototyping web apps from a prompt with their own AI key
features:
  - title: Describe an app, get working code
    text: Type what you want, such as "an order form for a bakery", and the AI writes the code and keeps changing it as you chat.
  - title: Use the AI model you choose
    text: Connect OpenAI, Anthropic, Google Gemini, OpenRouter, DeepSeek, Mistral, Groq and others, or a model on your own computer through Ollama or LM Studio.
  - title: Run and preview in the browser
    text: The app installs and runs inside your browser tab, with a code editor, a terminal and a live preview side by side.
  - title: Start from popular frameworks
    text: Blank starters cover React, Next.js, Vue, Svelte, Angular, Astro, Remix, Nuxt, Expo and more.
  - title: Bring existing code in
    text: Open a folder or ZIP file from your computer, or clone a repository from GitHub or GitLab, and keep building with AI.
  - title: Keep and roll back your work
    text: Go back to an earlier version, lock files the AI should leave alone, and download the project as a ZIP or push it to GitHub or GitLab.
  - title: Deploy from the app
    text: Publish what you build to Netlify, Vercel, GitHub or GitLab with your own account on each.
switching:
  gain:
    - Pay your AI provider for what you use instead of a monthly credit plan
    - Choose from many AI models, including ones on your own computer
    - Free and open source under the MIT licence, with every feature included
    - Full access to the code, a terminal and the files at every step
  different:
    - You need your own AI provider key, and results depend a lot on the model
    - No hosting for the apps you build; you deploy to Netlify, Vercel or GitHub yourself
    - Projects stay in each person's browser, with no team accounts or shared workspace
    - Production use in a for-profit business needs a licence from StackBlitz for the in-browser runtime
faq:
  - q: Is bolt.diy free?
    a: Yes, bolt.diy is free and open source under the MIT licence, with no paid edition. You pay for your server and for what you use through your AI provider's key. The in-browser runtime it uses, StackBlitz WebContainers, needs a commercial licence from StackBlitz for production use in a for-profit setting; prototypes and proofs of concept don't need one.
  - q: Is bolt.diy a good alternative to Bolt.new?
    a: Yes, if you are happy to bring your own AI key and host the finished apps elsewhere. bolt.diy is the open-source, community-run version of Bolt.new from StackBlitz, with the same chat, editor and in-browser preview. It has no hosting, custom domains or team accounts, and you pay your AI provider directly instead of buying Bolt.new tokens.
  - q: Is bolt.diy a good self-hosted alternative to Lovable?
    a: Yes, for people comfortable looking at code. bolt.diy builds full web apps from a chat like Lovable does, with your choice of AI model and a code editor and terminal in view. Lovable is more polished for non-technical users and hosts your apps for you; with bolt.diy you deploy them to Netlify, Vercel or GitHub yourself.
  - q: Can I move my projects from Bolt.new, Lovable or v0 to bolt.diy?
    a: Yes, the code, though not the chats; there is no import tool. Download the project as a ZIP or push it to GitHub, then use Import ZIP, Import Folder or Clone a repo in bolt.diy and keep building with prompts.
  - q: Can I use bolt.diy for client or commercial work?
    a: Yes for prototypes, but check the licence before production use. bolt.diy itself is MIT licensed, but it runs code with StackBlitz WebContainers, and StackBlitz requires a commercial licence for production use of WebContainers in a for-profit setting, such as serving customers or employees.
  - q: How do I sign in to bolt.diy the first time?
    a: Your browser asks for a username and password before bolt.diy opens, because the app has no login of its own. Use the username admin and the password Cloudgate creates, shown on the app's variables page. The chat then opens; pick an AI provider and paste your API key to start.
  - q: Where are my bolt.diy projects stored?
    a: bolt.diy keeps your chats, projects and API keys in your own web browser, not on the server. They are not shared between your devices or with teammates, and clearing your browser data erases them, so download important projects as a ZIP or push them to GitHub.
  - q: What server size do I need for bolt.diy?
    a: A medium server is enough, because the server only delivers the app; installing and running the code you build happens in each visitor's browser. Use a recent Chrome, Edge or other Chromium browser, since Safari and Firefox support is limited.
screenshots:
  - src: screenshots/workbench.webp
    alt: "The bolt.diy workbench for a project named harbor-lane-bakery: on the left the chat with the steps Initial files created and Setup the codebase and Start the application, running npm install and npm run dev, and the prompt box with the OpenRouter provider and model picker; on the right the Preview tab showing a bakery website with a Today's bakes price list and an Order for pickup form, and a terminal below reporting the app is ready; Deploy and Report Bug buttons at the top right"
    caption: "The workbench: the AI chat on the left, the running app and terminal on the right."
  - src: screenshots/code-editor.webp
    alt: "The same bakery project in the bolt.diy Code tab: a file tree with src/main.js, src/style.css, index.html and package.json, src/main.js open with highlighted code, Export and Sync menus above, a terminal below and the chat with the setup steps on the left"
    caption: "Every file the AI writes is open to read and edit, with a terminal below."
  - src: screenshots/providers.webp
    alt: "bolt.diy Settings on the Cloud Providers page: a grid of AI providers with on and off switches, including Amazon Bedrock, Anthropic, Cerebras, Cohere, DeepSeek, Fireworks, GitHub, Google, Groq, Hugging Face, Hyperbolic, Mistral, Moonshot, OpenAI, OpenRouter and Perplexity, with Anthropic, Google, OpenAI and OpenRouter turned on; a sidebar lists Local Providers, Connectors, MCP Servers and other settings"
    caption: "Turn on the AI providers you want and add your own keys."
  - src: screenshots/start-screen.webp
    alt: "The bolt.diy start screen headed Where ideas begin, with a provider and model picker, a prompt box, Import Folder, Import ZIP and Clone a repo buttons, example prompts such as a personal portfolio, a recipe finder, a markdown blog and a Kanban board, and icons for blank starters including Astro, Next.js, Vue, Svelte, Angular and Expo"
    caption: "Start from a prompt, a starter framework or your own code."
---

bolt.diy is a free, open-source AI app builder you self-host, an alternative to Bolt.new, Lovable and v0 that uses your own AI key instead of a monthly credit plan. You describe a web app in a chat, the AI model you choose writes the code, and the app installs and runs in your browser with a code editor, terminal and live preview beside the chat.

It is the community-run version of StackBlitz's Bolt.new and works with OpenAI, Anthropic, Google Gemini, OpenRouter and many other providers, or a model on your own computer. A bakery could ask for a small site with a price list and an order-for-pickup form, adjust it in plain words, then push the code to GitHub or deploy it to Netlify or Vercel.

Two honest notes: production use in a for-profit business needs a licence from StackBlitz for WebContainers, the in-browser runtime bolt.diy uses; prototyping doesn't. The project is also in maintenance mode, with fixes but no new features planned. Chats and projects stay in each person's browser, so export anything you want to keep.

Cloudgate installs bolt.diy on a server Cloudgate provides or one you connect, gives it a secure web address and adds a sign-in: sign in as admin with the password on the app's variables page, then add your AI key.
