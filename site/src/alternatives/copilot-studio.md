---
apps:
  langflow:
    fit: "Builds AI agents and document chatbots on a visual canvas: connect models, prompts, tools and your data, test the result in a chat window, then call each flow as an API or use it as a tool from other AI apps. It works with any AI provider, including local models. It is made for technical users, has no built-in publishing to Microsoft Teams or Microsoft 365, and has fewer ready-made connectors for business apps."
    import: no
  sim:
    fit: "Closer to how business teams work in Copilot Studio: agent, logic and app blocks on a canvas, over 270 app integrations, built-in tables and knowledge bases, and Chat, which builds a workflow from a description but needs a key from Sim's hosted service. Agents run as an API, a chat page, an MCP server or on a schedule, with any major AI provider or a local model. There is no Teams or Microsoft 365 publishing, it needs a large server, and single sign-on is paid."
    import: no
  coze-studio:
    fit: "The open-source edition of ByteDance's Coze: a no-code builder for agents with prompts, knowledge bases, plugins, memory and workflows drawn on a canvas, with the AI model you choose. It publishes through an API and a Chat SDK for your website, not to Teams or Microsoft 365, needs a large server, and much of its documentation and plugin store is written for users in China."
    import: no
  agenta:
    fit: "Builds agents from a plain-words description, as Copilot Studio can: Agenta's builder writes the instructions, tests the agent with you and improves it, and the agent works in your apps through MCP servers or Composio, on a schedule or on events, with approvals for actions you choose. People use the agents from its web app, Slack, Telegram or WhatsApp Business, with any AI provider or a local model. It needs a large server, and single sign-on, extra roles and an audit log need a paid key."
    import: no
  dify:
    fit: "Made for publishing as well as building: draw chatbots, agents and workflows on a canvas, let them answer from your documents, and put them on a web page, in a website chat widget, behind an API or in other AI apps through MCP, with owner, admin, editor and member roles for the team. It works with the AI provider you choose. It has no documented Teams or Microsoft 365 publishing, single sign-on is in the paid Enterprise edition, and it is source-available rather than open source."
    import: no
moving: |
  Copilot Studio agents cannot be exported to Langflow, so rebuild them. Sign in to Langflow with the admin account Cloudgate created, add your AI provider's API key, and start from one of the starter projects closest to your agent, such as a simple agent or a chatbot over documents. Copy each agent's instructions into the prompt, add the tools and data it needs, and test it in the Playground until the answers match. Then call the flow from your website or app through its API, since Langflow has no Teams publishing.

  Dify cannot import Copilot Studio agents either. Open your Dify address straight after installing it and create the admin account, then add your AI provider's key. Upload each agent's documents as knowledge, create a chatbot or agent with the same instructions, rebuild its topics as a workflow where it needs steps, and publish it as a web page or a chat widget for your site.

  Sim cannot import Copilot Studio agents either. Add your AI provider's key, then build each agent as a workflow: a trigger, an Agent block with the same instructions, the app blocks for its actions and a knowledge base for its documents. Test it with Run, check each block's output in the log, and deploy it as a chat page for your colleagues or as an API.

  Coze Studio cannot import Copilot Studio agents either. Register your account, add your email under Admin Emails in the admin area and turn off open registration, then add your AI provider's key and an embedding model. Create an agent with the same instructions, upload its documents into a knowledge base, rebuild its actions as workflows, and embed it in your website with the Chat SDK.

  Agenta cannot import Copilot Studio agents either. Sign up with the owner email you gave at setup and add your AI provider's key, then describe each agent's job to Agenta's builder, connect the apps and files it needs, and set which actions need approval. Turn scheduled or event-driven agents into automations, and connect Slack, Telegram or WhatsApp Business for the people who use them.
faq:
  - q: "Should I choose Langflow, Dify, Sim or Coze Studio?"
    a: "Choose Langflow if a developer is building agents and document chatbots to call from your own apps; it runs on a smaller server. Choose Dify if you want to publish chatbots and workflows from the browser, as a web page or website widget, without a developer for every step, and a source-available licence suits you. Choose Sim if business teams want agents that act in apps such as Slack, HubSpot or Salesforce, with tables and knowledge bases built in, and you have a large server for it. Choose Coze Studio if you want a no-code agent builder in the style of Coze, with agents you embed in your own website."
  - q: "Do Langflow, Dify, Sim, Coze Studio and Agenta work with Microsoft Teams?"
    a: "Not out of the box. None of them publishes to Microsoft 365; Agenta connects agents to Slack, Telegram and WhatsApp Business. Langflow, Dify, Sim and Coze Studio run agents through an API, so a developer can connect them to Teams or another chat tool."
  - q: "Do I need to code to use Langflow?"
    a: "Not for most flows, which you build by connecting blocks on a canvas. Langflow is still made for technical users, and building your own components means writing Python."
  - q: "What does Langflow cost to run?"
    a: "Langflow itself is free and open source under the MIT licence. You pay for your server and for your AI provider's usage, unless you run local models."
  - q: "When should I choose Agenta?"
    a: "Choose Agenta if business users should build agents the way they do in Copilot Studio, by describing the job, and use them from Slack, Telegram or WhatsApp Business, with every run's steps and cost on record. It needs a large server."
---

Microsoft Copilot Studio is Microsoft's tool for building AI agents with natural language or a visual designer, then publishing them to websites, Microsoft Teams, SharePoint and Microsoft 365 Copilot.

Teams look for an alternative because of how it is billed and where it runs. When we checked Microsoft's Copilot Studio page in November 2026, use was billed in Copilot Credits, either in prepaid credit packs or pay-as-you-go through an Azure subscription, so the cost grows with use. Agents also live in Microsoft's cloud. A self-hosted app such as Langflow, Dify or Sim builds agents with no usage fee of its own, works with the AI model you choose, and keeps your agents and API keys on your own server.
