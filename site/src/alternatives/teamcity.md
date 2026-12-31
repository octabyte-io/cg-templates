---
apps:
  jenkins:
    fit: "Does TeamCity's main job, building, testing and deploying your code on machines you control, with no limit on jobs or build agents and no paid edition. Pipelines live in a Jenkinsfile in your repository, and agents run on Linux, Windows and macOS. TeamCity has more built in; Jenkins relies on plugins for things such as Git hosting connections and pipelines, and keeping those plugins up to date is your job."
    import: no
moving: |
  Jenkins has no importer for TeamCity, so each build configuration is rewritten. List your configurations first, since many old ones are no longer used. Sign in to Jenkins as admin with the password Cloudgate shows, install the suggested plugins, and add your repository access and deploy keys as credentials.

  Write a `Jenkinsfile` for each project: build steps become stages, a chain of dependent builds becomes stages in one pipeline or jobs that start each other, and parameters stay parameters. Point a multibranch pipeline at the repository so every branch gets built. Then connect your build machines as Jenkins agents with labels such as linux or windows; they connect over the web address or over SSH. Build history and artifacts stay behind, so keep TeamCity readable until you no longer need them.
faq:
  - q: "Is Jenkins free where TeamCity is not?"
    a: "Jenkins is free with no limits and no paid edition. TeamCity Professional is free too, up to 100 build configurations, 10 pipelines and 3 build agents; beyond that you buy agents or the Enterprise edition."
  - q: "Can I import my TeamCity build configurations into Jenkins?"
    a: "No. Jenkins has no TeamCity importer, so each build is written again as a Jenkinsfile. The commands your builds run can usually be copied as they are."
  - q: "When should I stay with TeamCity?"
    a: "Stay if you fit in the free Professional edition, or if your team prefers one product with its features built in and, in the paid edition, support from its maker. Jenkins has community support only, and most of its features come from plugins you choose and update."
  - q: "How many build agents can Jenkins have?"
    a: "As many as you connect. Jenkins has no agent licences. The project advises running builds on separate agents rather than on the Jenkins server itself."
developer: "Yes, for the pipelines. Cloudgate installs Jenkins on your server, gives it a secure web address and creates the admin login, but someone technical chooses the plugins, writes each Jenkinsfile and connects build machines, as they do with TeamCity today."
---

TeamCity is a build server from JetBrains that compiles, tests and deploys code. You run it on your own server, it is proprietary, and its free Professional edition covers small teams.

Teams look for a TeamCity alternative when they outgrow that free edition. JetBrains' licensing page, checked in December 2026, gives Professional 100 build configurations, 10 pipelines and 3 build agents, with extra agents sold separately. Enterprise lifts the configuration limits but still includes only 3 agents. Others simply want a build server whose code is open.

Self-hosted Jenkins is open source under the MIT licence, with no cap on jobs, pipelines, agents or people. The trade-off is upkeep: Jenkins starts small and grows through plugins, more than 2,300 of them, so someone on the team has to choose, update and sometimes replace them.
