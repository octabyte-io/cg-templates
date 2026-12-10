---
apps:
  bolt-diy:
    fit: "The same chat-to-app workflow, from the same origin: bolt.diy is the open-source version of Bolt, and it also runs the code in your browser on StackBlitz WebContainers, with an editor, terminal and live preview. You bring your own key for any of more than 20 AI providers or a local model, but there is no hosting, no team accounts, and projects are saved in each person's browser rather than an account."
    import: partly
moving: |
  There is no import tool, and your Bolt.new chats do not carry over, but the code does. Download each project from Bolt.new as a ZIP or push it to GitHub. Sign in to bolt.diy with the username admin and the password Cloudgate generates, pick an AI provider and paste your API key, or point it at a local model through [Ollama](../../templates/ollama/) or LM Studio. Then bring the code in with Import ZIP, Import Folder or Clone a repo and keep prompting from there. Projects are stored in your browser, so export them as a ZIP or push them to GitHub to back them up, and connect your own Netlify, Vercel, GitHub or GitLab token to deploy.
faq:
  - q: "What does Bolt.new do that bolt.diy doesn't?"
    a: "Bolt.new hosts the apps you build, with custom domains, and keeps projects in your account with team plans. bolt.diy has no hosting: you deploy to Netlify, Vercel, GitHub or GitLab yourself, and projects stay in each person's browser. bolt.diy is also in maintenance mode, with fixes but no new features planned."
  - q: "Can I move my Bolt.new projects to bolt.diy?"
    a: "Yes, the code, though not the chats. Download a project from Bolt.new as a ZIP or push it to GitHub, then use Import ZIP or Clone a repo in bolt.diy."
  - q: "Can bolt.diy use a local AI model?"
    a: "Yes. bolt.diy works with local models through Ollama or LM Studio as well as hosted providers such as Anthropic, OpenAI, Google Gemini and OpenRouter. Small local models suit smaller apps; larger hosted models handle complex projects more reliably."
  - q: "Can a team share one bolt.diy server?"
    a: "Yes, behind one shared sign-in, but there are no separate accounts, and each person's projects stay in their own browser. Share work by pushing it to GitHub or GitLab."
cost: "bolt.diy is free and open source under the MIT licence, with no paid edition. You pay your AI provider for what you use, or run a local model. The in-browser runtime it uses, StackBlitz WebContainers, needs a commercial licence from StackBlitz for production use in a for-profit setting; prototypes and proofs of concept don't need one. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

Bolt.new is StackBlitz's hosted AI app builder: you describe a web app in a chat, and it writes the code, runs it in your browser and hosts the result. It is sold in token plans: a free plan with 1 million tokens a month and a daily cap, Pro from $25 a month for 10 million tokens, and Teams at $30 per member a month.

People look for a Bolt.new alternative when they run through tokens faster than they expected, want to choose the AI model or use a local one, or want the tool on their own server. bolt.diy is the open-source version of Bolt: it does the same job with your own API key, so you pay your AI provider directly. It has no hosting of its own, and the project now gets fixes and dependency updates rather than new features.
