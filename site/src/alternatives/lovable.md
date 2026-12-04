---
apps:
  bolt-diy:
    fit: "It does the same job of turning a chat into a working web app, with the AI model you choose and your own API key. It is more hands-on than Lovable: you see the code, files and a terminal, and there is no hosting, so you deploy with your own Netlify, Vercel, GitHub or GitLab account. It suits developers and technical owners better than people who never want to see code."
    import: partly
moving: |
  There is no import tool, and your Lovable chats do not carry over, but the code does. Connect your Lovable project to GitHub, or download its code. Sign in to bolt.diy with the username admin and the password Cloudgate generates, pick an AI provider and paste your API key. Then use Clone a repo, Import ZIP or Import Folder, and keep building with prompts. If your app uses Supabase, connect it in bolt.diy's settings. Projects are stored in your browser, so push them to GitHub to back them up, and connect your own hosting account to deploy.
faq:
  - q: "Is bolt.diy as easy to use as Lovable?"
    a: "Not quite. Both build apps from a chat, but bolt.diy shows the code, files and a terminal and asks you to set up your own AI key and hosting, while Lovable hides more of that for non-developers."
  - q: "Can bolt.diy host the apps I build?"
    a: "No. bolt.diy has no hosting of its own; you deploy each app to Netlify, Vercel, GitHub or GitLab with your own account, or download the code."
  - q: "Can I bring my Lovable project to bolt.diy?"
    a: "Yes, the code, though not the chats. Put the project on GitHub or download it, then use Clone a repo or Import ZIP in bolt.diy."
cost: "bolt.diy is free and open source under the MIT licence, with no paid edition. You pay your AI provider for what you use, or run a local model. The in-browser runtime it uses, StackBlitz WebContainers, needs a commercial licence from StackBlitz for production use in a for-profit setting; prototypes and proofs of concept don't need one. To run it you need Cloudgate and a server: use hosted Cloudgate, which can also provide the server, or install Cloudgate on a server of your own for free. Cloudgate's plans and prices are at cloudgate.octabyte.io/pricing."
---

Lovable is a hosted AI app builder: you describe an app in plain words, and it builds the app and hosts it, with custom domains. It is priced in credits: a free plan with 5 credits a day, up to 30 a month, Pro from $25 a month for 100 credits, and Business from $50 a month with single sign-on.

People look for a Lovable alternative when credits run out mid-project, when they want to choose the AI model, or when they would rather keep the tool on their own server. bolt.diy builds web apps from a chat in the same way, with the provider you choose billed directly. It is more of a developer's tool, and it leaves hosting to the service you deploy to.
