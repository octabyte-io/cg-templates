---
apps:
  jenkins:
    fit: "Replaces Bamboo's build and deployment plans with pipelines written in a Jenkinsfile in your repository, on your own server, with no licence and no charge per agent. It works with Bitbucket through a plugin, and equally with GitHub and GitLab, so you can change Git host later. It does not have Bamboo's built-in ties to Jira, and you choose and update plugins for much of what Bamboo includes."
    import: no
moving: |
  Jenkins has no importer for Bamboo, so each plan is rewritten, and there is time to do it project by project before 2029. Sign in to Jenkins as admin with the password Cloudgate shows, install the suggested plugins and add the plugin for Bitbucket if your code is there. Add repository access and deploy keys as credentials.

  Write a `Jenkinsfile` for each plan. Bamboo's stages become pipeline stages, jobs in the same stage become parallel steps, tasks become shell steps, and a deployment project becomes a final deploy stage, which can wait for someone's approval. Rebuild plan variables as pipeline parameters or credentials. Set up your remote agents again as Jenkins agents, connected over the web address or SSH. Keep Bamboo running until each project has built and deployed from Jenkins a few times.
faq:
  - q: "Is Atlassian ending Bamboo?"
    a: "Bamboo Data Center subscriptions end on 28 March 2029, and the product then becomes read-only. After that date Atlassian offers Bamboo only as part of its Bitbucket Hybrid License, which bundles Bitbucket Data Center, Bamboo Data Center and Bitbucket Cloud."
  - q: "Can Jenkins import Bamboo plans?"
    a: "No. Each plan is written again as a Jenkinsfile. The scripts your tasks run can usually be reused, so the work is mostly in the structure around them."
  - q: "Does Jenkins work with Bitbucket?"
    a: "Yes, through a plugin that finds the branches in your Bitbucket repositories and builds the ones with a Jenkinsfile. If you are leaving Bitbucket as well, see the [Bitbucket alternatives](/alternatives/bitbucket/)."
  - q: "Does Jenkins charge for remote agents like Bamboo?"
    a: "No. In Bamboo every online remote agent uses up a licence. Jenkins has no licences, so you can connect as many agents as you have machines for."
developer: "Yes, for the pipelines. Cloudgate installs Jenkins on your server, gives it a secure web address and creates the admin login, but someone technical chooses the plugins, writes each Jenkinsfile and connects build machines, as they do with Bamboo today."
---

Bamboo is Atlassian's build and deployment server. Teams run Bamboo Data Center on their own servers, usually next to Bitbucket and Jira, and pay according to the number of remote agents.

The main reason to look for a Bamboo alternative is its end date. Atlassian's licensing page says Bamboo Data Center subscriptions expire on 28 March 2029 and the product becomes read-only; after that it is available only through the Bitbucket Hybrid License. Teams that do not plan to stay with Bitbucket need another build server by then.

Self-hosted Jenkins keeps builds on your own machines, as Bamboo does, under the open-source MIT licence and with no fee per agent. It takes more care than Bamboo: most features are plugins, support comes from the community, and someone has to keep it all up to date.
