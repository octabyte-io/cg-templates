---
tagline: Run Ansible playbooks and Terraform from a web page, on a schedule.
title: "Semaphore UI: free Ansible Tower alternative"
category: automation
alternativeTo: [ansible-automation-platform, pagerduty-runbook-automation]
ease: some-setup
easeNote: Sign in as the admin you chose, then add an SSH key, the Git repository with your playbooks and a list of servers before you create your first task template.
license: MIT
goodFor: Small IT and ops teams who run Ansible or Terraform and want one-click, scheduled runs with logs
features:
  - title: Run playbooks with one click
    text: Save an Ansible playbook with its servers, keys and variables as a task template, so anyone on the team can run it from the browser.
  - title: Not just Ansible
    text: Run Terraform, OpenTofu and Terragrunt code, and Bash, PowerShell and Python scripts, from the same screens.
  - title: Put routine work on a schedule
    text: Run backups, updates and certificate renewals at set times with cron-style schedules.
  - title: Chain jobs into workflows
    text: Connect task templates in a visual sequence, with a different next step when a job succeeds or fails.
  - title: Keep keys out of scripts
    text: SSH keys, passwords and tokens live encrypted in the Key Store and are handed to each run only when it starts.
  - title: See every run
    text: Each task keeps its full live log, who started it and when, and you can get a message in Email, Slack, Microsoft Teams, Telegram and other chat apps when one fails.
  - title: Share work safely
    text: Give each project its own team, with built-in roles from owner to guest, so colleagues can run jobs without changing them.
switching:
  gain:
    - Free and open source under the MIT licence, with no fee per server or user in the Community edition
    - Much lighter to run than AWX or Ansible Automation Platform, on a small server and without Kubernetes
    - Ansible, Terraform, OpenTofu and plain scripts in one place
    - Your playbooks, keys and run logs stay on your own server
  different:
    - Single sign-on, LDAP and two-factor sign-in need the paid Pro edition
    - No automation hub, event-driven automation or execution mesh like Red Hat's platform
    - The Community edition has no built-in Terraform state storage, so keep state in your own backend
    - There is no one-click import from AWX or Ansible Tower; inventories, credentials and workflows are set up again
faq:
  - q: Is Semaphore UI free?
    a: Yes, the Community edition of Semaphore UI is free and open source under the MIT licence, and it is the edition Cloudgate installs. A paid Pro edition adds single sign-on, LDAP, two-factor sign-in, remote runners, Terraform state storage and a support agreement. You pay only for your server.
  - q: Is Semaphore UI a good alternative to Ansible Tower or AWX?
    a: Yes, for small teams that want to run, schedule and share Ansible playbooks with logs and access control without running AWX or Red Hat Ansible Automation Platform. Semaphore UI is lighter and also runs Terraform and scripts, but it has no automation hub, no event-driven automation and, in the free edition, no single sign-on.
  - q: Can I move my AWX or Ansible Tower jobs to Semaphore UI?
    a: Partly. Your playbooks run unchanged from their Git repository, but inventories, credentials, schedules and workflows are set up again in Semaphore UI. The Semaphore UI team offers an AWX migration tool on request; test a few jobs on non-production servers before you switch.
  - q: How do I sign in to Semaphore UI the first time?
    a: Sign in with the admin username or email you entered during setup and the password Cloudgate generated, shown on the app's Variables page. There is no public sign-up page; the admin adds other people from inside Semaphore UI.
  - q: Does Semaphore UI support single sign-on or LDAP?
    a: No, not in the free Community edition, where people sign in with a Semaphore UI username and password. LDAP and Active Directory, single sign-on through OpenID Connect providers such as Okta, Entra ID, Keycloak or Google, and two-factor sign-in are part of the paid Pro edition.
  - q: Can Semaphore UI run Terraform and OpenTofu?
    a: Yes, Semaphore UI runs Terraform, OpenTofu and Terragrunt code from your Git repository, on demand or on a schedule, with the full plan and apply log for each run. The free edition does not store Terraform state itself, so keep your state in a backend such as an S3-compatible bucket.
  - q: How do I back up self-hosted Semaphore UI?
    a: "Back up all four volumes: semaphore-db-data holds the PostgreSQL database with your projects, templates and run history, semaphore-config holds the settings file, and semaphore-data and semaphore-tmp hold app data and cloned repositories. Keep a copy of the ACCESS_KEY_ENCRYPTION variable too: without it the SSH keys and passwords in the Key Store cannot be read. In Cloudgate, a whole-stack backup on the stack's Volume backups tab ([how it works](https://cloudgate.octabyte.io/docs/guide/backups#back-up-a-whole-compose-stack)) copies every volume from the same moment to S3-compatible storage on a schedule, and Restore puts them back together; [backing up apps you run with Cloudgate](/guides/backup-and-restore/) has the steps."
screenshots:
  - src: screenshots/task-templates.webp
    alt: "The Semaphore UI Task Templates list for a Northwind Web Shop project, with five templates: Add staff account, Back up shop database, Disk space report, Renew TLS certificates and Update web servers, each with a run button, a green Success badge for its last run, its playbook or script file, its inventory, the Production variable group and the ops-playbooks repository"
    caption: "Task templates: each saved job with its servers, its last result and a run button."
  - src: screenshots/task-log.webp
    alt: "A Semaphore UI task window for run 22 of Update web servers, marked Success, showing the timestamped Ansible log as it refreshes package lists, upgrades packages and restarts nginx on web-01, web-02 and db-01"
    caption: "Every run keeps its full log, live while it runs."
  - src: screenshots/task-history.webp
    alt: "The Semaphore UI dashboard History tab listing eight recent runs of the shop's templates, all marked Success, with the user who started each one, its start time and its duration"
    caption: "The run history shows who ran what, when and how it went."
  - src: screenshots/schedule.webp
    alt: "The Semaphore UI Schedule page with three active schedules: Nightly backup at 2am for Back up shop database, Sunday updates at 3am on Sundays for Update web servers, and Morning disk report at 7am for Disk space report"
    caption: "Schedules run backups, updates and reports at set times."
---

Semaphore UI is an open-source, self-hosted web interface for running Ansible playbooks, Terraform and OpenTofu code and everyday scripts, a free alternative to Red Hat Ansible Automation Platform (formerly Ansible Tower) and its upstream AWX. Each job becomes a task template that a colleague can run with one click, put on a schedule or chain into a workflow, and every run keeps its full log.

It is for teams that already keep their server setup in Ansible or Terraform and have outgrown running it from one person's laptop. A small web agency, for example, can patch its client servers every Sunday night, renew certificates before they expire and back up the shop database at 2am, then check one history page in the morning and get a Slack message when a run fails.

Semaphore UI works in any browser, including a phone's, and pulls playbooks from GitHub, GitLab, Bitbucket or any Git server. It also runs Bash, PowerShell and Python scripts; to schedule scripts and watch the servers they run on without Ansible, [xyOps](/templates/xyops/) is the closer fit.

Cloudgate installs Semaphore UI on a server Cloudgate provides or one you connect, with its database and a secure web address, and creates your admin account with a strong password. Your keys, playbooks and logs stay on your server.
