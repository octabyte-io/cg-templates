---
apps:
  langflow:
    fit: "The nearest match to Flowise: a visual canvas where you connect models, prompts, agents, tools and data sources, test the flow in a chat window, then call it from your website or app as an API, or offer a project's flows to other AI apps through MCP. It works with OpenAI, Anthropic, Mistral, Groq and local models through Ollama. Like Flowise it is made for technical users, and custom components are written in Python."
    import: no
  sim:
    fit: "Builds AI agents and workflows on a canvas, like Flowise's Agentflow, with agent, condition and loop blocks, knowledge bases for your documents, built-in tables and more than 270 app integrations, and deploys a workflow as an API, a chat page or a tool for AI apps through MCP. It needs a much larger server, about 12 GB of memory to start, and single sign-on and audit logs need a paid Enterprise licence."
    import: no
  coze-studio:
    fit: "Gives you agents with prompts, knowledge bases and plugins, and workflows drawn on a canvas with model calls, conditions, loops, knowledge searches and short pieces of Python, then puts an agent on your website as a chat through its Chat SDK or exposes it through an API. It has fewer plugins than the hosted Coze, much of its plugin store targets services popular in China, and it needs a bigger server than most apps."
    import: no
  ragflow:
    fit: "Suits Flowise chatbots that answer from documents: RAGFlow reads the layout, tables and scanned text of your files, cites the passages behind each answer, and adds agent workflows drawn on a canvas, a chat widget for your website and bots for Discord, Telegram and WhatsApp. It is built around documents rather than general agents, and it needs a very large server with 16 GB of memory."
    import: no
  n8n:
    fit: "Suits Flowise flows that are really automations: n8n's AI agents, with tools, memory and vector stores, sit inside workflows that connect more than 2,000 apps, start on a schedule, a form or a webhook, and branch, loop and retry. It is fair-code under the Sustainable Use License rather than open source, and it is an automation tool with AI steps rather than a dedicated chatbot builder."
    import: no
  anythingllm:
    fit: "Covers the most common Flowise job, a chatbot that answers from your documents, without building a flow: put files into a workspace, connect your AI provider, and paste a snippet to add the chat to your website, with each answer showing its source. No-code agents can search the web and run on a schedule, but there is no canvas for branching, multi-step flows."
    import: no
  dify:
    fit: "Covers what most people built in Flowise: chatbots that answer from your documents, agents with tools, and workflows drawn on a canvas, published as a website chat widget, a web page, an API or an MCP server. It is a more finished product than Flowise, with team roles and run logs, and less open to wiring up every part yourself. It is source-available rather than open source, and needs a server with 4 GB of memory."
    import: no
moving: |
  None of these apps imports Flowise flows, so you rebuild them, and it is worth starting soon: Flowise 3.1.4, its last release, has a published security advisory with no fix, and new problems will not be fixed either. Export each flow from Flowise as JSON and keep it as a record of its nodes, prompts and settings, and note which credentials, document stores and API keys each one uses. Keep your old Flowise off the public internet while you move.

  In Langflow, sign in with the admin username and the password Cloudgate shows, add your AI provider's key, then rebuild each flow on the canvas, starting from the closest starter project. Copy each prompt across, load your documents into a vector store, test the flow in the Playground, and change your website or app to call the new flow's API instead of Flowise's. In Sim, create your account, add your AI provider's key and rebuild each Agentflow as a workflow with an Agent block, a knowledge base for its documents and a deployment as an API or chat page.

  In Dify, open the address straight after installing it and create the admin account, then add your AI provider's key. Upload each chatbot's documents as knowledge, rebuild the flow as a chatflow or workflow, and swap Flowise's chat widget or API address for Dify's.

  In Coze Studio, create your account, set your email under Admin Emails and turn off sign-ups, then add a model and an embedding model and rebuild each flow as an agent with a workflow. In RAGFlow or AnythingLLM, upload the documents your chatbot used, connect your AI provider and replace Flowise's chat widget on your website with the new embed code. In n8n, open /setup to create the owner account, then rebuild the flow as a workflow with an AI Agent step and the app steps around it.
faq:
  - q: "Is Flowise discontinued?"
    a: "Yes. Flowise's maintainers froze its code on 29 July 2026, archived the GitHub repository on 13 August 2026 and ended support on 31 August 2026. The last release, 3.1.4, gets no more updates or security fixes. Workday had acquired Flowise a year earlier, in August 2025."
  - q: "Can I keep running Flowise on my own server?"
    a: "You can, because its code stays under the Apache 2.0 licence, but it is a growing risk. Nobody fixes new security problems, its last release already has a published advisory with no fix, and its integrations will go stale as AI providers change their APIs. Use it only while you move, away from the public internet."
  - q: "Can I import my Flowise flows into Langflow?"
    a: "No. Langflow cannot read Flowise's exported JSON, so you rebuild each flow on Langflow's canvas. Both build flows from similar blocks, such as models, prompts, agents, tools and vector stores, so a flow's design usually carries over even though the file does not."
  - q: "Should I choose Langflow, Dify, Sim or n8n?"
    a: "Choose Langflow if developers build agents and chatbots to call from your own apps; it is the closest to Flowise. Choose Dify if you want to build a chatbot and publish it from the same screen, with less wiring, and a source-available licence suits you. Choose Sim if your agents mainly act in business apps such as Slack, HubSpot or Salesforce and you have a large server. Choose n8n if your flows are mostly automations between apps with some AI steps."
  - q: "Which Flowise alternative is best for a chatbot on my website?"
    a: "AnythingLLM for a simple chatbot that answers from your documents, on a small server; RAGFlow if your documents are scans, tables or long manuals and you have a server with 16 GB of memory. Coze Studio puts a full agent on your website through its Chat SDK, and Langflow does it through its API."
developer: "Partly. Cloudgate installs the app and gives it a secure web address, and you rebuild your flows in the browser, as you built them in Flowise. If your website or app called a Flowise flow through its API or showed its chat widget, a developer changes that code to use the new app instead."
---

Flowise was an open-source, low-code app for building AI agents and LLM chatbots by connecting blocks on a visual canvas, with models, prompts, tools, memory, document loaders and vector stores. Teams used it to build chatbots that answer from their documents, call each flow as an API, and embed a chat on their website. Workday acquired Flowise in August 2025.

In July 2026 its maintainers announced that Flowise would be sunset. They froze the code on 29 July, archived the repository on 13 August and ended support on 31 August 2026, saying developers rely more on coding agents and that rigid low-code workflows reach their limits. The code stays available under Apache 2.0, but nobody maintains it, so people running Flowise are moving to an app that is still developed. Langflow is the closest replacement, with the same kind of canvas; Dify, Sim, Coze Studio and n8n build agents and workflows, and RAGFlow and AnythingLLM cover chatbots that answer from your documents.
