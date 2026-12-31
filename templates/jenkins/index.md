---
tagline: Self-hosted CI/CD that builds, tests and deploys your code.
category: developer-tools
alternativeTo: [circleci, teamcity, bamboo]
ease: some-setup
easeNote: You sign in with the password Cloudgate shows you, choose which plugins to install, then connect your code and write your first pipeline.
license: MIT
goodFor: Development teams that want builds on their own server and have someone to look after it
features:
  - title: Keep the build steps with your code
    text: Write the steps in a file called a Jenkinsfile in your repository, so changes to them are reviewed like any other code.
  - title: Check every branch and pull request
    text: Jenkins finds each branch that has a Jenkinsfile and runs its pipeline.
  - title: See where a build failed
    text: A graph of the stages, a search box and the log of each step sit on one page.
  - title: Ask a person before going live
    text: A pipeline can stop and wait for someone's approval, or run several steps at the same time.
  - title: Add more build machines
    text: Connect Linux, Windows or macOS computers as agents and choose which jobs run on which.
  - title: Keep passwords out of your code
    text: Store the logins and keys your pipelines need in Jenkins, and use them by name.
  - title: Extend it with plugins
    text: More than 2,300 community plugins connect Jenkins to code hosts, build tools and other services.
switching:
  gain:
    - No build credits and no charge per user
    - No licence limit on the number of jobs or build agents
    - Builds, logs and stored credentials stay on machines you control
    - Works with GitHub, GitLab, Bitbucket and other code hosts through plugins
  different:
    - You look after the server, the build agents and plugin updates
    - Existing pipelines have to be rewritten as a Jenkinsfile
    - Many everyday features come from plugins rather than Jenkins itself
    - Building Docker images needs a separate agent with Docker
faq:
  - q: Is Jenkins free?
    a: "Yes, Jenkins is free and open source under the MIT licence, and the project has no paid edition. You pay only for the server it runs on and any extra build machines. Plugins carry their own licences."
  - q: Is Jenkins a good alternative to CircleCI?
    a: "Yes, if you have someone to look after a server. Jenkins has no build credits or per-user charges and runs on your own machines, while CircleCI is hosted and needs no server upkeep. Plan to rewrite your CircleCI configuration as a Jenkinsfile."
  - q: What is the difference between Jenkins and GitHub Actions?
    a: "Jenkins is a separate automation server that you run yourself and that works with several code hosts, while GitHub Actions is part of GitHub. Jenkins gives you control over the machines and plugins, but you also have to maintain them."
  - q: How do I sign in to Jenkins the first time?
    a: "Sign in with the username admin and the password Cloudgate generated and shows you; you don't need to look for an unlock password in the logs. Jenkins then asks which plugins to install, and the suggested set includes pipelines, the stage graph and GitHub support. Finish that step before opening other pages. To change the password later, do it in Jenkins itself."
  - q: Can self-hosted Jenkins build Docker images?
    a: "Not on its own in this setup, because builds on the Jenkins server have no access to Docker. Connect a separate build agent that has Docker and run those jobs there. An agent can connect through Jenkins' normal web address, or Jenkins can reach it over SSH."
  - q: What server size does Jenkins need?
    a: "The Jenkins project recommends at least 4 GB of memory and 50 GB of disk for a small team. Cloudgate's template asks for a 2 GB server, which is enough to start and try it, but builds run on that same server until you add agents. Jenkins recommends separate agents for real use."
  - q: "Can I move my builds from CircleCI, TeamCity or Bamboo to Jenkins?"
    a: "Yes, but by hand. There is no import, so each build is rewritten as a Jenkinsfile, though the commands it runs can usually be reused. Past build history stays in the old tool."
  - q: "Do I need technical skills to use Jenkins?"
    a: "Yes. Cloudgate installs Jenkins and creates the admin login without any technical work, but someone technical chooses the plugins, writes each Jenkinsfile, connects build machines and keeps it all up to date."
  - q: How do I back up self-hosted Jenkins?
    a: "Back up Jenkins' one data volume (jenkins-home), which holds its settings, plugins, jobs, build history and stored credentials. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how backups work](/guides/backup-and-restore/), [user guide](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies the volume to S3-compatible storage on a schedule, and Restore puts it back."
screenshots:
  - src: screenshots/pipeline-graph.webp
    alt: "A finished Jenkins build: a graph of the Setup, Build, Test and Deploy stages with unit and integration tests side by side, a list of stages with their times, and the Deploy log, all marked with green ticks"
    caption: "One build on one page: the stages, how long each took and the log."
    credit:
      text: "Jenkins project · CC BY-SA 4.0"
      url: https://www.jenkins.io/blog/2025/05/02/pipeline-graph-view/
  - src: screenshots/multibranch-pipeline.webp
    alt: "A Jenkins multibranch project listing the development, master and production branches, each with a green tick, its last success and how long the build took"
    caption: "Every branch of a project with the result of its latest build."
    credit:
      text: "Jenkins project · CC BY-SA 4.0 (cropped and resized)"
      url: https://www.jenkins.io/doc/tutorials/build-a-multibranch-pipeline-project/
  - src: screenshots/pipeline-console.webp
    alt: "The Build stage of a Jenkins pipeline for a C++ project, showing that it took 1.6 seconds on a build agent, with the log of each command below"
    caption: "The log of one stage, split by command, so you can see which step took the time."
    credit:
      text: "Jenkins project · CC BY-SA 4.0 (resized)"
      url: https://www.jenkins.io/doc/tutorials/build-a-cpp-app-with-jenkins/
  - src: screenshots/build-monitor.webp
    alt: "The Jenkins Build Monitor screen with six projects as large tiles: four green, one orange that says 5 builds have failed and one red that says 1 build has failed"
    caption: "A build wall for the office screen; it needs the Build Monitor and Solarized Theme plugins, which you add yourself."
    credit:
      text: "Jenkins project · CC BY-SA 4.0 (cropped and resized)"
      url: https://www.jenkins.io/blog/2026/03/19/revamped-build-monitor-plugin/
---

Jenkins is a free, open-source automation server that builds, tests and deploys your software when the code changes, and self-hosted Jenkins can replace CI/CD services such as CircleCI, TeamCity or Bamboo. You write the steps once, and Jenkins runs them the same way each time and keeps the result and log of every build.

It is a tool for people who write software. A small web agency, for example, could have Jenkins test every change to a client's online shop, then wait for the project lead's approval before putting it live. If a test fails, the team can see which step broke.

Jenkins works with GitHub, GitLab, Bitbucket and other code hosts through plugins, and you use it in a web browser. If you also build with other services, [Pipedash](/templates/pipedash/) can show Jenkins builds beside them in one list. Many features come from plugins, so someone on the team should keep Jenkins and its plugins up to date.

Cloudgate installs Jenkins on a server Cloudgate provides or one you connect, and gives it a secure web address. Sign in with the admin password Cloudgate shows you and choose your plugins. Builds run on the same server at first; for regular use, connect separate build machines.
