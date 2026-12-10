---
app: bolt-diy
vs: bolt-new
vsUrl: https://bolt.new
title: "bolt.diy vs Bolt.new: pricing, AI and hosting"
description: "bolt.diy vs Bolt.new: the free, open-source Bolt you self-host with your own AI key, against StackBlitz's token plans with hosting and team accounts."
lede: "bolt.diy is the free, open-source version of Bolt that you run yourself with your own AI provider key, while Bolt.new is StackBlitz's hosted service sold in token plans with hosting, databases and team accounts included. bolt.diy suits developers who want to choose the AI model and pay that provider directly; Bolt.new suits people and teams who want sign-up, build and publish in one place with nothing to run."
checked: 2026-12
glance:
  - label: Price
    app: "Free and open source; you pay your AI provider for what you use, plus the server"
    vs: "Free with 1M tokens a month; Pro $25 a month; Teams $30 per member a month"
  - label: Hosting
    app: "Self-hosted on your own server, or as a desktop app"
    vs: "Hosted by StackBlitz; nothing to install"
  - label: Source code
    app: "MIT licence, every feature included; maintenance mode, with fixes but no new features"
    vs: "Hosted service you use through a Bolt account"
  - label: AI models
    app: "Your own key for 20+ providers, such as Anthropic, OpenAI, Google and OpenRouter, or a local model"
    vs: "Bolt's Standard and Max agents, with the models Bolt chooses"
  - label: Publishing apps
    app: "No hosting; deploy to Netlify, Vercel, GitHub or GitLab with your own account"
    vs: "Website hosting on every plan; custom domains from Pro"
  - label: Database
    app: "Supabase integration with your own Supabase account"
    vs: "Built-in Bolt Database with sign-in and file storage; your own Supabase on Pro and Teams"
  - label: Where projects live
    app: "In each person's browser; export as a ZIP or push to GitHub or GitLab"
    vs: "In your Bolt account, with version history and automatic GitHub commits"
  - label: Teams and sign-in
    app: "One shared admin sign-in added by Cloudgate; no separate accounts"
    vs: "Collaborators on every plan; Teams adds admin controls and SSO"
chooseApp:
  - "You want to choose the AI model, including a local one through Ollama or LM Studio, and pay that provider directly instead of buying tokens."
  - "You want the tool on your own server, with the full source code under the MIT licence."
  - "You already deploy to Netlify, Vercel, GitHub or GitLab and don't need hosting from the builder."
  - "You are prototyping, where the WebContainers licence StackBlitz asks for in production commercial use doesn't apply."
chooseVs:
  - "You want to publish the apps you build, with hosting, custom domains and a database included."
  - "You work in a team and need separate accounts, shared projects, admin controls or SSO."
  - "You want your projects kept in an account you can open from any device, with version history."
  - "You want a product that is actively developed, with support from StackBlitz, rather than one in maintenance mode."
  - "You want nothing to set up: no server, no AI provider key and no runtime licence to check."
moving: "There is no import tool, and your Bolt.new chats don't carry over, but the code does. In Bolt.new, click the project title and choose Download to get a ZIP of the project files, or connect the project to GitHub, where Bolt commits your changes for you. Sign in to bolt.diy with the username admin and the password Cloudgate generates, pick an AI provider and paste your API key, or point it at a local model. Then use Import ZIP, Import Folder or Clone a repo and keep prompting from there. A Bolt Database does not move with the code: apps that use one need a database of your own, such as a Supabase project. bolt.diy keeps projects in your browser, so push them to GitHub or export a ZIP to back them up, and connect your own Netlify, Vercel, GitHub or GitLab token to deploy."
faq:
  - q: Is bolt.diy the same as Bolt.new?
    a: "No. bolt.diy is the open-source, community-run version of Bolt from the same StackBlitz origin, which you run yourself with your own AI key. Bolt.new is StackBlitz's hosted service with accounts, hosting, a built-in database and token plans. Both run the code in your browser on StackBlitz WebContainers."
  - q: Is bolt.diy better than Bolt.new?
    a: "bolt.diy is better if you want to choose the AI model, use a local one, and pay your AI provider directly instead of buying Bolt.new tokens. Bolt.new is better if you want hosting, custom domains, a database and team accounts included, and a product that still gets new features, since bolt.diy is in maintenance mode."
  - q: Is bolt.diy free?
    a: "Yes. bolt.diy is free and open source under the MIT licence, with no paid edition, unlike Bolt.new's token plans; you pay your AI provider for what you use. To run it you need Cloudgate and a server, which hosted Cloudgate can provide. StackBlitz WebContainers, the in-browser runtime bolt.diy uses, needs a commercial licence for production use in a for-profit setting; prototypes don't."
  - q: Can I move my Bolt.new projects to bolt.diy?
    a: "Yes, the code, though not the chats. Download a Bolt.new project as a ZIP or connect it to GitHub, then use Import ZIP or Clone a repo in bolt.diy. Apps that use a Bolt Database need a database of your own, such as Supabase, after the move."
  - q: Does bolt.diy host the apps I build like Bolt.new does?
    a: "No. Bolt.new hosts the apps you build on every plan, with custom domains from the Pro plan. bolt.diy has no hosting; you deploy from it to Netlify, Vercel, GitHub or GitLab with your own account on each."
  - q: Can a team use bolt.diy like Bolt.new Teams?
    a: "Only in a limited way. A bolt.diy server on Cloudgate has one shared admin sign-in and no separate accounts, and each person's projects stay in their own browser, so teams share work through GitHub or GitLab. Bolt.new Teams has per-member accounts, admin controls, org-wide sharing and SSO."
sources:
  - title: Bolt.new pricing
    url: https://bolt.new/pricing
  - title: Bolt Database
    url: https://support.bolt.new/bolt-cloud/database.md
  - title: Bolt agents
    url: https://support.bolt.new/building/agents.md
  - title: Bolt GitHub integration
    url: https://support.bolt.new/integrations/git.md
  - title: Bolt rollback and backup
    url: https://support.bolt.new/managing-projects/rollback-backup.md
  - title: Bolt.new on GitHub
    url: https://github.com/stackblitz/bolt.new
  - title: bolt.diy on GitHub
    url: https://github.com/stackblitz-labs/bolt.diy
  - title: bolt.diy documentation
    url: https://stackblitz-labs.github.io/bolt.diy/
  - title: WebContainers commercial licensing
    url: https://webcontainers.io/enterprise
---

### bolt.diy and Bolt.new pricing

As of December 2026, Bolt.new has four plans:

- **Free**: $0, with 1 million tokens a month and a cap of 300,000 tokens a day, website hosting, a database and up to 3 collaborators. No custom domains.
- **Pro**: $25 a month, with 10 million tokens a month that roll over, custom domains, no Bolt branding and unlimited collaborators.
- **Teams**: $30 per member a month, with 10 million tokens per member, central billing, admin controls and SSO.
- **Enterprise**: custom pricing through StackBlitz's sales team.

Bolt.new offers monthly or yearly billing, and says yearly billing saves up to 28%.

bolt.diy has no plans and no paid edition. You pay your AI provider for the tokens you use, or nothing for a local model through [Ollama](../../templates/ollama/) or LM Studio, plus the server it runs on. How much you spend depends on the model you pick and how much you build.

### How bolt.diy relates to Bolt.new

bolt.diy is the open-source, community-run version of Bolt. Both work the same way: you describe a web app in a chat, the AI writes the code, and the app installs and runs in your browser on StackBlitz WebContainers, with a code editor, terminal and live preview beside the chat.

The difference is what surrounds that. Bolt.new adds accounts, hosting, a database, team features and support. bolt.diy gives you the builder and the choice of AI model, and leaves the rest to you. bolt.diy is also in maintenance mode: it gets bug fixes and dependency updates, but no new features are planned.

### AI models and keys

Bolt.new runs its own Standard and Max agents and chooses the models behind them; you pay in tokens from your plan.

bolt.diy works with more than 20 AI providers, including Anthropic, OpenAI, Google Gemini, OpenRouter, DeepSeek, Mistral and Groq, or a local model on your own computer. You paste your own API key, and that provider bills you. Results depend a lot on the model: small local models suit smaller apps, and larger hosted models handle complex projects more reliably.

### Hosting, databases and where your work is saved

Bolt.new hosts the apps you build on every plan, connects custom domains from Pro, and creates a Bolt Database with sign-in and file storage when a project needs one. Projects stay in your Bolt account, with version history and automatic commits to GitHub if you connect it.

bolt.diy has no hosting. You deploy to Netlify, Vercel, GitHub or GitLab with your own token for each, and connect your own Supabase project for a database. Chats and projects are saved in each person's browser, not on the server, so they don't follow you to another device and are lost if you clear your browser data. Export a ZIP or push to GitHub to keep them.

### Licensing and commercial use

bolt.diy is MIT licensed. The in-browser runtime it uses, StackBlitz WebContainers, needs a commercial licence from StackBlitz for production use in a for-profit setting, such as serving customers or employees. Prototypes and proofs of concept don't need one. If you plan to run client or customer work on bolt.diy, check StackBlitz's licensing page first.
