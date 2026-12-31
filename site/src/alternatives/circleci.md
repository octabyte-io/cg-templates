---
apps:
  jenkins:
    fit: "Runs the same kind of work as CircleCI, builds, tests and deploys started by a push to your repository, from steps written in a Jenkinsfile kept with your code. Pipelines can run steps in parallel and wait for a person's approval, and plugins connect GitHub, GitLab, Bitbucket and hundreds of other tools. You look after the server, the plugins and the build machines yourself, and docker build does not work on the server Cloudgate sets up, so image builds need a separate agent with Docker."
    import: no
moving: |
  Jenkins has no importer for CircleCI, so each `.circleci/config.yml` is rewritten as a `Jenkinsfile`. Start with one small project. Sign in to Jenkins as admin with the password Cloudgate shows, install the suggested plugins, and add your Git access token and deploy keys as credentials. Then create a multibranch pipeline that points at the repository, and Jenkins runs the `Jenkinsfile` it finds on each branch.

  Turn each CircleCI job into a stage and each run step into a shell step. Orbs do not carry over: replace each one with a Jenkins plugin or a few lines of script. Copy environment variables and contexts into Jenkins credentials by hand. Builds run on the Jenkins server by default, two at a time; for real work, add agents on other machines, which connect over the web address or over SSH. Run both side by side until the results match, then stop the CircleCI project.
faq:
  - q: "Can Jenkins run my CircleCI config file?"
    a: "No. Jenkins reads a Jenkinsfile, not CircleCI's config.yml, and it has no importer for it. The build commands themselves stay the same, so most of the work is moving them into stages and replacing orbs with plugins or scripts."
  - q: "Does Jenkins charge for build minutes or users like CircleCI?"
    a: "No. Jenkins has no credits, build minutes or user fees. You pay for the server it runs on and for any extra machines you add as agents."
  - q: "What do I give up by leaving CircleCI?"
    a: "Mainly the upkeep that CircleCI does for you. It provides ready-made Linux, Arm and Windows build machines; with Jenkins you provide the machines, keep Jenkins and its plugins up to date, and make the backups."
  - q: "Is there a lighter option than Jenkins?"
    a: "Yes, if you are willing to move your code as well. [Forgejo](/templates/forgejo/) and [Gitea](/templates/gitea/) host your repositories and run workflows in the GitHub Actions style, on a runner you connect. Jenkins is the better fit when your code stays on GitHub, GitLab or Bitbucket."
developer: "Yes, for the pipelines. Cloudgate installs Jenkins on your server, gives it a secure web address and creates the admin login, but someone technical chooses the plugins, writes each Jenkinsfile and connects build machines, as they do with CircleCI today."
---

CircleCI is a hosted service for continuous integration and delivery: it builds, tests and deploys your code each time someone pushes to the repository. Its plans are based on credits, which builds use up at a rate that depends on the machine.

Teams look for a CircleCI alternative when builds eat through their credits, when more people join than the plan includes, or when code and deploy keys have to stay on their own machines. When we checked CircleCI's pricing page in December 2026, the free plan gave 30,000 credits and 5 active users a month, and the Performance plan started at $15 a month. CircleCI can also send jobs to runners on your own machines.

Self-hosted Jenkins has no credits and no price per user, and it works with whichever Git host you already use. In return you maintain it. If you mostly want one screen for pipelines that run in several places, [Pipedash](/templates/pipedash/) shows Jenkins, CircleCI and other services together.
