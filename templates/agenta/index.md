---
tagline: Self-hosted Agenta, a shared workspace for your team's AI agents.
category: ai
alternativeTo: [claude-cowork, lindy, relevance-ai, copilot-studio]
ease: some-setup
easeNote: Sign up with the owner email you gave at setup, add an API key for the AI model you want to use, then describe your first agent's job in plain words.
license: MIT
goodFor: Teams in sales, support or operations who want shared AI agents built by chatting and used from Slack, Telegram or WhatsApp
features:
  - title: Build an agent by describing the job
    text: Tell the builder in plain words what the agent should do; it writes the instructions, tests the agent with you and improves it as you correct it.
  - title: Use agents where your team already talks
    text: Chat with agents in the web app, or connect them to Slack, Telegram and WhatsApp Business.
  - title: Run work on a schedule or on an event
    text: Automations start an agent at set times or when something happens in a connected app, with a history of every run you can pick up again.
  - title: Connect the apps an agent needs
    text: Give agents tools through MCP servers or through Composio's connections to apps such as Gmail, Slack, Notion and GitHub.
  - title: Approve what an agent may do
    text: Set each tool to read or write per agent, and approve or deny an action when the agent stops to ask.
  - title: Pick your own AI model
    text: Use your own key for OpenAI, Anthropic, Gemini, Mistral, OpenRouter and other providers, or models you run yourself with Ollama.
  - title: See every run and what it cost
    text: Each run is traced with its steps and cost, and you can compare versions of an agent side by side and run evaluations before changing it.
switching:
  gain:
    - Self-hosting is free, with no fee per seat and no limit on members, agents or runs
    - You choose the AI model and provider, and pay the provider directly
    - Agent conversations and files stay on your server
    - You can open each agent and see its instructions, tools and permissions
  different:
    - Hosted products such as Claude Cowork or Lindy are more polished and need no server
    - The free edition has one organization; SSO, extra roles and an audit log need a paid licence
    - In this template an agent's working folder isn't kept between turns
    - You look after the server and Agenta's frequent updates yourself
faq:
  - q: Is Agenta free?
    a: "Yes, self-hosted Agenta is free and open source under the MIT licence, with no limit on members, agents, automations or runs. Without a licence key it has one organization with one project; a free registration key, emailed from Settings > License, removes the project limit. SSO, extra roles, an audit log and more than one organization need a paid Enterprise key. You pay for your server and for the AI model provider you use."
  - q: Is Agenta a good open-source alternative to Claude Cowork?
    a: Yes, for teams who want to run their agent workspace on their own server. Like Claude Cowork, Agenta gives each agent its own browser and files and lets you work with it by chatting, but Agenta is open source, lets you choose the model and shows each agent's instructions, tools and permissions. Claude Cowork is more polished and needs no server to look after.
  - q: How do I sign in to Agenta the first time?
    a: "Open Agenta's address and sign up with the owner email you gave when you installed it, plus a password you choose. That account gets the organization; anyone else who signs up has no organization until you invite them. Invitation emails are only sent if you added an email server at setup."
  - q: Which AI models can I use with Agenta?
    a: "Any model you have access to: Agenta uses your own API key for OpenAI, Anthropic, Gemini, Mistral, xAI, Groq, OpenRouter, Amazon Bedrock, Azure OpenAI, Vertex AI or any OpenAI-compatible service, and it works with models you run yourself through Ollama. Keys you save in the app are stored encrypted."
  - q: Can my team use Agenta agents from Slack or WhatsApp?
    a: Yes. Besides the web app, you can connect an agent to Slack, Telegram or WhatsApp Business so people message it where they already work.
  - q: What server size do I need for Agenta?
    a: A large server with at least 4 GB of memory. Agenta runs over a dozen parts, including its database, file storage and the agent runner, and uses about 2.8 GB of memory before any agent is working.
  - q: How do I back up self-hosted Agenta?
    a: "Back up Agenta's volumes: agenta-postgres-data, its PostgreSQL database with your agents, runs and settings; agenta-seaweed-data, the files agents and people store; agenta-redis-durable-data and agenta-redis-volatile-data for its queues; and agenta-runner-state. Keep the AGENTA_CRYPT_KEY variable too, because it encrypts the model keys saved in the app. In Cloudgate, a whole-stack backup on the stack's Volume backups tab copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together. [How backups work for apps you run with Cloudgate](/guides/backup-and-restore/) has the steps, and Cloudgate's user guide explains [backing up a whole stack](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)."
screenshots:
  - src: screenshots/builder.webp
    alt: "Agenta's Builder start page asking What should we build? Describe the job in plain words. I build the agent, test it with you and improve it., with suggestion chips and a message box with a model picker"
    caption: "The builder: describe a job in plain words and Agenta builds the agent with you."
    credit: { text: "Agenta · MIT", url: "https://github.com/agenta-ai/agenta/tree/v0.133.3/docs/static/images/agents" }
  - src: screenshots/agent-configuration.webp
    alt: "An Agenta agent's Configuration page showing the model, its instructions, integrations such as Composio Search, a browser tool, Hacker News and Gmail, plus subagents, MCP servers, skills, volumes, secrets and permissions, with a chat pane offering to suggest improvements or check for problems"
    caption: "An agent's configuration: model, instructions, tools and permissions in one place."
    credit: { text: "Agenta · MIT", url: "https://github.com/agenta-ai/agenta/tree/v0.133.3/docs/static/images/agents" }
  - src: screenshots/approval-request.webp
    alt: "An Agenta chat where the agent pauses with Needs your approval: the agent wants your approval before writing notes.md, with Deny and Approve buttons and an Always auto-approve checkbox"
    caption: "Approvals: the agent stops and asks before an action you want to check."
    credit: { text: "Agenta · MIT", url: "https://github.com/agenta-ai/agenta/tree/v0.133.3/docs/static/images/agents" }
  - src: screenshots/automation-run-history.webp
    alt: "An Agenta automation's run history listing scheduled runs marked Succeeded, with the selected run's prompt and the agent's reply reminding the team to review dependency-update pull requests"
    caption: "Automations: every scheduled run, its result and the agent's reply."
    credit: { text: "Agenta · MIT", url: "https://github.com/agenta-ai/agenta/tree/v0.133.3/docs/static/images/agents" }
---

Agenta is an open-source, self-hosted workspace where a team builds AI agents by chatting with them, then uses them in the web app, in Slack, Telegram or WhatsApp Business, or on a schedule. It is a self-hosted alternative to [Claude Cowork](/alternatives/claude-cowork/) and hosted agent builders such as [Lindy](/alternatives/lindy/), with the AI model of your choice.

You describe the job in plain words, connect the apps the agent needs and correct it until it works. Each agent has its own browser and files, asks before actions you want to check, and every run is recorded with its cost. A small support team could, for example, build an agent that reads new emails each morning, drafts replies from the help docs and posts them in Slack for someone to approve.

Agenta is not a drag-and-drop workflow builder; for fixed, step-by-step automations, [n8n](/templates/n8n/) or [Sim](/templates/sim/) fit better. It also keeps the prompt playground, evaluations and tracing it began with, now for improving your agents. You bring an API key for a model provider, or run models yourself with [Ollama](/templates/ollama/).

Cloudgate installs Agenta on a server Cloudgate provides or one you connect, with a secure web address. In this setup an agent's working folder isn't kept between turns of a conversation.
