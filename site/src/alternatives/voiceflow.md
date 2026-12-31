---
apps:
  coze-studio:
    fit: "Builds AI chat agents that answer from knowledge bases of your documents, with workflows drawn on a canvas for the steps around them, and embeds them in your website with a Chat SDK or through its API, using the AI model you choose. It has no phone or voice channels, none of Voiceflow's tools for support teams, and much of its documentation and plugin store is written for users in China."
    import: no
  openlivery:
    fit: "Built for agencies that run AI chat agents for several clients: each agent answers from instructions, notes, Q&A pairs and PDFs, on WhatsApp or a website chat widget, and each client gets a branded portal where its staff take over conversations. It has no visual flow builder like Voiceflow's and no voice agents in this version, you bring your own OpenAI or Anthropic key, and a WhatsApp number linked by QR code instead of Meta's official API can be banned."
    import: no
  chattermate:
    fit: "An AI support agent rather than a general agent builder: it answers from your pages, PDFs and docs, follows workflows you draw on a canvas with conditions, forms, guardrails and handover steps, calls your own tools through MCP servers, and passes chats to your team in a shared inbox, on your website, WhatsApp, Messenger, Instagram, email and more. It cannot answer voice calls, you connect your own AI provider key, and it is a young project whose makers recommend a server with 8 GB of memory."
    import: no
  typebot:
    fit: "A lighter, no-code chatbot builder for lead capture, quizzes and support flows: drag bubbles, inputs, conditions and OpenAI or other AI steps onto a canvas, then embed the bot on your website or run it on WhatsApp. It is built around scripted flows with AI steps rather than AI agents that answer from a knowledge base, has no voice channel, and is source-available rather than open source."
    import: no
  dify:
    fit: "A general builder for AI chatbots and workflows: draw the conversation on a canvas, let it answer from your documents, test which passages a question finds, and publish it as a website chat widget, a web page or an API, with run logs to see what happened. It has no documented phone or voice channel and no inbox where your team takes over a chat, and it is source-available rather than open source."
    import: no
moving: |
  Voiceflow agents cannot be imported into Coze Studio, so rebuild them. Register your account, then in the admin area add your email under Admin Emails and turn off open registration. Add a model with your AI provider's API key and an embedding model under Knowledge Config. Create an agent, give it the instructions from your Voiceflow agent, upload your help articles into a knowledge base, and rebuild the conversation steps as a workflow. Test it in the preview with your common customer questions, then embed it on your website with the Chat SDK.

  Dify can't import Voiceflow agents either. Create the admin account as soon as it is installed, add your AI provider's key, and upload your help articles as knowledge. Create a chatflow, rebuild the conversation steps on the canvas with the same instructions, try your common customer questions in the preview, then publish it and paste the chat widget into your website.

  OpenLivery can't import Voiceflow agents either. Create your agency's owner account on the first visit, add your OpenAI or Anthropic key in Settings, then create a workspace for each client and an agent with the instructions from Voiceflow. Add the help articles as notes, Q&A pairs or PDFs, test the agent in the Playground, and connect a WhatsApp number or put its chat widget on the client's website.

  ChatterMate can't import Voiceflow agents either. Create your organization and admin account on the first visit, add your AI provider's API key, give the agent your website, help pages and PDFs as its knowledge, and rebuild your conversation steps in its workflow builder, with a Human Agent step where a person should take over. Invite your team, then put the chat widget on your website and connect any other channels you used.

  Typebot can't import Voiceflow agents either. Sign in with the code it emails you, rebuild each conversation as a flow of bubbles, inputs and conditions, and add your OpenAI or other AI provider key for steps that should answer in free text. Then embed it on your website or connect your own WhatsApp Business account.
faq:
  - q: "Can Coze Studio answer phone calls like Voiceflow?"
    a: "No. Coze Studio builds chat agents for websites and apps; it has no phone or voice channels."
  - q: "Can Coze Studio answer from our help articles?"
    a: "Yes. Upload them into a knowledge base and the agent searches it when it answers. Knowledge bases need an embedding model, which you set in the admin area."
  - q: "Should I choose Coze Studio, Dify, OpenLivery, ChatterMate or Typebot?"
    a: "Coze Studio if you want to draw multi-step workflows for a chat agent in your own website or app. Dify if you want the same kind of canvas with full English documentation and can accept a source-available licence. OpenLivery if you are an agency running agents for several clients on WhatsApp and website chat, each client with its own branded portal and a person able to take over. ChatterMate if you run customer support for your own business and want the agent, a workflow builder and a shared inbox for your team in one app. Typebot if your conversations are mostly scripted, such as lead capture, quizzes or support triage, with AI steps where needed. None of them is made for phone calls."
---

Voiceflow is a hosted platform for building AI agents for customer service, on chat and voice, with tools for teams to design, test and improve conversations.

Teams look for an alternative because Voiceflow is billed by usage and is hosted only, so conversations, knowledge and costs all sit with Voiceflow. A self-hosted Coze Studio builds chat agents over your own documents on your own server, with no usage fee of its own beyond what your AI provider charges. Dify, which is source-available, offers a similar canvas and publishes chatbots as a website widget, a web page or an API. OpenLivery is built for agencies: chat agents for each client on WhatsApp and website chat, with branded client portals. ChatterMate is built for a support team: an AI agent with a workflow builder and a shared inbox where people take over. Typebot, which is source-available, builds lighter scripted chatbots with AI steps for websites and WhatsApp.
