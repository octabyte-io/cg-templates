---
tagline: Build AI chatbots, agents and workflows on a visual canvas.
category: ai
alternativeTo: [copilot-studio, voiceflow, botpress, flowise]
ease: some-setup
easeNote: Open your Dify address straight away and create the admin account, because until you do anyone with the address can claim it. Then add your AI provider's API key under Settings, as Dify includes no AI model.
license: Dify-Modified-Apache-2.0
goodFor: Teams building and publishing AI chatbots and workflows that use their own documents
features:
  - title: Draw AI workflows on a canvas
    text: Connect steps such as a model call, a document search, a condition or a piece of code, then run the workflow and check each step.
  - title: Build chatbots that follow the conversation
    text: Make a chatbot that remembers earlier messages and takes each question through the steps you set.
  - title: Answer from your own documents
    text: Import files or web pages into a knowledge base, and test which passages a search finds before you use it in an app.
  - title: Give an agent tools
    text: Write an agent's instructions, choose the tools and knowledge it can use, and try it in a test chat.
  - title: Use the AI model you choose
    text: Connect hosted models with your own API keys, or models you run yourself, and compare how a prompt does on each.
  - title: Publish what you build
    text: Share an app as a web page, put it on your website as a chat widget, call it through an API, or offer it as a tool to Claude Desktop or Cursor through MCP.
  - title: Run workflows automatically
    text: Start a workflow on a schedule or when another system calls it.
  - title: See what each run did
    text: Logs show which steps were slow and how many AI tokens a run used.
switching:
  gain:
    - No usage fee from Dify, only your server and what your AI provider charges
    - Your apps, documents and chat logs are stored on your own server
    - A choice of AI providers, including models you run yourself
    - No Dify plan limits on members, apps or runs when you host it yourself
  different:
    - No importer for bots or flows from other builders, so you rebuild them in Dify
    - No documented publishing to Microsoft Teams and no documented phone channel
    - Single sign-on, custom roles and more than one workspace need the paid Enterprise edition
    - You bring your own AI provider keys, and it needs a server with at least 2 CPU cores and 4 GB of memory
faq:
  - q: Is Dify free to self-host?
    a: Yes, Dify's Community Edition is free to self-host, including for commercial use. You pay for your server and for the AI provider you connect. Single sign-on, custom roles and multiple workspaces are in the paid Enterprise edition.
  - q: Is Dify open source?
    a: Not in the version installed here. Dify 1.21.1 is source-available, which means the code is public under Dify's own licence, Apache 2.0 with added conditions. You may not run it as a service with separate workspaces for different customers without Dify's written permission, or remove the Dify logo and copyright from its screens. The project switched its development code to the standard Apache 2.0 licence in December 2026, after 1.21.1 came out.
  - q: Is Dify a good alternative to Microsoft Copilot Studio?
    a: Yes, if you want to build AI chatbots and workflows on your own server with the AI provider you choose. Copilot Studio is billed in Copilot Credits, while self-hosted Dify has no usage fee of its own beyond what your AI provider charges. Dify has no documented way to publish to Microsoft Teams, so Copilot Studio fits better if your team works there.
  - q: Should I use Dify, n8n or Langflow?
    a: "Dify suits teams that want to build an AI chatbot or workflow and publish it as a web page or website chat. [n8n](/templates/n8n/) is for automating work between business apps, with AI steps along the way. [Langflow](/templates/langflow/) also builds AI flows on a canvas, but is aimed more at developers and is open source under the MIT licence."
  - q: How do I sign in to Dify the first time?
    a: There is no default login. Open your Dify address and create the admin account on the setup page straight away, because until then anyone who opens the address can claim it. Then add an AI provider under Settings. To add colleagues, invite them by email address; if you have not set up email sending, copy the link from the invitation window and send it yourself.
  - q: Is my data private with self-hosted Dify?
    a: Partly. Your apps, documents and chat logs stay on your own server, but prompts and the document passages used to answer them go to the AI provider you connect, unless you run the model yourself. Cloudgate installs Dify with its anonymous usage reporting turned off.
  - q: "Can I move my chatbots from Copilot Studio, Voiceflow or Botpress to Dify?"
    a: "Not automatically. Dify has no importer for bots or flows from other builders, so you rebuild each one on its canvas with the same instructions and steps. Upload your documents again as a knowledge base."
  - q: How do I back up self-hosted Dify?
    a: "Back up Dify's database (dify-db-data), uploaded files (dify-storage) and plugins (dify-plugins) together, and keep a copy of the SECRET_KEY variable. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage. It does not copy variables, so save the key from the stack's [Variables tab](https://cloudgate.octabyte.io/docs/guide/compose-stacks#set-variables-for-the-compose-file) somewhere safe."
screenshots:
  - src: screenshots/workflow-editor.webp
    alt: "The Dify workflow canvas during a test run: an LLM step using GPT-4o is running between a finished step and an End step, with a list of steps to add on the left, including Knowledge Retrieval, Question Classifier, IF/ELSE, Code and HTTP Request, and the test run details on the right"
    caption: "Dify's own picture of the workflow canvas, with the steps you can add on the left and a test run on the right."
    credit:
      text: "Dify · Apache-2.0"
      url: https://github.com/langgenius/dify/blob/main/web/public/screenshots/light/Workflow@3x.png
  - src: screenshots/chatflow-preview.webp
    alt: "A Dify chatbot with Start, LLM and Answer steps joined on the canvas, beside a preview chat where someone asks about today's weather and gets a written forecast"
    caption: "A chatbot's steps on the canvas, with a preview chat to test it."
    credit:
      text: "Dify · Apache-2.0"
      url: https://github.com/langgenius/dify/blob/main/web/public/screenshots/light/Chatflow@3x.png
  - src: screenshots/knowledge-pipeline.webp
    alt: "A Dify knowledge pipeline where File Upload, Notion, Jina Reader and Firecrawl sources feed a Doc Extractor and a General Chunker, with a test run panel listing web pages collected by Firecrawl"
    caption: "Files, Notion pages and web pages being prepared for a knowledge base."
    credit:
      text: "Dify · Apache-2.0"
      url: https://github.com/langgenius/dify/blob/main/web/public/screenshots/light/Pipeline@3x.png
  - src: screenshots/agent-editor.webp
    alt: "The Dify agent editor with instructions, variables, knowledge and tools on the left, an open tool list showing Bing, DuckDuckGo, Google, DALL-E and Notion, and a test chat with a travel assistant answering a question about hotels in Bali"
    caption: "Choosing tools for a travel assistant and trying it in a test chat."
    credit:
      text: "Dify · Apache-2.0"
      url: https://github.com/langgenius/dify/blob/main/web/public/screenshots/light/Agent@3x.png
---

Dify is a self-hosted visual builder for AI chatbots, agents and workflows, and an alternative to Microsoft Copilot Studio, StackAI and Voiceflow. You connect steps on a canvas, add your own documents, choose the AI model and publish the result as a web page or a chat on your website.

It suits teams that want to build AI apps without writing everything in code. A furniture shop, for example, could load its delivery rules, care guides and returns policy into Dify, build a chatbot that answers from them, test it, and add it to the shop's website as a chat widget.

Dify works with hosted AI models through your own API keys, or models you run yourself. Your other systems can call its apps through an API, and AI tools such as Claude Desktop and Cursor can use them through MCP. The code is public, but this version's licence adds conditions to Apache 2.0.

Cloudgate installs Dify and the services it needs on a server Cloudgate provides or one you connect, and gives it a secure web address. Create the admin account straight away, then add your AI provider's key. This setup leaves out two parts of Dify: the new Agents area, which is still in beta, and live co-editing of a workflow. The standard agent apps are included.
